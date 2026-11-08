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
  interactiveWishCardEnabled: true,
  halloweenWishCardEnabled: true,
  deepawaliWishCardEnabled: true,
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
      const cached = localStorage.getItem('preciouswishes_site_config');
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed.branding) {
          branding = { ...DEFAULT_BRANDING, ...parsed.branding };
        }
        if (parsed.features) {
          features = { ...DEFAULT_FEATURES, ...parsed.features };
        }
        if (Array.isArray(parsed.templates)) templates = parsed.templates;
        if (Array.isArray(parsed.elements)) elements = parsed.elements;
      }
    }
  } catch (e) {
    console.warn('Error reading initial site config from localStorage:', e);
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
    // Read local cache first for instant initial load
    let localBranding = DEFAULT_BRANDING;
    let localFeatures = DEFAULT_FEATURES;
    let localTemplates: any[] = [];
    let localElements: any[] = [];

    const cached = localStorage.getItem('preciouswishes_site_config');
    if (cached) {
      try {
        const parsed = JSON.parse(cached);
        if (parsed.branding) localBranding = { ...DEFAULT_BRANDING, ...parsed.branding };
        if (parsed.features) localFeatures = { ...DEFAULT_FEATURES, ...parsed.features };
        if (Array.isArray(parsed.templates)) localTemplates = parsed.templates;
        if (Array.isArray(parsed.elements)) localElements = parsed.elements;
      } catch (e) {
        console.warn('Invalid cached site config:', e);
      }
    }

    // Immediately set cached configuration to eliminate rendering delays
    setSiteConfig((prev) => ({
      branding: { ...DEFAULT_BRANDING, ...localBranding },
      features: { ...DEFAULT_FEATURES, ...localFeatures },
      templates: localTemplates.length > 0 ? localTemplates : prev.templates,
      elements: localElements.length > 0 ? localElements : prev.elements,
      stats: prev.stats
    }));

    let fsBranding: any = null;
    let fsFeatures: any = null;
    let firestoreTemplates: any[] = [];
    let firestoreElements: any[] = [];
    let fsFetched = false;
    let apiBranding: any = null;
    let apiFeatures: any = null;
    let apiTemplates: any[] = [];
    let apiElements: any[] = [];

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

    const finalFeatures: SiteFeatures = {
      ...DEFAULT_FEATURES,
      ...localFeatures,
      ...apiFeatures,
      ...fsFeatures,
    };

    const finalBranding = {
      ...DEFAULT_BRANDING,
      ...localBranding,
      ...apiBranding,
      ...fsBranding,
      logoSvg: (fsBranding?.logoSvg && fsBranding.logoSvg.trim()) ||
               (apiBranding?.logoSvg && apiBranding.logoSvg.trim()) ||
               (localBranding?.logoSvg && localBranding.logoSvg.trim()) ||
               DEFAULT_BRANDING.logoSvg,
      faviconSvg: (fsBranding?.faviconSvg && fsBranding.faviconSvg.trim()) ||
                  (apiBranding?.faviconSvg && apiBranding.faviconSvg.trim()) ||
                  (localBranding?.faviconSvg && localBranding.faviconSvg.trim()) ||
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
    localStorage.setItem('preciouswishes_site_config', JSON.stringify(mergedConfig));

    if (finalBranding.faviconSvg) {
      updateFavicon(finalBranding.faviconSvg);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchConfig();

    // Subscribe to real-time changes in Firestore (Branding & Feature Toggles)
    const unsubBranding = onSnapshot(doc(db, 'site_config', 'main'), (docSnap) => {
      if (docSnap.exists()) {
        const data = docSnap.data();
        setSiteConfig((prev) => {
          let hasChanges = false;
          let newBranding = prev.branding;
          let newFeatures = prev.features;

          if (data && data.branding) {
            newBranding = {
              ...DEFAULT_BRANDING,
              ...prev.branding,
              ...data.branding,
              logoSvg: (data.branding.logoSvg && data.branding.logoSvg.trim()) || prev.branding.logoSvg || DEFAULT_BRANDING.logoSvg,
              faviconSvg: (data.branding.faviconSvg && data.branding.faviconSvg.trim()) || prev.branding.faviconSvg || DEFAULT_BRANDING.faviconSvg,
            };
            hasChanges = true;
          }

          if (data && data.features) {
            newFeatures = {
              ...DEFAULT_FEATURES,
              ...prev.features,
              ...data.features,
            };
            hasChanges = true;
          }

          if (hasChanges) {
            const updated = { ...prev, branding: newBranding, features: newFeatures };
            localStorage.setItem('preciouswishes_site_config', JSON.stringify(updated));
            if (newBranding.faviconSvg) updateFavicon(newBranding.faviconSvg);
            return updated;
          }
          return prev;
        });
      }
    }, (err) => console.warn('Realtime config listener error:', err));

    const unsubTemplates = onSnapshot(collection(db, 'templates'), (querySnap) => {
      const liveTemplates: any[] = [];
      querySnap.forEach((d) => {
        if (d.data() && d.data().id) liveTemplates.push(d.data());
      });
      if (liveTemplates.length > 0) {
        setSiteConfig((prev) => {
          const updated = { ...prev, templates: liveTemplates };
          localStorage.setItem('preciouswishes_site_config', JSON.stringify(updated));
          return updated;
        });
      }
    }, (err) => console.warn('Realtime templates listener error:', err));

    const unsubElements = onSnapshot(collection(db, 'elements'), (querySnap) => {
      const liveElements: any[] = [];
      querySnap.forEach((d) => {
        if (d.data() && d.data().id) liveElements.push(d.data());
      });
      if (liveElements.length > 0) {
        setSiteConfig((prev) => {
          const updated = { ...prev, elements: liveElements };
          localStorage.setItem('preciouswishes_site_config', JSON.stringify(updated));
          return updated;
        });
      }
    }, (err) => console.warn('Realtime elements listener error:', err));

    // Cross-tab synchronization via BroadcastChannel
    let broadcastChannel: BroadcastChannel | null = null;
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        broadcastChannel = new BroadcastChannel('preciouswishes_config_sync');
        broadcastChannel.onmessage = (event) => {
          if (event.data?.type === 'FEATURES_UPDATED' && event.data.features) {
            setSiteConfig((prev) => {
              const updated = { ...prev, features: { ...prev.features, ...event.data.features } };
              localStorage.setItem('preciouswishes_site_config', JSON.stringify(updated));
              return updated;
            });
          }
        };
      } catch (bcErr) {
        console.warn('BroadcastChannel error:', bcErr);
      }
    }

    // Storage event listener for cross-window synchronization
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'preciouswishes_site_config' && e.newValue) {
        try {
          const parsed = JSON.parse(e.newValue);
          if (parsed && parsed.features) {
            setSiteConfig((prev) => ({
              ...prev,
              features: { ...prev.features, ...parsed.features },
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
      const updatedFeatures: SiteFeatures = {
        ...siteConfig.features,
        ...newFeatures,
      };

      // 1. Immediately update state and local cache for instant UI response
      setSiteConfig((prev) => {
        const next = { ...prev, features: updatedFeatures };
        localStorage.setItem('preciouswishes_site_config', JSON.stringify(next));
        return next;
      });

      // 2. Broadcast immediately to all other tabs and windows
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

      // 3. Persist to Firestore and Server API in parallel
      await Promise.allSettled([
        setDoc(doc(db, 'site_config', 'main'), { features: updatedFeatures }, { merge: true }),
        (async () => {
          const token = localStorage.getItem('preciouswishes_admin_token') || '';
          await fetch('/api/admin/features', {
            method: 'PUT',
            headers: {
              'Content-Type': 'application/json',
              ...(token ? { Authorization: `Bearer ${token}` } : {})
            },
            body: JSON.stringify({ features: updatedFeatures })
          });
        })()
      ]);

      return true;
    } catch (err) {
      console.error('Failed to update features:', err);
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

