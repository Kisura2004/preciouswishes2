import React, { createContext, useContext, useState, useEffect } from 'react';
import { QuickTemplate } from '../constants';
import { db, doc, getDoc, setDoc, collection, getDocs, onSnapshot } from '../lib/firebase';

export interface SiteBranding {
  siteName: string;
  tagline: string;
  logoSvg: string;
  faviconSvg: string;
}

export interface CustomElement {
  id: string;
  label: string;
  emoji: string;
  category: string;
  imageSrc?: string | null;
  createdAt?: string;
}

export interface SiteFeatures {
  interactiveWishCardEnabled: boolean;
  halloweenWishCardEnabled: boolean;
  deepawaliWishCardEnabled: boolean;
  festivalYear?: string;
}

export const DEFAULT_FEATURES: SiteFeatures = {
  interactiveWishCardEnabled: false,
  halloweenWishCardEnabled: false,
  deepawaliWishCardEnabled: false,
  festivalYear: 'auto',
};

export function getResolvedFestivalYear(configYear?: string): number {
  if (!configYear || configYear === 'auto') {
    return new Date().getFullYear();
  }
  const parsed = parseInt(configYear, 10);
  return isNaN(parsed) ? new Date().getFullYear() : parsed;
}

export interface SiteConfigState {
  branding: SiteBranding;
  features: SiteFeatures;
  templates: QuickTemplate[];
  elements: CustomElement[];
  stats?: {
    totalSharedCards: number;
    customTemplatesCount: number;
    customElementsCount: number;
    adminUsersCount: number;
  };
}

interface SiteConfigContextType {
  siteConfig: SiteConfigState;
  loading: boolean;
  refreshSiteConfig: () => Promise<void>;
  updateFavicon: (faviconContent: string) => void;
  updateFeatures: (newFeatures: Partial<SiteFeatures>) => Promise<boolean>;
}

const DEFAULT_BRANDING: SiteBranding = {
  siteName: 'PreciousWishes',
  tagline: 'Digital Greeting Cards & Personalized Wishes',
  logoSvg: '',
  faviconSvg: '',
};

const getInitialSiteConfig = (): SiteConfigState => {
  let branding = DEFAULT_BRANDING;
  let features = DEFAULT_FEATURES;
  let templates: QuickTemplate[] = [];
  let elements: CustomElement[] = [];

  try {
    if (typeof window !== 'undefined') {
      // 1. Authoritative: Preloaded config injected by server directly into HTML <head> for SSR
      const preloaded = (window as any).__PRELOADED_SITE_CONFIG__;
      if (preloaded && preloaded.features) {
        features = { ...DEFAULT_FEATURES, ...preloaded.features };
        if (preloaded.branding) {
          branding = { ...DEFAULT_BRANDING, ...preloaded.branding };
        }
      }

      // 2. Synchronous cached features from localStorage: Guarantees 0-ms immediate display
      // without ever flashing a turned-off festival feature for 2 seconds.
      const cachedFeatures = localStorage.getItem('preciouswishes_features');
      if (cachedFeatures) {
        try {
          const parsed = JSON.parse(cachedFeatures);
          if (parsed && typeof parsed === 'object') {
            features = { ...features, ...parsed };
          }
        } catch (e) {
          console.warn('Invalid cached features:', e);
        }
      }

      // Check localStorage for custom templates, elements, and branding
      const cached = localStorage.getItem('preciouswishes_site_config');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed.templates)) templates = parsed.templates;
        if (Array.isArray(parsed.elements)) elements = parsed.elements;
        if (parsed.branding && (!preloaded || !preloaded.branding)) {
          branding = { ...DEFAULT_BRANDING, ...parsed.branding };
        }
      }
    }
  } catch (e) {
    console.warn('Error reading initial site config:', e);
  }

  return { branding, features, templates, elements };
};

const SiteConfigContext = createContext<SiteConfigContextType>({
  siteConfig: getInitialSiteConfig(),
  loading: false,
  refreshSiteConfig: async () => {},
  updateFavicon: () => {},
  updateFeatures: async () => false,
});

export const SiteConfigProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [siteConfig, setSiteConfig] = useState<SiteConfigState>(getInitialSiteConfig);
  const [loading, setLoading] = useState<boolean>(true);

  const updateFavicon = (faviconContent: string) => {
    try {
      if (typeof document === 'undefined') return;

      let iconUrl = '';
      let type = 'image/svg+xml';

      const trimmed = (faviconContent || '').trim();

      if (!trimmed) {
        iconUrl = '/favicon.svg?v=goldheart';
        type = 'image/svg+xml';
      } else if (trimmed.startsWith('<') || trimmed.includes('<svg')) {
        const encoded = encodeURIComponent(trimmed);
        iconUrl = `data:image/svg+xml;charset=utf-8,${encoded}`;
        type = 'image/svg+xml';
      } else if (trimmed.startsWith('data:')) {
        iconUrl = trimmed;
        if (trimmed.startsWith('data:image/png')) type = 'image/png';
        else if (trimmed.startsWith('data:image/jpeg') || trimmed.startsWith('data:image/jpg')) type = 'image/jpeg';
        else if (trimmed.startsWith('data:image/svg+xml')) type = 'image/svg+xml';
        else type = 'image/png';
      } else {
        iconUrl = trimmed;
        if (trimmed.endsWith('.png')) type = 'image/png';
        else if (trimmed.endsWith('.jpg') || trimmed.endsWith('.jpeg')) type = 'image/jpeg';
        else type = 'image/svg+xml';
      }

      // Remove ALL existing favicon links to override static index.html icons completely
      const existingIcons = document.querySelectorAll("link[rel*='icon']");
      existingIcons.forEach((el) => el.remove());

      // Create new clean favicon link tag
      const link = document.createElement('link');
      link.rel = 'icon';
      link.type = type;
      link.href = iconUrl;
      document.head.appendChild(link);

      const shortcutLink = document.createElement('link');
      shortcutLink.rel = 'shortcut icon';
      shortcutLink.href = iconUrl;
      document.head.appendChild(shortcutLink);
    } catch (e) {
      console.warn('Could not update favicon element:', e);
    }
  };

  const fetchConfig = async () => {
    let localTemplates: any[] = [];
    let localElements: any[] = [];

    const cached = localStorage.getItem('preciouswishes_site_config');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (Array.isArray(parsed.templates)) localTemplates = parsed.templates;
        if (Array.isArray(parsed.elements)) localElements = parsed.elements;
      } catch (e) {
        console.warn('Invalid cached templates/elements:', e);
      }
    }

    let fsBranding: any = null;
    let fsFeatures: any = null;
    let firestoreTemplates: any[] = [];
    let firestoreElements: any[] = [];
    let fsFetched = false;
    let apiBranding: any = null;
    let apiFeatures: any = null;
    let apiTemplates: any[] = [];
    let apiElements: any[] = [];

    // Fast eager fetch of site_config/main for instant feature sync (updates within 50ms without waiting for templates)
    getDoc(doc(db, 'site_config', 'main')).then((snap) => {
      if (snap.exists()) {
        const data = snap.data();
        if (data && data.features) {
          const fastFeatures: SiteFeatures = {
            ...DEFAULT_FEATURES,
            ...data.features,
          };
          setSiteConfig((prev) => ({
            ...prev,
            features: fastFeatures,
          }));
          try {
            localStorage.setItem('preciouswishes_features', JSON.stringify(fastFeatures));
          } catch (e) {}
        }
      }
    }).catch(() => {});

    // Parallel fetch from Firestore AND Server API simultaneously with no-cache headers
    const [fsRes, tplRes, elRes, apiRes] = await Promise.allSettled([
      getDoc(doc(db, 'site_config', 'main')),
      getDocs(collection(db, 'templates')),
      getDocs(collection(db, 'elements')),
      fetch('/api/site-config', { cache: 'no-store', headers: { 'Pragma': 'no-cache', 'Cache-Control': 'no-cache' } })
    ]);

    if (fsRes.status === 'fulfilled' && fsRes.value.exists()) {
      const data = fsRes.value.data();
      fsBranding = data.branding || null;
      fsFeatures = data.features || null;
      fsFetched = true;
    }

    if (tplRes.status === 'fulfilled') {
      tplRes.value.forEach((d) => firestoreTemplates.push(d.data()));
    }

    if (elRes.status === 'fulfilled') {
      elRes.value.forEach((d) => firestoreElements.push(d.data()));
    }

    if (apiRes.status === 'fulfilled' && apiRes.value.ok) {
      try {
        const data = await apiRes.value.json();
        if (data.branding) apiBranding = data.branding;
        if (data.features) apiFeatures = data.features;
        if (Array.isArray(data.templates)) apiTemplates = data.templates;
        if (Array.isArray(data.elements)) apiElements = data.elements;
      } catch (err) {
        console.warn('API JSON parse error:', err);
      }
    }

    let finalTemplates: any[] = [];
    if (fsFetched && firestoreTemplates.length > 0) {
      finalTemplates = firestoreTemplates;
    } else if (apiTemplates.length > 0) {
      const map = new Map<string, any>();
      [...localTemplates, ...apiTemplates, ...firestoreTemplates].forEach((t) => {
        if (t && t.id) map.set(t.id, t);
      });
      finalTemplates = Array.from(map.values());
    } else {
      const map = new Map<string, any>();
      [...localTemplates, ...firestoreTemplates].forEach((t) => {
        if (t && t.id) map.set(t.id, t);
      });
      finalTemplates = Array.from(map.values());
    }

    let finalElements: any[] = [];
    if (fsFetched && firestoreElements.length > 0) {
      finalElements = firestoreElements;
    } else {
      const map = new Map<string, any>();
      [...localElements, ...apiElements, ...firestoreElements].forEach((el) => {
        if (el && el.id) map.set(el.id, el);
      });
      finalElements = Array.from(map.values());
    }

    // Live Firestore features strictly override server defaults and any stale local cache
    const finalFeatures: SiteFeatures = {
      ...DEFAULT_FEATURES,
      ...(apiFeatures || {}),
      ...(fsFeatures || {}),
    };

    const finalBranding = {
      ...DEFAULT_BRANDING,
      ...(apiBranding || {}),
      ...(fsBranding || {}),
      logoSvg: (fsBranding?.logoSvg && fsBranding.logoSvg.trim()) ||
               (apiBranding?.logoSvg && apiBranding.logoSvg.trim()) ||
               DEFAULT_BRANDING.logoSvg,
      faviconSvg: (fsBranding?.faviconSvg && fsBranding.faviconSvg.trim()) ||
                  (apiBranding?.faviconSvg && apiBranding.faviconSvg.trim()) ||
                  DEFAULT_BRANDING.faviconSvg,
    };

    const mergedConfig: SiteConfigState = {
      branding: finalBranding,
      features: finalFeatures,
      templates: finalTemplates,
      elements: finalElements,
      stats: {
        totalSharedCards: 0,
        customTemplatesCount: finalTemplates.length,
        customElementsCount: finalElements.length,
        adminUsersCount: 1
      }
    };

    setSiteConfig(mergedConfig);

    // Save templates, elements, and features to localStorage (guarantees instant zero-delay render)
    try {
      localStorage.setItem('preciouswishes_features', JSON.stringify(finalFeatures));
      localStorage.setItem('preciouswishes_site_config', JSON.stringify({
        branding: finalBranding,
        templates: finalTemplates,
        elements: finalElements
      }));
    } catch (storageErr) {
      // Non-fatal quota warning
    }

    if (finalBranding.faviconSvg) {
      updateFavicon(finalBranding.faviconSvg);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchConfig();

    // Subscribe to real-time changes in Firestore (Branding & Feature Toggles)
    // Instantly fires whenever an admin updates toggles in the admin panel
    const unsubBranding = onSnapshot(doc(db, 'site_config', 'main'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        if (data) {
          setSiteConfig((prev) => {
            const nextFeatures: SiteFeatures = {
              ...DEFAULT_FEATURES,
              ...(data.features || {}),
            };

            try {
              localStorage.setItem('preciouswishes_features', JSON.stringify(nextFeatures));
            } catch (storageErr) {}

            const nextBranding: SiteBranding = data.branding ? {
              ...DEFAULT_BRANDING,
              ...prev.branding,
              ...data.branding,
              logoSvg: data.branding.logoSvg?.trim() || prev.branding.logoSvg || DEFAULT_BRANDING.logoSvg,
              faviconSvg: data.branding.faviconSvg?.trim() || prev.branding.faviconSvg || DEFAULT_BRANDING.faviconSvg,
            } : prev.branding;

            // Return a brand new object to force React component tree re-renders across all consumers
            return {
              ...prev,
              branding: nextBranding,
              features: nextFeatures,
            };
          });

          if (data.branding?.faviconSvg) {
            updateFavicon(data.branding.faviconSvg);
          }
        }
      }
    }, (err) => console.warn('Realtime site_config listener error:', err));

    const unsubTemplates = onSnapshot(collection(db, 'templates'), (querySnap) => {
      const liveTemplates: any[] = [];
      querySnap.forEach((d) => {
        if (d.data() && d.data().id) liveTemplates.push(d.data());
      });
      if (liveTemplates.length > 0) {
        setSiteConfig((prev) => ({
          ...prev,
          templates: liveTemplates
        }));
      }
    }, (err) => console.warn('Realtime templates listener error:', err));

    const unsubElements = onSnapshot(collection(db, 'elements'), (querySnap) => {
      const liveElements: any[] = [];
      querySnap.forEach((d) => {
        if (d.data() && d.data().id) liveElements.push(d.data());
      });
      if (liveElements.length > 0) {
        setSiteConfig((prev) => ({
          ...prev,
          elements: liveElements
        }));
      }
    }, (err) => console.warn('Realtime elements listener error:', err));

    // Cross-tab synchronization via BroadcastChannel for instant zero-latency same-origin updates
    let broadcastChannel: BroadcastChannel | null = null;
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        broadcastChannel = new BroadcastChannel('preciouswishes_config_sync');
        broadcastChannel.onmessage = (event) => {
          if (event.data?.type === 'FEATURES_UPDATED' && event.data.features) {
            setSiteConfig((prev) => ({
              ...prev,
              features: { ...prev.features, ...event.data.features }
            }));
          }
        };
      } catch (bcErr) {
        console.warn('BroadcastChannel error:', bcErr);
      }
    }

    // Storage event listener for cross-window template/element and feature synchronization
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'preciouswishes_features' && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (parsed && typeof parsed === 'object') {
            setSiteConfig((prev) => ({
              ...prev,
              features: { ...DEFAULT_FEATURES, ...prev.features, ...parsed }
            }));
          }
        } catch (err) {
          console.warn('Features storage sync parse error:', err);
        }
      }
      if (e.key === 'preciouswishes_site_config' && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (parsed) {
            setSiteConfig((prev) => ({
              ...prev,
              branding: parsed.branding || prev.branding,
              templates: parsed.templates || prev.templates,
              elements: parsed.elements || prev.elements
            }));
          }
        } catch (err) {
          console.warn('Storage sync parse error:', err);
        }
      }
    };
    window.addEventListener('storage', handleStorageChange);

    return () => {
      unsubBranding();
      unsubTemplates();
      unsubElements();
      if (broadcastChannel) broadcastChannel.close();
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  const updateFeatures = async (newFeatures: Partial<SiteFeatures>): Promise<boolean> => {
    try {
      let updatedFeatures: SiteFeatures = { ...DEFAULT_FEATURES, ...newFeatures };

      // 1. Immediately update state in the current provider to guarantee instant local response
      setSiteConfig((prev) => {
        updatedFeatures = {
          ...prev.features,
          ...newFeatures,
        };
        try {
          localStorage.setItem('preciouswishes_features', JSON.stringify(updatedFeatures));
        } catch (storageErr) {}
        return {
          ...prev,
          features: updatedFeatures,
        };
      });

      // 2. Broadcast immediately across open tabs via BroadcastChannel & window event
      if (typeof window !== 'undefined') {
        try {
          if ('BroadcastChannel' in window) {
            const bc = new BroadcastChannel('preciouswishes_config_sync');
            bc.postMessage({ type: 'FEATURES_UPDATED', features: updatedFeatures });
            bc.close();
          }
        } catch (e) {
          console.warn('Broadcast error:', e);
        }
        window.dispatchEvent(new CustomEvent('preciouswishes_config_updated', { detail: updatedFeatures }));
      }

      // 3. Persist to Firestore as the real-time authoritative source across ALL domains & devices
      // and update Express Server API in parallel
      await Promise.allSettled([
        setDoc(doc(db, 'site_config', 'main'), {
          features: updatedFeatures,
          updatedAt: new Date().toISOString()
        }, { merge: true }),
        (async () => {
          try {
            const token = localStorage.getItem('preciouswishes_admin_token') || '';
            await fetch('/api/admin/features', {
              method: 'PUT',
              headers: {
                'Content-Type': 'application/json',
                ...(token ? { Authorization: `Bearer ${token}` } : {})
              },
              body: JSON.stringify({ features: updatedFeatures })
            });
          } catch (apiErr) {
            console.warn('Server API feature sync non-fatal error:', apiErr);
          }
        })()
      ]);

      return true;
    } catch (err) {
      console.error('Failed to update features in Firestore:', err);
      return false;
    }
  };

  return (
    <SiteConfigContext.Provider value={{ siteConfig, loading, refreshSiteConfig: fetchConfig, updateFavicon, updateFeatures }}>
      {children}
    </SiteConfigContext.Provider>
  );
};

export const useSiteConfig = () => useContext(SiteConfigContext);

