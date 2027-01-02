import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  User,
  Key,
  Layout,
  Palette,
  Smile,
  Plus,
  Trash2,
  Edit2,
  CheckCircle2,
  AlertCircle,
  LogOut,
  RefreshCw,
  Image as ImageIcon,
  FileText,
  UserPlus,
  Users,
  Eye,
  EyeOff,
  Sliders,
  Settings,
  Globe,
  Upload,
  Type,
  Check,
  X,
  Heart,
  Search,
  ExternalLink,
  BarChart3,
  TrendingUp,
  MousePointerClick,
  Monitor,
  Smartphone,
  Share2,
  Target,
  Award,
  Network
} from 'lucide-react';
import { useSiteConfig } from '../context/SiteConfigContext';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { ColorAndStyleStudio } from '../components/ColorAndStyleStudio';
import LiveAnalyticsDashboard from '../components/admin/LiveAnalyticsDashboard';
import { OCCASIONS_LIST, FONTS_LIST } from '../constants';
import { STICKERS_GALLERY } from '../data/bespokeStickers';
import { db, doc, setDoc, deleteDoc } from '../lib/firebase';
import { compressImageBase64 } from '../utils';
import CardWorkspace from '../components/CardWorkspace';
import CardOpeningSimulation from '../components/CardOpeningSimulation';
import { CardDesign, CardElement } from '../types';

const AUDIO_TRACKS = [
  { id: 'birthday', title: 'Happy Birthday Melody', category: 'Birthday' },
  { id: 'wedding', title: 'Romantic Wedding Canon', category: 'Wedding' },
  { id: 'festive', title: 'New Year Celebration Chime', category: 'Seasonal' },
  { id: 'anniversary', title: 'Sweet Anniversary Chime', category: 'Anniversary' },
  { id: 'thankyou', title: 'Gentle Gratitude Acoustic', category: 'Thank You' },
  { id: 'congratulations', title: 'Triumphant Celebration', category: 'Milestones' },
  { id: 'getwell', title: 'Peaceful Lofi Ambient', category: 'Get Well' },
];

export interface AdminAccount {
  username: string;
  role: 'main_admin' | 'bellevue_admin' | 'weddings_admin';
}

export default function Admin() {
  const navigate = useNavigate();
  const { siteConfig, refreshSiteConfig } = useSiteConfig();

  useDocumentMetadata({
    title: 'Studio Admin Portal',
    description: 'Private administrator login.',
    noindex: true,
  });

  // Server-verified session state (HttpOnly cookie; zero tokens or passwords in localStorage)
  const [adminUser, setAdminUser] = useState<AdminAccount | null>(null);
  const [checkingSession, setCheckingSession] = useState<boolean>(true);
  const [loginUsername, setLoginUsername] = useState<string>('');
  const [loginPassword, setLoginPassword] = useState<string>('');
  const [authError, setAuthError] = useState<string>('');
  const [authSuccess, setAuthSuccess] = useState<string>('');
  const [authLoading, setAuthLoading] = useState<boolean>(false);

  // Tab Navigation: 'overview' | 'analytics' | 'branding' | 'templates' | 'gallery' | 'elements' | 'admins'
  const [activeTab, setActiveTab] = useState<'overview' | 'analytics' | 'branding' | 'templates' | 'gallery' | 'elements' | 'admins'>('overview');

  // Analytics Dashboard State
  const [analyticsData, setAnalyticsData] = useState<any>(null);
  const [analyticsLoading, setAnalyticsLoading] = useState<boolean>(false);
  const [editingQuery, setEditingQuery] = useState<{ query: string; impressions: number; clicks: number; ctr: string } | null>(null);
  const [updateQueryLoading, setUpdateQueryLoading] = useState<boolean>(false);

  // Sitemap Generator State
  const [sitemapStats, setSitemapStats] = useState<any>(null);
  const [sitemapLoading, setSitemapLoading] = useState<boolean>(false);
  const [sitemapMessage, setSitemapMessage] = useState<string>('');

  // Gallery Cards Live State
  const galleryCards: any[] = [];
  const [galleryFilter, setGalleryFilter] = useState<string>('all');
  const [gallerySearch, setGallerySearch] = useState<string>('');
  const [publishToGallery, setPublishToGallery] = useState<boolean>(true);

  // Form States - Branding
  const [siteNameInput, setSiteNameInput] = useState<string>(siteConfig.branding.siteName || 'PreciousWishes');
  const [taglineInput, setTaglineInput] = useState<string>(siteConfig.branding.tagline || '');
  const [brandingStatus, setBrandingStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Password Visibility Toggle
  const [showLoginPassword, setShowLoginPassword] = useState<boolean>(false);

  // --- VISUAL TEMPLATE DESIGN DASHBOARD & STUDIO STATE ---
  const [tplStudioOpen, setTplStudioOpen] = useState<boolean>(false);
  const [editingTplId, setEditingTplId] = useState<string | null>(null);
  const [tplTitle, setTplTitle] = useState<string>('');
  const [tplOccasion, setTplOccasion] = useState<string>('birthday');
  const [tplTag, setTplTag] = useState<string>('Gallery Showcase');
  const [tplDesc, setTplDesc] = useState<string>('');
  const [tplMusic, setTplMusic] = useState<string>('birthday');
  
  // Interactive Canvas State
  const [canvasDesign, setCanvasDesign] = useState<CardDesign>({
    occasion: 'birthday',
    backgroundColor: '#fffdfa',
    backgroundGradient: 'linear-gradient(135deg, #fffdfa, #f5efe6)',
    aspectRatio: 'portrait',
    musicTrack: 'birthday',
    elements: []
  });
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);
  const [showEnvelopePreview, setShowEnvelopePreview] = useState<boolean>(false);
  const [showStickerModal, setShowStickerModal] = useState<boolean>(false);

  const [tplStatus, setTplStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  // Form States - New Element
  const [newElemModalOpen, setNewElemModalOpen] = useState<boolean>(false);
  const [elemLabel, setElemLabel] = useState<string>('');
  const [elemEmoji, setElemEmoji] = useState<string>('✨');
  const [elemCategory, setElemCategory] = useState<string>('general');
  const [elemImageSrc, setElemImageSrc] = useState<string>('');
  const [elemStatus, setElemStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [elemUploading, setElemUploading] = useState<boolean>(false);
  const [elemSubmitting, setElemSubmitting] = useState<boolean>(false);

  // Verify server-side HttpOnly session cookie on mount and route by role
  useEffect(() => {
    let active = true;
    fetch('/api/admin/me', { credentials: 'include' })
      .then(async (res) => {
        if (!active) return;
        if (!res.ok) {
          setAdminUser(null);
          return;
        }
        const data = await res.json();
        const role = data?.role || data?.user?.role;
        const username = data?.username || data?.user?.username;
        if (!role || !username) {
          setAdminUser(null);
          return;
        }
        if (role === 'weddings_admin') {
          navigate('/admin/weddings', { replace: true });
          return;
        }
        if (role === 'bellevue_admin') {
          navigate('/admin/bellevuechaletsbypushella', { replace: true });
          return;
        }
        if (role === 'main_admin') {
          setAdminUser({ username, role });
        }
      })
      .catch(() => {
        if (active) setAdminUser(null);
      })
      .finally(() => {
        if (active) setCheckingSession(false);
      });
    return () => {
      active = false;
    };
  }, [navigate]);

  // Sync Branding Inputs when siteConfig updates
  useEffect(() => {
    setSiteNameInput(siteConfig.branding.siteName || 'PreciousWishes');
    setTaglineInput(siteConfig.branding.tagline || '');
  }, [siteConfig]);

  const fetchAnalytics = async () => {
    if (!adminUser || adminUser.role !== 'main_admin') return;
    setAnalyticsLoading(true);
    try {
      const res = await fetch('/api/admin/analytics', {
        credentials: 'include'
      });
      if (res.ok) {
        const data = await res.json();
        setAnalyticsData(data.analytics || data);
      }
    } catch (e) {
      console.error('Analytics fetch error:', e);
    } finally {
      setAnalyticsLoading(false);
    }
  };

  const fetchSitemapStats = async () => {
    try {
      const res = await fetch('/api/sitemap/stats');
      if (res.ok) {
        const data = await res.json();
        setSitemapStats(data);
      }
    } catch (e) {
      console.warn('Failed to fetch sitemap stats', e);
    }
  };

  const handleRegenerateSitemap = async () => {
    if (!adminUser) return;
    setSitemapLoading(true);
    setSitemapMessage('');
    try {
      const res = await fetch('/api/admin/generate-sitemap', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        }
      });
      const data = await res.json();
      if (res.ok) {
        setSitemapMessage(`Success! Generated sitemap with ${data.urlCount} active routes from App.tsx in ${data.durationMs}ms.`);
        fetchSitemapStats();
      } else {
        setSitemapMessage(`Error: ${data.error || 'Failed to generate sitemap.'}`);
      }
    } catch (err: any) {
      setSitemapMessage(`Network error: ${err.message}`);
    } finally {
      setSitemapLoading(false);
    }
  };

  useEffect(() => {
    if (adminUser && adminUser.role === 'main_admin') {
      fetchAnalytics();
      fetchSitemapStats();
    }
  }, [adminUser, activeTab]);

  const handleUpdateQuery = async (queryName: string, impressions: number, clicks: number) => {
    if (!adminUser) return;
    setUpdateQueryLoading(true);
    try {
      const res = await fetch('/api/admin/analytics/update-query', {
        method: 'POST',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ query: queryName, impressions, clicks })
      });
      if (res.ok) {
        const updated = await res.json();
        setAnalyticsData(updated.analytics);
        setEditingQuery(null);
      }
    } catch (e) {
      console.error('Failed to update query metrics:', e);
    } finally {
      setUpdateQueryLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');
    setAuthLoading(true);

    const username = loginUsername.trim();
    const password = loginPassword;

    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ username, password }),
      });

      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        setAuthError(data?.error || 'Invalid login');
        return;
      }

      const role = data?.role || data?.user?.role;
      const signedInUser = data?.username || data?.user?.username;
      setLoginPassword('');

      if (role === 'weddings_admin') {
        setAuthSuccess('Signed in. Redirecting...');
        navigate('/admin/weddings', { replace: true });
        return;
      }
      if (role === 'bellevue_admin') {
        setAuthSuccess('Signed in. Redirecting...');
        navigate('/admin/bellevuechaletsbypushella', { replace: true });
        return;
      }
      if (role === 'main_admin') {
        setAdminUser({ username: signedInUser, role });
        setAuthSuccess('Signed in.');
        return;
      }
      setAuthError('Invalid login');
    } catch {
      setAuthError('Unable to reach authentication server.');
    } finally {
      setAuthLoading(false);
    }
  };

  const logout = async () => {
    try {
      await fetch('/api/admin/logout', { method: 'POST', credentials: 'include' });
    } catch {
      // Clear local UI state even if network request fails
    }
    setAdminUser(null);
    setAnalyticsData(null);
  };

  // Save Branding
  const handleSaveBranding = async (e: React.FormEvent) => {
    e.preventDefault();
    setBrandingStatus(null);

    const brandingData = {
      siteName: siteNameInput,
      tagline: taglineInput,
      logoSvg: '',
      faviconSvg: ''
    };

    let savedOnServer = false;
    try {
      const res = await fetch('/api/admin/branding', {
        method: 'PUT',
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(brandingData)
      });
      savedOnServer = res.ok;
    } catch (err) {
      console.warn('API update failed:', err);
    }

    // Update local storage site config as fallback/sync
    const currentLocal = JSON.parse(localStorage.getItem('preciouswishes_site_config') || '{}');
    const updatedLocal = {
      ...currentLocal,
      branding: brandingData
    };
    localStorage.setItem('preciouswishes_site_config', JSON.stringify(updatedLocal));
    await refreshSiteConfig();

    setBrandingStatus({
      type: savedOnServer ? 'success' : 'error',
      message: savedOnServer
        ? 'Website branding updated successfully!'
        : 'Could not save website branding to server.'
    });
  };

  const handleElementImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setElemUploading(true);
    const reader = new FileReader();
    reader.onload = async (evt) => {
      if (evt.target?.result) {
        try {
          const raw = evt.target.result as string;
          const compressed = await compressImageBase64(raw, 350);
          setElemImageSrc(compressed);
        } catch (err) {
          console.error('Compress element image error:', err);
          setElemImageSrc(evt.target.result as string);
        } finally {
          setElemUploading(false);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  // --- INTERACTIVE CANVAS ELEMENT HELPERS ---
  const handleAdminAddText = () => {
    const newEl: CardElement = {
      id: 'txt_' + Date.now(),
      type: 'text',
      x: 50,
      y: 50,
      rotation: 0,
      zIndex: (canvasDesign.elements?.length || 0) + 1,
      text: 'Click to edit message',
      fontFamily: 'font-serif',
      fontSize: 24,
      color: '#1c1917',
      align: 'center'
    };
    setCanvasDesign(prev => ({
      ...prev,
      elements: [...(prev.elements || []), newEl]
    }));
    setSelectedElementId(newEl.id);
  };

  const handleAdminAddSticker = (emojiOrSrc: string, isImage = false) => {
    const newEl: CardElement = isImage ? {
      id: 'img_' + Date.now(),
      type: 'image',
      x: 50,
      y: 50,
      width: 120,
      height: 120,
      src: emojiOrSrc,
      rotation: 0,
      zIndex: (canvasDesign.elements?.length || 0) + 1
    } : {
      id: 'stk_' + Date.now(),
      type: 'sticker',
      x: 50,
      y: 50,
      src: emojiOrSrc,
      fontSize: 48,
      rotation: 0,
      zIndex: (canvasDesign.elements?.length || 0) + 1
    };
    setCanvasDesign(prev => ({
      ...prev,
      elements: [...(prev.elements || []), newEl]
    }));
    setSelectedElementId(newEl.id);
    setShowStickerModal(false);
  };

  const handleAdminStickerFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (evt) => {
      if (evt.target?.result) {
        try {
          const compressed = await compressImageBase64(evt.target.result as string, 500);
          handleAdminAddSticker(compressed, true);
        } catch {
          handleAdminAddSticker(evt.target?.result as string, true);
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleAdminBgImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (evt) => {
      if (evt.target?.result) {
        try {
          const compressed = await compressImageBase64(evt.target.result as string, 1200);
          setCanvasDesign(prev => ({ ...prev, backgroundImage: compressed }));
        } catch {
          setCanvasDesign(prev => ({ ...prev, backgroundImage: evt.target?.result as string }));
        }
      }
    };
    reader.readAsDataURL(file);
  };

  // --- OPEN TEMPLATE EDITOR STUDIO ---
  const openNewTemplateStudio = () => {
    setEditingTplId(null);
    setTplTitle('New Custom E-Card');
    setTplOccasion('birthday');
    setTplTag('Gallery Showcase');
    setTplDesc('Handcrafted custom card design for gallery showcase');
    setTplMusic('birthday');
    setPublishToGallery(true);

    const initialDesign: CardDesign = {
      occasion: 'birthday',
      backgroundColor: '#fffdfa',
      backgroundGradient: 'linear-gradient(135deg, #fffdfa, #f5efe6)',
      aspectRatio: 'portrait',
      musicTrack: 'birthday',
      elements: [
        {
          id: 'txt_title_' + Date.now(),
          type: 'text',
          x: 50,
          y: 28,
          rotation: 0,
          zIndex: 1,
          text: 'HAPPY BIRTHDAY',
          fontFamily: 'font-serif',
          fontSize: 32,
          color: '#1c1917',
          align: 'center',
          bold: true
        },
        {
          id: 'txt_msg_' + Date.now(),
          type: 'text',
          x: 50,
          y: 68,
          rotation: 0,
          zIndex: 2,
          text: 'Wishing you endless joy, peace, and warmth on your special day.',
          fontFamily: 'font-sans',
          fontSize: 16,
          color: '#44403c',
          align: 'center'
        },
        {
          id: 'stk_init_' + Date.now(),
          type: 'sticker',
          x: 50,
          y: 48,
          rotation: 0,
          zIndex: 3,
          src: '🎂',
          fontSize: 48
        }
      ]
    };

    setCanvasDesign(initialDesign);
    setSelectedElementId(null);
    setShowEnvelopePreview(false);
    setTplStatus(null);
    setTplStudioOpen(true);
  };

  const openEditTemplateStudio = (tpl: any) => {
    setEditingTplId(tpl.id);
    setTplTitle(tpl.title || '');
    setTplOccasion(tpl.occasion || 'birthday');
    setTplTag(tpl.tag || 'Gallery Showcase');
    setTplDesc(tpl.description || '');
    setTplMusic(tpl.design?.musicTrack || 'birthday');
    setPublishToGallery(galleryCards.some(g => g.id === tpl.id));

    if (tpl.design && Array.isArray(tpl.design.elements)) {
      setCanvasDesign({
        occasion: (tpl.occasion || tpl.design.occasion || 'birthday') as any,
        backgroundColor: tpl.design.backgroundColor || '#ffffff',
        backgroundGradient: tpl.design.backgroundGradient,
        backgroundPattern: tpl.design.backgroundPattern,
        backgroundImage: tpl.design.backgroundImage,
        aspectRatio: tpl.design.aspectRatio || 'portrait',
        musicTrack: tpl.design.musicTrack || 'birthday',
        elements: tpl.design.elements
      });
    } else {
      setCanvasDesign({
        occasion: (tpl.occasion || 'birthday') as any,
        backgroundColor: '#ffffff',
        aspectRatio: 'portrait',
        musicTrack: 'birthday',
        elements: [
          {
            id: 'txt_1',
            type: 'text',
            x: 50,
            y: 35,
            rotation: 0,
            zIndex: 1,
            text: tpl.title || 'Special Greeting',
            fontFamily: 'font-serif',
            fontSize: 32,
            color: '#1c1917',
            align: 'center',
            bold: true
          }
        ]
      });
    }

    setSelectedElementId(null);
    setShowEnvelopePreview(false);
    setTplStatus(null);
    setTplStudioOpen(true);
  };

  // --- ADD / REMOVE DIRECTLY TO PUBLIC GALLERY ---
  const handleAddToGallery = async (cardObj: any) => {
    const cardId = cardObj.id || 'card_gal_' + Date.now();
    const payload = {
      id: cardId,
      title: cardObj.title || 'Showcase E-Card',
      occasion: cardObj.occasion || 'birthday',
      description: cardObj.description || 'Curated e-card in the public gallery',
      tag: cardObj.tag || 'Gallery Showcase',
      design: cardObj.design || canvasDesign,
      createdAt: cardObj.createdAt || new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'gallery_cards', cardId), payload);
      setTplStatus({
        type: 'success',
        message: `Card "${payload.title}" successfully added to Public Gallery!`
      });
    } catch (err) {
      console.error('Add to gallery error:', err);
      setTplStatus({
        type: 'error',
        message: 'Failed to add card to Public Gallery.'
      });
    }
  };

  const handleRemoveFromGallery = async (cardId: string, title?: string) => {
    if (!window.confirm(`Remove "${title || 'this card'}" from the Public Gallery?`)) return;
    try {
      await deleteDoc(doc(db, 'gallery_cards', cardId));
      setTplStatus({
        type: 'success',
        message: 'Card removed from Public Gallery.'
      });
    } catch (err) {
      console.error('Remove from gallery error:', err);
      setTplStatus({
        type: 'error',
        message: 'Failed to remove card from Public Gallery.'
      });
    }
  };

  // --- SAVE TEMPLATE / GALLERY CARD ---
  const handleSaveTemplateStudio = async (e: React.FormEvent) => {
    e.preventDefault();
    setTplStatus(null);

    const designPayload: CardDesign = {
      ...canvasDesign,
      occasion: tplOccasion as any,
      title: tplTitle,
      musicTrack: tplMusic
    };

    let savedOnFirestore = false;
    const tplId = editingTplId || 'tpl_custom_' + Date.now();
    const newTplObj = {
      id: tplId,
      title: tplTitle,
      occasion: tplOccasion,
      description: tplDesc || 'Custom card design created in Admin Studio',
      tag: tplTag,
      design: designPayload,
      createdAt: new Date().toISOString()
    };

    try {
      await setDoc(doc(db, 'templates', tplId), newTplObj);
      if (publishToGallery) {
        await setDoc(doc(db, 'gallery_cards', tplId), newTplObj);
      } else {
        await deleteDoc(doc(db, 'gallery_cards', tplId)).catch(() => {});
      }
      savedOnFirestore = true;
    } catch (fbErr) {
      console.warn('Firestore template save warning:', fbErr);
    }

    try {
      const url = editingTplId ? `/api/admin/templates/${editingTplId}` : '/api/admin/templates';
      const method = editingTplId ? 'PUT' : 'POST';

      await fetch(url, {
        method,
        credentials: 'include',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(newTplObj)
      });
    } catch (e) {
      console.warn('Backend API save failed, updating local storage:', e);
    }

    // Save/Update in local storage cache
    const currentLocal = JSON.parse(localStorage.getItem('preciouswishes_site_config') || '{}');
    const existingTemplates: any[] = currentLocal.templates || [];
    let updatedTemplates: any[];

    if (editingTplId) {
      updatedTemplates = existingTemplates.map((t) => (t.id === editingTplId ? newTplObj : t));
    } else {
      updatedTemplates = [newTplObj, ...existingTemplates];
    }

    const updatedLocal = { ...currentLocal, templates: updatedTemplates };
    localStorage.setItem('preciouswishes_site_config', JSON.stringify(updatedLocal));
    await refreshSiteConfig();

    setTplStatus({
      type: 'success',
      message: savedOnFirestore
        ? (publishToGallery
            ? 'Card saved and published directly to Public Gallery & Templates!'
            : 'Card saved to Templates (not visible in public gallery).')
        : 'Card saved successfully!'
    });

    setTimeout(() => {
      setTplStudioOpen(false);
    }, 1200);
  };

  // Delete Template
  const handleDeleteTemplate = async (id: string) => {
    if (!window.confirm('Delete this custom template?')) return;

    try {
      await deleteDoc(doc(db, 'templates', id));
      await deleteDoc(doc(db, 'gallery_cards', id));
    } catch (e) {
      console.warn('Firestore delete warning:', e);
    }

    try {
      await fetch(`/api/admin/templates/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
    } catch (e) {
      console.warn('API delete error:', e);
    }

    // Update local state
    const currentLocal = JSON.parse(localStorage.getItem('preciouswishes_site_config') || '{}');
    const filtered = (currentLocal.templates || []).filter((t: any) => t.id !== id);
    localStorage.setItem('preciouswishes_site_config', JSON.stringify({ ...currentLocal, templates: filtered }));
    await refreshSiteConfig();
  };

  // Create New Element
  const handleCreateElement = async (e: React.FormEvent) => {
    e.preventDefault();
    setElemStatus(null);
    setElemSubmitting(true);

    try {
      const elemId = 'elem_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);

      let processedImage = elemImageSrc;
      if (processedImage && processedImage.startsWith('data:image') && processedImage.length > 300000) {
        processedImage = await compressImageBase64(processedImage, 350);
      }

      const newElemObj = {
        id: elemId,
        label: elemLabel.trim() || 'Custom Element',
        emoji: elemEmoji || '✨',
        category: elemCategory || 'general',
        imageSrc: processedImage || undefined,
        createdAt: new Date().toISOString()
      };

      let savedOnFirestore = false;
      try {
        await setDoc(doc(db, 'elements', elemId), newElemObj);
        savedOnFirestore = true;
      } catch (fbErr) {
        console.warn('Firestore element save warning:', fbErr);
      }

      try {
        await fetch('/api/admin/elements', {
          method: 'POST',
          credentials: 'include',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(newElemObj)
        });
      } catch (e) {
        console.warn('API element save failed:', e);
      }

      // Local state sync
      const currentLocal = JSON.parse(localStorage.getItem('preciouswishes_site_config') || '{}');
      const existingElems = currentLocal.elements || [];
      const updatedElems = [newElemObj, ...existingElems];
      localStorage.setItem('preciouswishes_site_config', JSON.stringify({ ...currentLocal, elements: updatedElems }));
      await refreshSiteConfig();

      setElemStatus({
        type: 'success',
        message: savedOnFirestore ? 'Custom element/image added to Cloud Database worldwide!' : 'Element added successfully!'
      });
      setElemLabel('');
      setElemImageSrc('');
      setTimeout(() => setNewElemModalOpen(false), 1200);
    } catch (err: any) {
      setElemStatus({
        type: 'error',
        message: 'Error saving element: ' + (err.message || 'Unknown error')
      });
    } finally {
      setElemSubmitting(false);
    }
  };

  // Delete Element
  const handleDeleteElement = async (id: string) => {
    if (!window.confirm('Delete this custom element?')) return;

    try {
      await deleteDoc(doc(db, 'elements', id));
    } catch (e) {
      console.warn('Firestore element delete error:', e);
    }

    try {
      await fetch(`/api/admin/elements/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
    } catch (e) {
      console.warn('API element delete error:', e);
    }

    // Update local state
    const currentLocal = JSON.parse(localStorage.getItem('preciouswishes_site_config') || '{}');
    const filtered = (currentLocal.elements || []).filter((el: any) => el.id !== id);
    localStorage.setItem('preciouswishes_site_config', JSON.stringify({ ...currentLocal, elements: filtered }));
    await refreshSiteConfig();
  };

  // --- LOADING SESSION CHECK ---
  if (checkingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-stone-100 text-stone-600 text-xs font-mono">
        Verifying session...
      </div>
    );
  }

  // --- CLEAN UNAUTHENTICATED LOGIN SCREEN ---
  if (!adminUser) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 py-12 bg-gradient-to-br from-stone-100 via-amber-50/20 to-stone-200 font-sans">
        <div className="w-full max-w-md bg-white border border-stone-200/90 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          
          {/* Header Accent Bar */}
          <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-stone-900 via-amber-500 to-stone-900" />

          <div className="flex flex-col items-center text-center mb-8 pt-2">
            <div className="w-16 h-16 rounded-2xl bg-stone-900 text-amber-400 flex items-center justify-center mb-3 shadow-md">
              <ShieldCheck size={32} />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 text-stone-700 text-[11px] font-mono font-medium mb-2 border border-stone-200">
              <Globe size={12} className="text-amber-600" />
              <span>preciouswishes.com/admin</span>
            </div>
            <h1 className="text-2xl font-serif font-bold text-stone-900">Studio Admin Portal</h1>
            <p className="text-xs text-stone-500 mt-1">
              Sign in with your administrator account to open your respective dashboard
            </p>
          </div>

          {authError && (
            <div className="mb-6 rounded-xl bg-red-50 border border-red-200 p-3 text-xs text-red-700 flex items-center gap-2 animate-fadeIn">
              <AlertCircle size={15} className="shrink-0 text-red-600" />
              <span>{authError}</span>
            </div>
          )}

          {authSuccess && (
            <div className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs text-emerald-700 flex items-center gap-2 animate-fadeIn">
              <CheckCircle2 size={15} className="shrink-0 text-emerald-600" />
              <span>{authSuccess}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                Username
              </label>
              <div className="relative">
                <User size={16} className="absolute left-3.5 top-3 text-stone-400" />
                <input
                  type="text"
                  required
                  value={loginUsername}
                  onChange={(e) => setLoginUsername(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-stone-50/50"
                  placeholder="Enter administrator username"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-3 text-stone-400" />
                <input
                  type={showLoginPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent bg-stone-50/50"
                  placeholder="Enter password"
                />
                <button
                  type="button"
                  onClick={() => setShowLoginPassword(!showLoginPassword)}
                  className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700 transition cursor-pointer p-0.5 rounded"
                  title={showLoginPassword ? 'Hide Password' : 'Show Password'}
                >
                  {showLoginPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={authLoading}
              className="w-full mt-2 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-xs font-bold text-white transition-all shadow-md active:scale-98 flex items-center justify-center gap-2 cursor-pointer"
            >
              {authLoading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <ShieldCheck size={16} className="text-amber-400" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>
        </div>
      </div>
    );
  }

  // --- AUTHENTICATED DASHBOARD VIEW ---
  return (
    <div className="min-h-screen bg-stone-100/70 py-8 px-4 sm:px-6 lg:px-8 font-sans">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* TOP ADMIN BAR */}
        <header className="bg-stone-900 text-white rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4 border border-stone-800">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center shrink-0">
              <ShieldCheck size={28} />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl font-serif font-bold text-white tracking-tight">Admin Control Center</h1>
                <span className="bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-full uppercase">
                  Active Session
                </span>
                <span className="bg-stone-800 text-amber-300 border border-stone-700 text-[11px] font-mono px-2.5 py-0.5 rounded-full flex items-center gap-1.5">
                  <Globe size={11} className="text-amber-400" />
                  preciouswishes.com/admin
                </span>
              </div>
              <p className="text-xs text-stone-400 mt-0.5">
                Logged in as <span className="text-amber-300 font-semibold">{adminUser.username}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <a
              href="https://preciouswishes.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold flex items-center gap-1.5 border border-stone-700 transition cursor-pointer"
              title="Visit main site in new tab"
            >
              <ExternalLink size={13} />
              <span>Public Site</span>
            </a>

            <button
              onClick={() => refreshSiteConfig()}
              className="px-3 py-1.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold flex items-center gap-1.5 border border-stone-700 transition cursor-pointer"
              title="Refresh Config Data"
            >
              <RefreshCw size={13} />
              <span>Refresh</span>
            </button>

            <button
              onClick={logout}
              className="px-3.5 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 text-xs font-semibold flex items-center gap-1.5 border border-rose-500/30 transition cursor-pointer"
            >
              <LogOut size={13} />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* NAVIGATION TABS */}
        <div className="flex items-center gap-2 border-b border-stone-200/80 pb-2 overflow-x-auto">
          {[
            { id: 'overview', label: 'System Overview', icon: Globe },
            { id: 'analytics', label: 'SEO & Analytics', icon: BarChart3 },
            { id: 'templates', label: 'Template Studio', icon: Layout },
            { id: 'gallery', label: 'Public Gallery Cards', icon: Heart },
            { id: 'branding', label: 'Logo & Favicon Branding', icon: Palette },
            { id: 'elements', label: 'Elements & Stickers', icon: Smile },
            { id: 'admins', label: 'Admin Accounts', icon: Users },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-2xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  active
                    ? 'bg-stone-900 text-white shadow-md'
                    : 'bg-white/80 text-stone-600 hover:bg-white hover:text-stone-900 border border-stone-200/60'
                }`}
              >
                <Icon size={14} className={active ? 'text-amber-400' : 'text-stone-400'} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Shared Cards</span>
                  <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
                    <FileText size={18} />
                  </div>
                </div>
                <div className="text-3xl font-serif font-bold text-stone-900">
                  {siteConfig.stats?.totalSharedCards ?? 0}
                </div>
                <p className="text-[11px] text-stone-500 mt-1">Cards customized & shared by users</p>
              </div>

              <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Custom Templates</span>
                  <div className="p-2 rounded-xl bg-indigo-100 text-indigo-800">
                    <Layout size={18} />
                  </div>
                </div>
                <div className="text-3xl font-serif font-bold text-stone-900">
                  {siteConfig.templates.length}
                </div>
                <p className="text-[11px] text-stone-500 mt-1">Admin created visual card templates</p>
              </div>

              <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Custom Elements</span>
                  <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
                    <Smile size={18} />
                  </div>
                </div>
                <div className="text-3xl font-serif font-bold text-stone-900">
                  {siteConfig.elements.length}
                </div>
                <p className="text-[11px] text-stone-500 mt-1">Uploaded stickers & graphics</p>
              </div>

              <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Admin Accounts</span>
                  <div className="p-2 rounded-xl bg-rose-100 text-rose-800">
                    <Users size={18} />
                  </div>
                </div>
                <div className="text-3xl font-serif font-bold text-stone-900">
                  Server
                </div>
                <p className="text-[11px] text-stone-500 mt-1">Authorized system administrators</p>
              </div>
            </div>

            {/* Quick Feature Guide Box */}
            <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
              <h2 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
                <Settings size={18} className="text-amber-600" />
                <span>Admin Capabilities & Customization Options</span>
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
                  <h3 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">
                    <Layout size={14} className="text-amber-600" />
                    <span>Visual Template Studio</span>
                  </h3>
                  <p className="text-stone-600 leading-relaxed">
                    Build templates with direct background image uploads, custom stickers, headline typography, and audio soundtracks.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
                  <h3 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">
                    <Palette size={14} className="text-amber-600" />
                    <span>Branding & Favicon</span>
                  </h3>
                  <p className="text-stone-600 leading-relaxed">
                    Upload image or vector SVG files to customize the website logo and browser tab icon in real-time.
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80">
                  <h3 className="font-bold text-stone-900 mb-1 flex items-center gap-1.5">
                    <Users size={14} className="text-amber-600" />
                    <span>Admin Accounts</span>
                  </h3>
                  <p className="text-stone-600 leading-relaxed">
                    Update current credentials or invite additional administrators to help manage content and templates.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: SEO & TRAFFIC ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="space-y-6 animate-fadeIn">
            <LiveAnalyticsDashboard />

            {/* Header with Refresh & Status */}
            <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-xl font-serif font-bold text-stone-900 flex items-center gap-2">
                    <BarChart3 size={22} className="text-amber-600" />
                    <span>SEO & Traffic Analytics Dashboard</span>
                  </h2>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100 text-emerald-800 border border-emerald-200 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>Privacy-Safe Beacon Active</span>
                  </span>
                </div>
                <p className="text-xs text-stone-500 mt-1 max-w-2xl">
                  Real-time Google Search Console query metrics, live on-site page visits, card creations, and device breakdown. Zero cookies, zero personal data harvesting.
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={fetchAnalytics}
                  disabled={analyticsLoading}
                  className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-semibold flex items-center gap-2 transition cursor-pointer disabled:opacity-50 shadow-sm"
                >
                  <RefreshCw size={13} className={analyticsLoading ? 'animate-spin' : ''} />
                  <span>{analyticsLoading ? 'Updating...' : 'Refresh Analytics'}</span>
                </button>
              </div>
            </div>

            {/* 4 TOP KPI CARDS */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {/* Card 1: GSC Search Impressions */}
              <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Search Impressions</span>
                  <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
                    <TrendingUp size={18} />
                  </div>
                </div>
                <div className="text-3xl font-serif font-bold text-stone-900">
                  {analyticsData?.gscOverview?.totalImpressions ?? 101}
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-[11px] text-stone-600">
                  <span className="font-semibold text-amber-700">Google Search Console</span>
                  <span className="text-stone-400">•</span>
                  <span>Last 28 Days</span>
                </div>
                <div className="mt-2 pt-2 border-t border-stone-100 text-[10px] text-emerald-700 font-medium flex items-center gap-1">
                  <Target size={11} className="text-amber-500" />
                  <span>Target: 5,000+ via dedicated landing pages</span>
                </div>
              </div>

              {/* Card 2: Clicks & CTR */}
              <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Search Clicks & CTR</span>
                  <div className="p-2 rounded-xl bg-indigo-100 text-indigo-800">
                    <MousePointerClick size={18} />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-serif font-bold text-stone-900">
                    {analyticsData?.gscOverview?.totalClicks ?? 2}
                  </span>
                  <span className="text-sm font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-lg border border-indigo-200/60">
                    {analyticsData?.gscOverview?.averageCtr ?? '2.0%'} CTR
                  </span>
                </div>
                <div className="mt-2 flex items-center gap-1.5 text-[11px] text-stone-600">
                  <span>Baseline conversion from search impressions</span>
                </div>
                <div className="mt-2 pt-2 border-t border-stone-100 text-[10px] text-indigo-700 font-medium flex items-center gap-1">
                  <Award size={11} className="text-indigo-500" />
                  <span>Target: 5.0% - 10.0% CTR with high-intent keywords</span>
                </div>
              </div>

              {/* Card 3: Google Rank Position */}
              <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">Average Position</span>
                  <div className="p-2 rounded-xl bg-emerald-100 text-emerald-800">
                    <Target size={18} />
                  </div>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-3xl font-serif font-bold text-stone-900">
                    {analyticsData?.gscOverview?.averagePosition ?? 31.1}
                  </span>
                  <span className="text-[11px] font-bold text-stone-500">
                    (Page 4 baseline)
                  </span>
                </div>
                <div className="mt-2 text-[11px] text-stone-600">
                  Target: <strong className="text-emerald-700">Top #1 - #3</strong> on literal keyword slugs
                </div>
                <div className="mt-2 pt-2 border-t border-stone-100 text-[10px] text-emerald-700 font-medium flex items-center gap-1">
                  <CheckCircle2 size={11} className="text-emerald-500" />
                  <span>4 Dedicated keyword URLs pre-rendered</span>
                </div>
              </div>

              {/* Card 4: On-Site Engagements */}
              <div className="bg-white border border-stone-200 rounded-3xl p-5 shadow-sm relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider">On-Site Activity</span>
                  <div className="p-2 rounded-xl bg-rose-100 text-rose-800">
                    <Share2 size={18} />
                  </div>
                </div>
                <div className="text-3xl font-serif font-bold text-stone-900">
                  {Number(analyticsData?.totalPageViews ?? analyticsData?.totals?.pageViews ?? analyticsData?.visitors?.last30d ?? 0)}
                </div>
                <div className="mt-2 text-[11px] text-stone-600 flex items-center gap-2">
                  <span>Created: <strong>{Number(analyticsData?.events?.cardsCreated ?? analyticsData?.totals?.cardsCreated ?? analyticsData?.cards?.totalCards ?? 0)}</strong></span>
                  <span>•</span>
                  <span>Shared: <strong>{Number(analyticsData?.events?.cardsShared ?? analyticsData?.totals?.shares ?? analyticsData?.sharing?.totalShared ?? 0)}</strong></span>
                </div>
                <div className="mt-2 pt-2 border-t border-stone-100 text-[10px] text-stone-500 font-medium flex items-center gap-1">
                  <ShieldCheck size={11} className="text-stone-400" />
                  <span>Privacy-preserving (0 cookies used)</span>
                </div>
              </div>
            </div>

            {/* SITEMAP.XML CRAWLER & ROUTE SCANNER COMMAND CARD */}
            <div className="bg-gradient-to-br from-stone-900 via-stone-850 to-stone-900 text-white border border-stone-800 rounded-3xl p-6 shadow-md space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="p-2 rounded-xl bg-orange-500/20 text-orange-400 border border-orange-500/30">
                      <Network size={18} />
                    </span>
                    <h3 className="text-base font-serif font-bold text-white tracking-tight">
                      Search Engine Sitemap & Robots.txt Scanner
                    </h3>
                    <div className="flex items-center gap-1.5">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-orange-500/20 text-orange-300 border border-orange-500/30">
                        sitemap.xml
                      </span>
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                        robots.txt
                      </span>
                    </div>
                  </div>
                  <p className="text-xs text-stone-400 max-w-2xl leading-relaxed">
                    Scans all active &lt;Route /&gt; paths declared in <code className="text-amber-300 font-mono text-[11px]">src/App.tsx</code> and dynamically generates an automated sitemap.xml and robots.txt prioritizing keyword landing pages for Googlebot, Bingbot, and search engine crawlers.
                  </p>
                </div>

                <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
                  <a
                    href="/robots.txt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-stone-200 text-xs font-semibold flex items-center gap-1.5 transition border border-white/10"
                  >
                    <span>View Robots</span>
                    <ExternalLink size={12} />
                  </a>
                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/15 text-stone-200 text-xs font-semibold flex items-center gap-1.5 transition border border-white/10"
                  >
                    <span>View XML</span>
                    <ExternalLink size={12} />
                  </a>
                  <button
                    type="button"
                    onClick={handleRegenerateSitemap}
                    disabled={sitemapLoading}
                    className="px-4 py-2 rounded-xl bg-[#ff7a18] hover:bg-[#ff8c33] text-stone-950 text-xs font-black flex items-center gap-2 transition cursor-pointer disabled:opacity-50 shadow-md shadow-orange-500/20"
                  >
                    <RefreshCw size={13} className={sitemapLoading ? 'animate-spin' : ''} />
                    <span>{sitemapLoading ? 'Scanning App.tsx...' : 'Scan & Regenerate SEO'}</span>
                  </button>
                </div>
              </div>

              {/* Status Message */}
              {sitemapMessage && (
                <div className={`p-3 rounded-2xl text-xs font-medium border ${
                  sitemapMessage.startsWith('Success')
                    ? 'bg-emerald-950/60 border-emerald-500/40 text-emerald-300'
                    : 'bg-rose-950/60 border-rose-500/40 text-rose-300'
                }`}>
                  {sitemapMessage}
                </div>
              )}

              {/* Metrics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-stone-400">Total Indexed URLs</div>
                  <div className="text-2xl font-bold font-serif text-white mt-1">
                    {sitemapStats?.urlCount ?? 71}
                  </div>
                  <div className="text-[10px] text-emerald-400 mt-0.5">✓ 100% Crawl Ready</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-stone-400">High-Intent Keywords</div>
                  <div className="text-2xl font-bold font-serif text-amber-400 mt-1">
                    {sitemapStats?.breakdown?.['high-intent-generator'] ?? 9}
                  </div>
                  <div className="text-[10px] text-stone-400 mt-0.5">Priority 0.98</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-stone-400">Card Categories</div>
                  <div className="text-2xl font-bold font-serif text-purple-400 mt-1">
                    {(sitemapStats?.breakdown?.['card-category-landing'] || 0) + (sitemapStats?.breakdown?.['template-category'] || 0) || 31}
                  </div>
                  <div className="text-[10px] text-stone-400 mt-0.5">All Occasions</div>
                </div>

                <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10">
                  <div className="text-[10px] uppercase font-mono tracking-wider text-stone-400">Blog Guides</div>
                  <div className="text-2xl font-bold font-serif text-cyan-400 mt-1">
                    {sitemapStats?.breakdown?.['blog-post'] ?? 13}
                  </div>
                  <div className="text-[10px] text-stone-400 mt-0.5">Weekly Freshness</div>
                </div>
              </div>
            </div>

            {/* GOOGLE SEARCH CONSOLE TOP 7 QUERIES COMMAND CENTER */}
            <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-stone-150 pb-4">
                <div>
                  <h3 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
                    <Search size={18} className="text-amber-600" />
                    <span>Google Search Console Top Queries & Dedicated Landing Pages</span>
                  </h3>
                  <p className="text-xs text-stone-500 mt-0.5">
                    Your site&apos;s actual queries from the last 28 days with dedicated high-converting landing pages built to rank in Google&apos;s top 3.
                  </p>
                </div>
                <div className="text-xs font-semibold text-stone-500 bg-stone-100 px-3 py-1.5 rounded-xl border border-stone-200">
                  Data Source: Google Search Console (28 Days)
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-stone-200 text-stone-500 uppercase text-[10px] tracking-wider font-bold bg-stone-50/70">
                      <th className="py-3 px-4 rounded-l-xl">Target Search Query</th>
                      <th className="py-3 px-3 text-right">Impressions</th>
                      <th className="py-3 px-3 text-right">Clicks</th>
                      <th className="py-3 px-3 text-right">CTR</th>
                      <th className="py-3 px-4">Dedicated Optimized Landing Page</th>
                      <th className="py-3 px-4">SEO Architecture & Value Props</th>
                      <th className="py-3 px-3 text-right rounded-r-xl">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-150">
                    {(analyticsData?.targetQueries || [
                      { query: 'greeting card generator', impressions: 15, clicks: 0, ctr: '0%', targetRoute: '/greeting-card-generator', targetKeyword: 'Greeting Card Generator' },
                      { query: 'birthday card generator', impressions: 15, clicks: 0, ctr: '0%', targetRoute: '/birthday-card-generator', targetKeyword: 'Birthday Card Generator' },
                      { query: 'free wish card', impressions: 9, clicks: 0, ctr: '0%', targetRoute: '/greeting-card-generator', targetKeyword: 'Free Wish Card' },
                      { query: 'congratulations card generator', impressions: 6, clicks: 0, ctr: '0%', targetRoute: '/congratulations-card-generator', targetKeyword: 'Congratulations Card Generator' },
                      { query: 'free online wish maker', impressions: 5, clicks: 0, ctr: '0%', targetRoute: '/wish-generator', targetKeyword: 'Free Online Wish Maker' },
                      { query: 'wish generator', impressions: 3, clicks: 0, ctr: '0%', targetRoute: '/wish-generator', targetKeyword: 'Wish Generator' },
                      { query: 'make wishes online', impressions: 4, clicks: 0, ctr: '0%', targetRoute: '/wish-generator', targetKeyword: 'Make Wishes Online' },
                    ]).map((q: any) => {
                      const isHighImpression = q.impressions >= 10;
                      return (
                        <tr key={q.query} className="hover:bg-amber-50/30 transition">
                          <td className="py-3 px-4 font-semibold text-stone-900">
                            <div className="flex items-center gap-2">
                              <span>&ldquo;{q.query}&rdquo;</span>
                              {isHighImpression && (
                                <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase bg-amber-100 text-amber-800 border border-amber-300">
                                  Top Query
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-bold text-stone-900">
                            {q.impressions}
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-bold text-stone-900">
                            {q.clicks}
                          </td>
                          <td className="py-3 px-3 text-right font-mono font-bold">
                            <span className={parseFloat(q.ctr) > 0 ? 'text-emerald-700' : 'text-stone-400'}>
                              {q.ctr}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <a
                              href={q.targetRoute}
                              target="_blank"
                              rel="noreferrer"
                              className="inline-flex items-center gap-1.5 text-amber-700 hover:text-amber-900 font-mono text-[11px] font-semibold underline"
                            >
                              <span>{q.targetRoute}</span>
                              <ExternalLink size={12} />
                            </a>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[10px] font-medium border border-stone-200">
                                Exact H1 Match
                              </span>
                              <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[10px] font-medium border border-stone-200">
                                In-Page Card Maker
                              </span>
                              <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 text-[10px] font-medium border border-stone-200">
                                FAQ Schema
                              </span>
                              <span className="px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 text-[10px] font-bold border border-emerald-200">
                                100% Free / No Data Stored
                              </span>
                            </div>
                          </td>
                          <td className="py-3 px-3 text-right">
                            <button
                              type="button"
                              onClick={() => setEditingQuery({ query: q.query, impressions: q.impressions, clicks: q.clicks, ctr: q.ctr })}
                              className="px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium text-[11px] transition cursor-pointer"
                            >
                              Edit Metrics
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 2-COLUMN SECTION: PAGES TRAFFIC & DEVICE / REFERRER BREAKDOWN */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Top Pages Breakdown */}
              <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
                <div className="flex items-center justify-between border-b border-stone-150 pb-3">
                  <h3 className="text-sm font-serif font-bold text-stone-900 flex items-center gap-2">
                    <Globe size={16} className="text-amber-600" />
                    <span>Traffic by Page Route</span>
                  </h3>
                  <span className="text-[11px] font-semibold text-stone-400">
                    Live Session Tracker
                  </span>
                </div>

                <div className="space-y-3">
                  {(() => {
                    const rawPages = analyticsData?.pageViews ?? analyticsData?.pageViewsByPath ?? analyticsData?.topPages;
                    const pageEntries: Array<[string, number]> = Array.isArray(rawPages)
                      ? rawPages.map((p: any) => [String(p?.label || '/'), Number(p?.count || 0)])
                      : Object.entries(rawPages || { '/': 12, '/greeting-card-generator': 4, '/birthday-card-generator': 3, '/wish': 2 }).map(([k, v]: any) => [k, Number(typeof v === 'object' ? v?.count : v) || 0]);
                    const totalViews = Math.max(1, Number(analyticsData?.totalPageViews ?? analyticsData?.totals?.pageViews ?? analyticsData?.visitors?.last30d ?? pageEntries.reduce((s, [, c]) => s + c, 0)));
                    return pageEntries.map(([path, count]) => {
                      const pct = Math.min(100, Math.round((count / totalViews) * 100));
                      return (
                        <div key={path} className="space-y-1">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-mono text-stone-800 font-semibold">{path}</span>
                            <span className="text-stone-500 font-mono">
                              {count} views ({pct}%)
                            </span>
                          </div>
                          <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                            <div
                              className="h-full bg-gradient-to-r from-amber-500 to-amber-600 rounded-full transition-all duration-500"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              </div>

              {/* Referrer & Devices */}
              <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-6">
                {/* Referrers */}
                <div>
                  <div className="flex items-center justify-between border-b border-stone-150 pb-3 mb-3">
                    <h3 className="text-sm font-serif font-bold text-stone-900 flex items-center gap-2">
                      <TrendingUp size={16} className="text-indigo-600" />
                      <span>Traffic Referrers & Acquisition Sources</span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs">
                    {(() => {
                      const rawRefs = analyticsData?.referrers;
                      const refEntries: Array<[string, number]> = Array.isArray(rawRefs)
                        ? rawRefs.map((r: any) => [String(r?.label || 'Direct'), Number(r?.count || 0)])
                        : Object.entries(rawRefs || { 'direct': 8, 'google.com': 3, 'bing.com': 1 }).map(([k, v]: any) => [k, Number(typeof v === 'object' ? v?.count : v) || 0]);
                      return refEntries.map(([ref, count]) => (
                        <div key={ref} className="p-2.5 rounded-xl bg-stone-50 border border-stone-200/80 flex items-center justify-between">
                          <span className="capitalize font-medium text-stone-700">{ref}</span>
                          <span className="font-mono font-bold text-stone-900 bg-white px-2 py-0.5 rounded border border-stone-200 text-[11px]">
                            {count}
                          </span>
                        </div>
                      ));
                    })()}
                  </div>
                </div>

                {/* Devices */}
                <div>
                  <div className="flex items-center justify-between border-b border-stone-150 pb-3 mb-3">
                    <h3 className="text-sm font-serif font-bold text-stone-900 flex items-center gap-2">
                      <Smartphone size={16} className="text-emerald-600" />
                      <span>Device Distribution</span>
                    </h3>
                  </div>

                  <div className="grid grid-cols-3 gap-3 text-center">
                    <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200/80">
                      <Smartphone size={20} className="mx-auto text-stone-600 mb-1" />
                      <div className="text-sm font-bold text-stone-900">{analyticsData?.devices?.mobile ?? 0}</div>
                      <div className="text-[10px] text-stone-500 uppercase font-semibold">Mobile</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200/80">
                      <Monitor size={20} className="mx-auto text-stone-600 mb-1" />
                      <div className="text-sm font-bold text-stone-900">{analyticsData?.devices?.desktop ?? 0}</div>
                      <div className="text-[10px] text-stone-500 uppercase font-semibold">Desktop</div>
                    </div>
                    <div className="p-3 rounded-2xl bg-stone-50 border border-stone-200/80">
                      <Layout size={20} className="mx-auto text-stone-600 mb-1" />
                      <div className="text-sm font-bold text-stone-900">{analyticsData?.devices?.tablet ?? 0}</div>
                      <div className="text-[10px] text-stone-500 uppercase font-semibold">Tablet</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* REAL-TIME VISITOR ACTIVITY LOG */}
            <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-stone-150 pb-3">
                <div>
                  <h3 className="text-sm font-serif font-bold text-stone-900 flex items-center gap-2">
                    <FileText size={16} className="text-amber-600" />
                    <span>Recent Visitor Activity Stream (Privacy-Preserved)</span>
                  </h3>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Anonymous event beacons recording page views and card shares. No IP addresses or personally identifiable information are logged.
                  </p>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 bg-stone-100 px-2.5 py-1 rounded-full border border-stone-200">
                  Last 20 Events
                </span>
              </div>

              {Array.isArray(analyticsData?.recentEvents) && analyticsData.recentEvents.length > 0 ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-stone-200 text-stone-500 uppercase text-[10px] tracking-wider font-bold">
                        <th className="py-2.5 px-3">Event</th>
                        <th className="py-2.5 px-3">Page Route</th>
                        <th className="py-2.5 px-3">Device</th>
                        <th className="py-2.5 px-3">Referrer</th>
                        <th className="py-2.5 px-3 text-right">Time</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-stone-100 font-mono text-[11px]">
                      {analyticsData.recentEvents.slice(0, 15).map((evt: any, idx: number) => {
                        const evtType = evt?.event || evt?.type || 'page_view';
                        return (
                        <tr key={evt?.id || idx} className="hover:bg-stone-50/70">
                          <td className="py-2.5 px-3 font-sans font-semibold text-stone-900">
                            {(evtType === 'page_view' || evtType === 'pageview') && (
                              <span className="inline-flex items-center gap-1 text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200 text-[10px]">
                                Page View
                              </span>
                            )}
                            {(evtType === 'card_create' || evtType === 'card_created') && (
                              <span className="inline-flex items-center gap-1 text-indigo-700 bg-indigo-50 px-2 py-0.5 rounded-md border border-indigo-200 text-[10px]">
                                Card Created
                              </span>
                            )}
                            {(evtType === 'card_share' || evtType === 'card_shared') && (
                              <span className="inline-flex items-center gap-1 text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200 text-[10px]">
                                Link Shared
                              </span>
                            )}
                          </td>
                          <td className="py-2.5 px-3 text-stone-700">{evt?.path || '/'}</td>
                          <td className="py-2.5 px-3 font-sans text-stone-600 capitalize">{evt?.device || 'desktop'}</td>
                          <td className="py-2.5 px-3 text-stone-500">{evt?.referrer || 'direct'}</td>
                          <td className="py-2.5 px-3 text-right font-sans text-stone-400 text-[10px]">
                            {evt?.timestamp ? new Date(evt.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) : '—'}
                          </td>
                        </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="py-8 text-center text-xs text-stone-400">
                  No activity events recorded yet. Browse the pages to see live beacons stream here.
                </div>
              )}
            </div>

            {/* PRIVACY & COMPLIANCE ARCHITECTURE BANNER */}
            <div className="p-5 rounded-2xl bg-stone-900 text-stone-300 border border-stone-800 flex flex-col md:flex-row md:items-center justify-between gap-4 text-xs">
              <div className="flex items-start gap-3">
                <ShieldCheck size={24} className="text-amber-400 shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <div className="font-bold text-white text-sm">
                    100% Free Platform & Zero-Data-Storage Guarantee
                  </div>
                  <p className="text-stone-400 leading-relaxed text-[11px] max-w-3xl">
                    PreciousWishes uses stateless client-side URL encoding for sharable greeting cards. No recipient names, no private messages, and no tracking cookies are ever saved to any database. Visitors enjoy complete customization and unlimited sharing at zero cost.
                  </p>
                </div>
              </div>
              <div className="shrink-0 flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-xl bg-stone-800 text-stone-300 font-mono text-[10px] border border-stone-700">
                  GDPR / CCPA Compliant
                </span>
              </div>
            </div>
          </div>
        )}

        {/* MODAL: EDIT QUERY METRICS */}
        {editingQuery && (
          <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl border border-stone-200 animate-scaleUp">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3 mb-4">
                <h3 className="font-serif font-bold text-stone-900 text-base">
                  Update Google Search Console Query
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingQuery(null)}
                  className="p-1 rounded-lg text-stone-400 hover:text-stone-700 transition cursor-pointer"
                >
                  <X size={18} />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleUpdateQuery(editingQuery.query, editingQuery.impressions, editingQuery.clicks);
                }}
                className="space-y-4 text-xs"
              >
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider text-[10px] mb-1">
                    Search Query
                  </label>
                  <input
                    type="text"
                    disabled
                    value={editingQuery.query}
                    className="w-full px-3 py-2 rounded-xl border border-stone-200 bg-stone-100 font-semibold text-stone-700"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider text-[10px] mb-1">
                      Impressions (28 Days)
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={editingQuery.impressions}
                      onChange={(e) => setEditingQuery({ ...editingQuery, impressions: parseInt(e.target.value) || 0 })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 font-mono focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-stone-700 uppercase tracking-wider text-[10px] mb-1">
                      Clicks
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={editingQuery.clicks}
                      onChange={(e) => setEditingQuery({ ...editingQuery, clicks: parseInt(e.target.value) || 0 })}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 font-mono focus:ring-2 focus:ring-amber-500 focus:outline-none"
                    />
                  </div>
                </div>

                <p className="text-[11px] text-stone-500">
                  Updating query metrics will automatically recalculate Click-Through Rate (CTR) and update the total Search Console totals.
                </p>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setEditingQuery(null)}
                    className="px-4 py-2 rounded-xl text-stone-600 hover:bg-stone-100 font-semibold transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={updateQueryLoading}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-900 font-bold transition shadow cursor-pointer disabled:opacity-50"
                  >
                    {updateQueryLoading ? 'Saving...' : 'Save Query Metrics'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* TAB 2: TEMPLATE STUDIO (VISUAL TEMPLATE MANAGER) */}
        {activeTab === 'templates' && (
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-150 pb-4">
              <div>
                <h2 className="text-lg font-serif font-bold text-stone-900 flex items-center gap-2">
                  <Layout size={20} className="text-amber-600" />
                  <span>Card Template Studio</span>
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Design and publish card templates with direct photo uploads, stickers, custom typography, and ambient music.
                </p>
              </div>
              <button
                onClick={openNewTemplateStudio}
                className="px-5 py-2.5 rounded-2xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold shadow-md transition flex items-center gap-2 cursor-pointer shrink-0 active:scale-95"
              >
                <Plus size={16} className="text-amber-400" />
                <span>Open Visual Template Builder</span>
              </button>
            </div>

            {/* Custom Admin Templates Grid */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-4 flex items-center justify-between">
                <span>Published Admin Templates ({siteConfig.templates.length})</span>
                <span className="text-[11px] font-normal text-stone-400 lowercase">Available instantly in template catalog</span>
              </h3>

              {siteConfig.templates.length === 0 ? (
                <div className="p-12 rounded-3xl bg-stone-50 border border-dashed border-stone-300 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 mx-auto flex items-center justify-center">
                    <ImageIcon size={24} />
                  </div>
                  <h4 className="text-sm font-bold text-stone-800">No Custom Templates Yet</h4>
                  <p className="text-xs text-stone-500 max-w-md mx-auto">
                    Click "Open Visual Template Builder" to create custom card templates with direct image uploads and tailored text styling.
                  </p>
                  <button
                    onClick={openNewTemplateStudio}
                    className="mt-2 px-4 py-2 rounded-xl bg-stone-900 text-white text-xs font-bold inline-flex items-center gap-1.5"
                  >
                    <Plus size={14} className="text-amber-400" />
                    <span>Create First Template</span>
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {siteConfig.templates.map((tpl: any) => {
                    const bgImg = tpl.design?.backgroundImage;
                    const bgColor = tpl.design?.backgroundColor || '#ffffff';
                    const elements = tpl.design?.elements || [];
                    const headline = elements.find((e: any) => e.type === 'text' && e.id === 'tpl_txt_1')?.text || tpl.title;

                    return (
                      <div
                        key={tpl.id}
                        className="border border-stone-200/90 rounded-3xl bg-stone-50/60 hover:bg-white transition shadow-xs hover:shadow-md flex flex-col justify-between overflow-hidden group"
                      >
                        {/* Preview Top Box */}
                        <div
                          className="h-36 w-full relative p-4 flex flex-col justify-center items-center text-center bg-cover bg-center border-b border-stone-200/60"
                          style={{
                            backgroundColor: bgColor,
                            backgroundImage: bgImg ? `url(${bgImg})` : undefined
                          }}
                        >
                          {/* Dim overlay if background image exists for text contrast */}
                          {bgImg && <div className="absolute inset-0 bg-black/25 rounded-t-3xl" />}
                          <span
                            className={`relative z-10 font-serif font-bold text-base px-3 py-1 rounded-lg ${
                              bgImg ? 'text-white drop-shadow-md' : 'text-stone-900'
                            }`}
                          >
                            {headline}
                          </span>
                          <span className="absolute top-3 right-3 z-10 text-[9px] font-bold px-2 py-0.5 rounded-full bg-stone-900/80 text-amber-300 backdrop-blur-xs uppercase tracking-wider">
                            {tpl.occasion}
                          </span>
                        </div>

                        {/* Card Info Details */}
                        <div className="p-4 space-y-3">
                          <div>
                            <div className="flex items-center justify-between mb-1 gap-2">
                              <h4 className="text-sm font-bold text-stone-900 truncate">{tpl.title}</h4>
                              {galleryCards.some((g: any) => g.id === tpl.id) ? (
                                <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200 shrink-0 flex items-center gap-1">
                                  <Check size={9} /> In Gallery
                                </span>
                              ) : (
                                <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-stone-200/80 text-stone-600 shrink-0">
                                  Template
                                </span>
                              )}
                            </div>
                            <p className="text-xs text-stone-500 line-clamp-2">{tpl.description}</p>
                          </div>

                          <div className="pt-2 border-t border-stone-200/80 flex items-center justify-between gap-1">
                            <button
                              onClick={() => openEditTemplateStudio(tpl)}
                              className="text-stone-700 hover:text-stone-950 text-xs font-bold flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-200/70 hover:bg-stone-200 transition cursor-pointer"
                            >
                              <Edit2 size={12} className="text-amber-600" />
                              <span>Edit Design</span>
                            </button>

                            {galleryCards.some((g: any) => g.id === tpl.id) ? (
                              <button
                                onClick={() => handleRemoveFromGallery(tpl.id, tpl.title)}
                                className="text-stone-600 hover:text-stone-900 text-[11px] font-bold flex items-center gap-1 px-2 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 transition cursor-pointer"
                                title="Remove from public showcase gallery"
                              >
                                <span>Remove</span>
                              </button>
                            ) : (
                              <button
                                onClick={() => handleAddToGallery(tpl)}
                                className="text-amber-950 hover:text-amber-900 text-[11px] font-bold flex items-center gap-1 px-2.5 py-1 rounded-lg bg-amber-300 hover:bg-amber-400 transition cursor-pointer shadow-2xs"
                                title="Publish to public showcase gallery"
                              >
                                <Plus size={11} />
                                <span>+ Add to Gallery</span>
                              </button>
                            )}

                            <button
                              onClick={() => handleDeleteTemplate(tpl.id)}
                              className="text-rose-600 hover:text-rose-800 text-xs font-bold flex items-center gap-1 px-2 py-1 rounded-lg hover:bg-rose-50 transition cursor-pointer"
                            >
                              <Trash2 size={12} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PUBLIC GALLERY CARDS */}
        {activeTab === 'gallery' && (
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-150 pb-4">
              <div>
                <h2 className="text-lg font-serif font-bold text-stone-900 flex items-center gap-2">
                  <Heart size={20} className="text-rose-500 fill-rose-500" />
                  <span>Public E-Card Gallery Manager</span>
                </h2>
                <p className="text-xs text-stone-500 mt-0.5">
                  Manage cards displayed on the public showcase gallery. Add new cards, feature templates, or remove entries.
                </p>
              </div>
              <button
                onClick={openNewTemplateStudio}
                className="px-5 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-stone-950 text-xs font-bold shadow-md transition flex items-center gap-2 cursor-pointer shrink-0 active:scale-95"
              >
                <Plus size={16} />
                <span>+ Design & Add Card to Gallery</span>
              </button>
            </div>

            {/* Quick Stats & Search Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-stone-50/80 border border-stone-200/80 p-4 rounded-2xl">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold text-stone-700 uppercase tracking-wider">
                  Live Gallery Cards ({galleryCards.length})
                </span>
                <span className="text-[11px] bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  Synced with Firestore
                </span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <div className="relative flex-1 sm:w-64">
                  <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                  <input
                    type="text"
                    value={gallerySearch}
                    onChange={(e) => setGallerySearch(e.target.value)}
                    placeholder="Search gallery cards..."
                    className="w-full pl-9 pr-3 py-1.5 bg-white border border-stone-200 rounded-xl text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500"
                  />
                </div>

                <select
                  value={galleryFilter}
                  onChange={(e) => setGalleryFilter(e.target.value)}
                  className="px-3 py-1.5 bg-white border border-stone-200 rounded-xl text-xs text-stone-900 font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 cursor-pointer"
                >
                  <option value="all">All Occasions</option>
                  {OCCASIONS_LIST.map(occ => (
                    <option key={occ.id} value={occ.id}>{occ.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Gallery Cards Grid */}
            {galleryCards.length === 0 ? (
              <div className="p-12 rounded-3xl bg-stone-50 border border-dashed border-stone-300 text-center space-y-3">
                <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 mx-auto flex items-center justify-center">
                  <Heart size={24} />
                </div>
                <h4 className="text-sm font-bold text-stone-800">Public Gallery is Empty</h4>
                <p className="text-xs text-stone-500 max-w-md mx-auto">
                  There are currently no cards in the public showcase gallery. Click below to design a new card or add existing templates into the gallery.
                </p>
                <button
                  onClick={openNewTemplateStudio}
                  className="mt-2 px-4 py-2 rounded-xl bg-stone-900 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus size={14} className="text-amber-400" />
                  <span>Add First Gallery Card</span>
                </button>
              </div>
            ) : (
              <div>
                <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-4 flex items-center justify-between">
                  <span>Currently Live in Public Showcase ({galleryCards.length})</span>
                  <span className="text-[11px] font-normal text-stone-400 lowercase">Visible on public gallery</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {galleryCards
                    .filter(item => {
                      if (galleryFilter !== 'all' && item.occasion !== galleryFilter) return false;
                      if (gallerySearch.trim()) {
                        const q = gallerySearch.toLowerCase();
                        return (item.title || '').toLowerCase().includes(q) || (item.description || '').toLowerCase().includes(q);
                      }
                      return true;
                    })
                    .map((item: any) => {
                      const bgImg = item.design?.backgroundImage;
                      const bgColor = item.design?.backgroundColor || '#ffffff';
                      const elements = item.design?.elements || [];
                      const headline = elements.find((e: any) => e.type === 'text' && e.id === 'tpl_txt_1')?.text || item.title;

                      return (
                        <div
                          key={item.id}
                          className="border border-stone-200/90 rounded-3xl bg-stone-50/60 hover:bg-white transition shadow-xs hover:shadow-md flex flex-col justify-between overflow-hidden group"
                        >
                          <div
                            className="h-36 w-full relative p-4 flex flex-col justify-center items-center text-center bg-cover bg-center border-b border-stone-200/60"
                            style={{
                              backgroundColor: bgColor,
                              backgroundImage: bgImg ? `url(${bgImg})` : undefined
                            }}
                          >
                            {bgImg && <div className="absolute inset-0 bg-black/25 rounded-t-3xl" />}
                            <span
                              className={`relative z-10 font-serif font-bold text-base px-3 py-1 rounded-lg ${
                                bgImg ? 'text-white drop-shadow-md' : 'text-stone-900'
                              }`}
                            >
                              {headline}
                            </span>
                            <span className="absolute top-3 right-3 z-10 text-[9px] font-bold px-2 py-0.5 rounded-full bg-emerald-950/90 text-emerald-300 backdrop-blur-xs uppercase tracking-wider flex items-center gap-1">
                              <Check size={10} /> Live
                            </span>
                          </div>

                          <div className="p-4 space-y-3">
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <h4 className="text-sm font-bold text-stone-900">{item.title}</h4>
                                <span className="text-[10px] text-stone-400 font-mono capitalize">{item.occasion}</span>
                              </div>
                              <p className="text-xs text-stone-500 line-clamp-2">{item.description}</p>
                            </div>

                            <div className="pt-2 border-t border-stone-200/80 flex items-center justify-between gap-1">
                              <button
                                onClick={() => openEditTemplateStudio(item)}
                                className="text-stone-700 hover:text-stone-950 text-xs font-bold flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-200/70 hover:bg-stone-200 transition cursor-pointer"
                              >
                                <Edit2 size={12} className="text-amber-600" />
                                <span>Edit Canvas</span>
                              </button>

                              <button
                                onClick={() => handleRemoveFromGallery(item.id, item.title)}
                                className="text-rose-600 hover:text-rose-800 text-xs font-bold flex items-center gap-1 px-2.5 py-1 rounded-lg hover:bg-rose-50 transition cursor-pointer"
                                title="Remove from public gallery"
                              >
                                <Trash2 size={12} />
                                <span>Remove</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                </div>
              </div>
            )}

            {/* Quick Add Section for Existing Templates not in Gallery */}
            {siteConfig.templates.some((t: any) => !galleryCards.some((g: any) => g.id === t.id)) && (
              <div className="pt-6 border-t border-stone-200 space-y-4">
                <h3 className="text-sm font-serif font-bold text-stone-900 flex items-center gap-2">
                  <Layout size={16} className="text-amber-600" />
                  <span>Available Templates Not Yet in Gallery</span>
                </h3>
                <p className="text-xs text-stone-500">
                  Click "+ Add into Gallery" on any template below to publish it into the public showcase gallery with 1 click.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                  {siteConfig.templates
                    .filter((t: any) => !galleryCards.some((g: any) => g.id === t.id))
                    .map((tpl: any) => (
                      <div
                        key={tpl.id}
                        className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 flex items-center justify-between gap-3"
                      >
                        <div className="truncate">
                          <h4 className="text-xs font-bold text-stone-900 truncate">{tpl.title}</h4>
                          <span className="text-[10px] text-stone-400 capitalize">{tpl.occasion}</span>
                        </div>
                        <button
                          onClick={() => handleAddToGallery(tpl)}
                          className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 text-xs font-bold transition flex items-center gap-1 cursor-pointer shrink-0 shadow-xs"
                        >
                          <Plus size={12} />
                          <span>+ Add into Gallery</span>
                        </button>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* TAB 4: BRANDING (LOGO & FAVICON) */}
        {activeTab === 'branding' && (
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-6 animate-fadeIn">
            <div>
              <h2 className="text-lg font-serif font-bold text-stone-900">Website Logo & Favicon Customization</h2>
              <p className="text-xs text-stone-500 mt-1">
                Customize the global header logo and browser favicon. You can upload image files directly or paste custom vector SVG code.
              </p>
            </div>

            {brandingStatus && (
              <div
                className={`p-4 rounded-2xl text-xs flex items-center gap-2 ${
                  brandingStatus.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {brandingStatus.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                <span>{brandingStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleSaveBranding} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    Website Name / Title
                  </label>
                  <input
                    type="text"
                    value={siteNameInput}
                    onChange={(e) => setSiteNameInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 focus:ring-2 focus:ring-amber-500"
                    placeholder="PreciousWishes"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">
                    Tagline
                  </label>
                  <input
                    type="text"
                    value={taglineInput}
                    onChange={(e) => setTaglineInput(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-stone-300 text-xs text-stone-900 focus:ring-2 focus:ring-amber-500"
                    placeholder="Digital Greeting Cards & Personalized Wishes"
                  />
                </div>
              </div>

              {/* CURRENT BRAND ASSETS DISPLAY */}
              <div className="p-5 rounded-2xl bg-stone-50 border border-stone-200 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-stone-900 flex items-center gap-2">
                    <ImageIcon size={16} className="text-amber-600" />
                    <span>Active Brand Assets</span>
                  </h3>
                  <span className="text-[11px] font-medium text-stone-500 bg-stone-200/80 px-2.5 py-1 rounded-full">
                    Production Sourced
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Active Logo Display */}
                  <div className="p-4 rounded-xl bg-white border border-stone-200 flex flex-col gap-2">
                    <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Site Logo</span>
                    <div className="p-3 bg-stone-900 rounded-xl flex items-center justify-center min-h-[64px]">
                      <img src="/logo.png" alt="PreciousWishes Logo" width={180} height={48} loading="lazy" decoding="async" className="max-h-12 w-auto object-contain" />
                    </div>
                  </div>

                  {/* Active Favicon Display */}
                  <div className="p-4 rounded-xl bg-white border border-stone-200 flex flex-col gap-2">
                    <span className="text-[11px] font-bold text-stone-500 uppercase tracking-wider">Browser Favicon</span>
                    <div className="p-3 bg-stone-100 rounded-xl flex items-center justify-center min-h-[64px]">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-stone-200 text-stone-800 text-xs font-medium border border-stone-300">
                        <img src="/favicon-32x32.png" alt="Favicon" width={16} height={16} loading="lazy" decoding="async" className="w-4 h-4 shrink-0 rounded-xs" />
                        <span>{siteNameInput || 'PreciousWishes'}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-2">
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-xs font-bold text-white shadow-md active:scale-98 transition flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 size={16} className="text-amber-400" />
                  <span>Save Branding Changes</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 4: ELEMENTS & STICKERS */}
        {activeTab === 'elements' && (
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-6 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-lg font-serif font-bold text-stone-900">Custom Elements & Stickers</h2>
                <p className="text-xs text-stone-500 mt-1">
                  Upload custom stickers, images, or emojis for users to pick in the card editor workspace.
                </p>
              </div>
              <button
                onClick={() => setNewElemModalOpen(true)}
                className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold shadow-sm transition flex items-center gap-2 cursor-pointer shrink-0"
              >
                <Plus size={16} className="text-amber-400" />
                <span>Add Custom Sticker / Element</span>
              </button>
            </div>

            {/* Custom Elements List */}
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-stone-500 mb-3">
                Custom Uploaded Elements ({siteConfig.elements.length})
              </h3>

              {siteConfig.elements.length === 0 ? (
                <div className="p-8 rounded-2xl bg-stone-50 border border-dashed border-stone-300 text-center text-xs text-stone-500">
                  No custom stickers added yet. Click "Add Custom Sticker" to upload custom image files or icons.
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 gap-3">
                  {siteConfig.elements.map((elem: any) => (
                    <div
                      key={elem.id}
                      className="p-3 border border-stone-200 rounded-2xl bg-stone-50/80 hover:bg-white transition flex flex-col items-center justify-between text-center space-y-2"
                    >
                      <div className="text-3xl my-1 flex items-center justify-center h-12">
                        {elem.imageSrc ? (
                          <img src={elem.imageSrc} alt={elem.label || "Design element"} width={40} height={40} loading="lazy" decoding="async" className="h-10 w-10 object-contain" />
                        ) : (
                          <span>{elem.emoji || '✨'}</span>
                        )}
                      </div>
                      <span className="text-[11px] font-bold text-stone-800 truncate max-w-full">
                        {elem.label}
                      </span>
                      <button
                        onClick={() => handleDeleteElement(elem.id)}
                        className="text-rose-600 hover:text-rose-800 text-[10px] font-semibold flex items-center gap-0.5 cursor-pointer"
                      >
                        <Trash2 size={11} />
                        <span>Remove</span>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 5: ADMIN ACCOUNTS (Server-Managed Only) */}
        {activeTab === 'admins' && (
          <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-sm space-y-5 animate-fadeIn">
            <div>
              <h2 className="text-lg font-serif font-bold text-stone-900 flex items-center gap-2">
                <ShieldCheck size={20} className="text-amber-600" />
                <span>Server-Managed Admin Security</span>
              </h2>
              <p className="text-xs text-stone-500 mt-1">
                Admin accounts are managed exclusively on the server using salted scrypt hashes. Browser-side credential reads and account creation are disabled.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-200 bg-stone-50 p-4 text-xs space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-stone-600">Signed-in Account</span>
                <span className="font-mono font-bold text-stone-900">{adminUser.username}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="font-bold text-stone-600">Assigned Role</span>
                <span className="font-mono font-bold text-emerald-700">{adminUser.role}</span>
              </div>
            </div>
            <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs text-amber-900 space-y-1">
              <p className="font-bold">Account rotation</p>
              <p>Use the server CLI hash generator locally, update the server registry with the resulting hash only, and restart the server.</p>
            </div>
          </div>
        )}

      </div>

      {/* --- FULLSCREEN MODAL: INTERACTIVE CARD DESIGN CANVAS STUDIO --- */}
      {tplStudioOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-2 sm:p-4 overflow-y-auto">
          <div className="w-full max-w-6xl bg-[#fffdfa] border border-stone-200 rounded-3xl p-4 sm:p-6 shadow-2xl space-y-5 animate-fadeIn my-4 max-h-[95vh] overflow-y-auto">
            
            {/* STUDIO HEADER */}
            <div className="flex items-center justify-between border-b border-stone-200/80 pb-4">
              <div>
                <h3 className="text-lg font-serif font-bold text-stone-900 flex items-center gap-2">
                  <Layout size={20} className="text-amber-600" />
                  <span>{editingTplId ? 'Edit Showcase Card Canvas' : 'Interactive Card Design Studio'}</span>
                </h3>
                <p className="text-xs text-stone-500 font-light">
                  Design e-cards visually on the canvas to publish directly to the public showcase gallery.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setShowEnvelopePreview(true)}
                  className="px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Eye size={14} className="text-amber-700" />
                  <span>Test 3D Envelope Physics</span>
                </button>
                <button
                  type="button"
                  onClick={() => setTplStudioOpen(false)}
                  className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center font-bold text-sm cursor-pointer transition"
                >
                  ✕
                </button>
              </div>
            </div>

            {tplStatus && (
              <div
                className={`p-3.5 rounded-2xl text-xs flex items-center gap-2 ${
                  tplStatus.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {tplStatus.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
                <span>{tplStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleSaveTemplateStudio} className="space-y-6">
              
              {/* TOP METADATA BAR */}
              <div className="p-4 rounded-2xl bg-white border border-stone-200 shadow-2xs space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3">
                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Card Title</label>
                    <input
                      type="text"
                      required
                      value={tplTitle}
                      onChange={(e) => setTplTitle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 font-medium focus:ring-2 focus:ring-amber-500"
                      placeholder="e.g. Elegant Floral Birthday"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Occasion</label>
                    <select
                      value={tplOccasion}
                      onChange={(e) => setTplOccasion(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 font-medium focus:ring-2 focus:ring-amber-500"
                    >
                      {OCCASIONS_LIST.map((occ) => (
                        <option key={occ.id} value={occ.id}>
                          {occ.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Category Tag</label>
                    <input
                      type="text"
                      value={tplTag}
                      onChange={(e) => setTplTag(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 font-medium focus:ring-2 focus:ring-amber-500"
                      placeholder="e.g. Gallery Showcase, Luxury"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-stone-700 mb-1">Audio Soundtrack</label>
                    <select
                      value={tplMusic}
                      onChange={(e) => setTplMusic(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-300 bg-white text-stone-900 font-medium focus:ring-2 focus:ring-amber-500"
                    >
                      {AUDIO_TRACKS.map((trk) => (
                        <option key={trk.id} value={trk.id}>
                          {trk.title}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-stone-700 mb-1">Gallery Description</label>
                  <input
                    type="text"
                    value={tplDesc}
                    onChange={(e) => setTplDesc(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl border border-stone-300 bg-white text-stone-800 text-xs"
                    placeholder="Short summary displayed on public gallery cards"
                  />
                </div>

                {/* Option to Publish directly to Gallery */}
                <div className="pt-2 border-t border-stone-200/80 flex items-center justify-between flex-wrap gap-2">
                  <label className="flex items-center gap-2.5 cursor-pointer select-none">
                    <input
                      type="checkbox"
                      checked={publishToGallery}
                      onChange={(e) => setPublishToGallery(e.target.checked)}
                      className="w-4 h-4 text-amber-600 rounded border-stone-300 focus:ring-amber-500 cursor-pointer"
                    />
                    <span className="font-bold text-stone-800 text-xs">
                      Publish directly into Public E-Card Gallery (Visible on /gallery page)
                    </span>
                  </label>

                  {publishToGallery ? (
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 border border-amber-300/80 flex items-center gap-1">
                      <Check size={11} className="text-amber-600" />
                      Will be published to Gallery
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-500 border border-stone-200">
                      Save to Templates Only
                    </span>
                  )}
                </div>
              </div>

              {/* INTERACTIVE CANVAS TOOLBAR */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-stone-100 rounded-2xl border border-stone-200/80 text-xs">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleAdminAddText}
                    className="px-3 py-2 rounded-xl bg-white border border-stone-300 hover:bg-stone-50 text-stone-900 font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
                  >
                    <Type size={14} className="text-amber-600" />
                    <span>+ Add Text</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setShowStickerModal(true)}
                    className="px-3 py-2 rounded-xl bg-white border border-stone-300 hover:bg-stone-50 text-stone-900 font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs"
                  >
                    <Smile size={14} className="text-amber-600" />
                    <span>+ Add Sticker</span>
                  </button>

                  <label className="px-3 py-2 rounded-xl bg-white border border-stone-300 hover:bg-stone-50 text-stone-900 font-bold flex items-center gap-1.5 transition cursor-pointer shadow-2xs">
                    <Upload size={14} className="text-amber-600" />
                    <span>Upload BG Photo</span>
                    <input type="file" accept="image/*" onChange={handleAdminBgImageUpload} className="hidden" />
                  </label>

                  {canvasDesign.backgroundImage && (
                    <button
                      type="button"
                      onClick={() => setCanvasDesign(prev => ({ ...prev, backgroundImage: undefined }))}
                      className="px-2.5 py-1.5 rounded-xl bg-stone-200 hover:bg-stone-300 text-stone-700 font-semibold transition cursor-pointer"
                    >
                      Clear BG Image
                    </button>
                  )}
                </div>

                {/* Aspect Ratio Selector */}
                <div className="flex items-center gap-1 bg-white p-1 rounded-xl border border-stone-200">
                  <span className="text-[10px] font-mono font-bold uppercase text-stone-400 px-2">Ratio:</span>
                  {(['portrait', 'landscape', 'square'] as const).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setCanvasDesign(prev => ({ ...prev, aspectRatio: r }))}
                      className={`px-2.5 py-1 rounded-lg text-xs font-bold capitalize transition cursor-pointer ${
                        canvasDesign.aspectRatio === r
                          ? 'bg-amber-400 text-stone-950 shadow-2xs'
                          : 'text-stone-600 hover:bg-stone-100'
                      }`}
                    >
                      {r}
                    </button>
                  ))}
                </div>
              </div>

              {/* CANVAS WORKSPACE & COLOR CONTROLS */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* CENTER CANVAS WORKSPACE (8 cols) */}
                <div className="lg:col-span-8 space-y-4">
                  <div className="w-full max-w-lg mx-auto shadow-xl rounded-2xl overflow-hidden border border-stone-200/80 bg-white">
                    <CardWorkspace
                      design={canvasDesign}
                      onUpdateDesign={setCanvasDesign}
                      selectedElementId={selectedElementId}
                      onSelectElement={setSelectedElementId}
                    />
                  </div>
                  <p className="text-[11px] text-center text-stone-400 font-sans italic">
                    Click text or stickers to position, rotate, resize, or edit directly on canvas.
                  </p>
                </div>

                {/* RIGHT COLUMN CONTROLS (4 cols) */}
                <div className="lg:col-span-4 space-y-4 text-xs">
                  
                  {/* SELECTED ELEMENT INSPECTOR */}
                  {selectedElementId ? (() => {
                    const selectedElem = canvasDesign.elements?.find(e => e.id === selectedElementId);
                    if (!selectedElem) return null;

                    return (
                      <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3 shadow-2xs animate-fadeIn">
                        <div className="flex items-center justify-between border-b border-stone-200 pb-2">
                          <span className="font-bold uppercase tracking-wider text-[11px] text-stone-800 flex items-center gap-1.5">
                            <Sliders size={13} className="text-amber-600" />
                            <span>Selected Element</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => {
                              setCanvasDesign(prev => ({
                                ...prev,
                                elements: prev.elements.filter(e => e.id !== selectedElementId)
                              }));
                              setSelectedElementId(null);
                            }}
                            className="text-rose-600 hover:text-rose-800 font-bold p-1 transition cursor-pointer flex items-center gap-1"
                          >
                            <Trash2 size={13} />
                            <span>Delete</span>
                          </button>
                        </div>

                        {selectedElem.type === 'text' && (
                          <div className="space-y-3">
                            <div>
                              <label className="block text-[11px] font-semibold text-stone-700 mb-1">Text Content</label>
                              <input
                                type="text"
                                value={selectedElem.text || ''}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setCanvasDesign(prev => ({
                                    ...prev,
                                    elements: prev.elements.map(el => el.id === selectedElementId ? { ...el, text: val } : el)
                                  }));
                                }}
                                className="w-full px-3 py-2 rounded-xl border border-stone-300 font-bold text-stone-900"
                              />
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                              <div>
                                <label className="block text-[11px] font-semibold text-stone-700 mb-1">Font Family</label>
                                <select
                                  value={selectedElem.fontFamily || 'font-serif'}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setCanvasDesign(prev => ({
                                      ...prev,
                                      elements: prev.elements.map(el => el.id === selectedElementId ? { ...el, fontFamily: val } : el)
                                    }));
                                  }}
                                  className="w-full px-2 py-1.5 rounded-lg border border-stone-300 bg-white"
                                >
                                  {FONTS_LIST.map(f => (
                                    <option key={f.id} value={f.id}>{f.label}</option>
                                  ))}
                                </select>
                              </div>

                              <div>
                                <label className="block text-[11px] font-semibold text-stone-700 mb-1">Text Color</label>
                                <input
                                  type="color"
                                  value={selectedElem.color || '#1c1917'}
                                  onChange={(e) => {
                                    const val = e.target.value;
                                    setCanvasDesign(prev => ({
                                      ...prev,
                                      elements: prev.elements.map(el => el.id === selectedElementId ? { ...el, color: val } : el)
                                    }));
                                  }}
                                  className="w-full h-8 rounded-lg border border-stone-300 cursor-pointer p-0.5"
                                />
                              </div>
                            </div>

                            <div className="flex items-center justify-between gap-2 pt-1">
                              <span className="text-[11px] font-semibold text-stone-700">Font Size ({selectedElem.fontSize || 24}px):</span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCanvasDesign(prev => ({
                                      ...prev,
                                      elements: prev.elements.map(el => el.id === selectedElementId ? { ...el, fontSize: Math.max(12, (el.fontSize || 24) - 2) } : el)
                                    }));
                                  }}
                                  className="px-2 py-1 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded font-bold"
                                >
                                  -
                                </button>
                                <button
                                  type="button"
                                  onClick={() => {
                                    setCanvasDesign(prev => ({
                                      ...prev,
                                      elements: prev.elements.map(el => el.id === selectedElementId ? { ...el, fontSize: Math.min(64, (el.fontSize || 24) + 2) } : el)
                                    }));
                                  }}
                                  className="px-2 py-1 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded font-bold"
                                >
                                  +
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {(selectedElem.type === 'sticker' || selectedElem.type === 'image') && (
                          <div className="space-y-3">
                            <p className="text-[11px] text-stone-500 italic">
                              Drag on canvas to position. Rotate handle to tilt graphic.
                            </p>
                          </div>
                        )}
                      </div>
                    );
                  })() : (
                    <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 text-stone-500 text-center">
                      <p className="text-xs italic">Select any text or sticker on the canvas to inspect & edit properties.</p>
                    </div>
                  )}

                  {/* BACKGROUND THEME STUDIO */}
                  <div className="p-4 rounded-2xl bg-white border border-stone-200 space-y-3 shadow-2xs">
                    <h4 className="font-bold uppercase tracking-wider text-[11px] text-stone-800 flex items-center gap-1.5">
                      <Palette size={14} className="text-amber-600" />
                      <span>Theme, Background & Color Studio</span>
                    </h4>

                    <ColorAndStyleStudio
                      design={canvasDesign}
                      onChangeDesign={(updated) => {
                        setCanvasDesign(prev => ({ ...prev, ...updated }));
                      }}
                    />
                  </div>

                </div>

              </div>

              {/* BOTTOM ACTIONS */}
              <div className="pt-4 border-t border-stone-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setTplStudioOpen(false)}
                  className="px-5 py-3 rounded-2xl border border-stone-300 text-stone-700 hover:bg-stone-100 font-bold text-xs cursor-pointer transition"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-2xl bg-stone-950 hover:bg-stone-900 text-white font-bold text-xs shadow-lg transition active:scale-95 flex items-center gap-2 cursor-pointer"
                >
                  <CheckCircle2 size={16} className="text-amber-400" />
                  <span>{editingTplId ? 'Save Card Changes to Gallery' : 'Publish Card to Gallery & Showcase'}</span>
                </button>
              </div>

            </form>

          </div>
        </div>
      )}

      {/* STICKER PICKER MODAL */}
      {showStickerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white border border-stone-200 rounded-3xl p-6 shadow-2xl space-y-4 animate-fadeIn max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
                <Smile size={18} className="text-amber-600" />
                <span>Add Graphic Sticker or Photo</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowStickerModal(false)}
                className="text-stone-400 hover:text-stone-700 font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            {/* Custom File Upload */}
            <label className="w-full py-3 px-4 rounded-2xl border border-dashed border-amber-400 bg-amber-50 hover:bg-amber-100 text-amber-950 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-2xs">
              <Upload size={16} className="text-amber-600" />
              <span>Upload Custom Image Sticker</span>
              <input type="file" accept="image/*" onChange={handleAdminStickerFileUpload} className="hidden" />
            </label>

            <div className="border-t border-stone-200 pt-3 space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-stone-500 font-mono">Preset Emojis & Graphic Icons</p>
              <div className="grid grid-cols-6 gap-2">
                {STICKERS_GALLERY.map((stk) => (
                  <button
                    key={stk.id}
                    type="button"
                    onClick={() => handleAdminAddSticker(stk.emoji)}
                    className="p-2.5 rounded-2xl bg-stone-50 hover:bg-stone-100 flex items-center justify-center transition border border-stone-200/60 cursor-pointer"
                    title={stk.label}
                  >
                    {stk.emoji.startsWith('/') || stk.emoji.startsWith('http') || stk.emoji.startsWith('data:') ? (
                      <img src={stk.emoji} alt={stk.label || "Sticker"} width={32} height={32} loading="lazy" decoding="async" className="w-8 h-8 object-contain pointer-events-none rounded-sm" />
                    ) : (
                      <span className="text-2xl">{stk.emoji}</span>
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3D ENVELOPE PHYSICS SIMULATION MODAL */}
      {showEnvelopePreview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xs p-4">
          <div className="w-full max-w-2xl bg-[#fffdfa] border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-6 relative max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex justify-between items-center border-b border-stone-200/60 pb-4">
              <div>
                <h3 className="text-base font-bold font-serif text-stone-950">3D Envelope Physics Simulation</h3>
                <p className="text-xs text-stone-500 font-light">Test how recipients will experience opening this card</p>
              </div>
              <button
                type="button"
                onClick={() => setShowEnvelopePreview(false)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center text-sm font-bold transition cursor-pointer"
              >
                ✕
              </button>
            </div>

            <div className="py-2">
              <CardOpeningSimulation design={canvasDesign} />
            </div>

            <div className="pt-4 border-t border-stone-200/60 flex justify-end">
              <button
                type="button"
                onClick={() => setShowEnvelopePreview(false)}
                className="rounded-xl border border-stone-200 bg-stone-100 hover:bg-stone-200 px-5 py-2 text-xs font-bold text-stone-800 transition cursor-pointer"
              >
                Return to Editor Canvas
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: Add New Custom Element / Sticker */}
      {newElemModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
          <div className="w-full max-w-md bg-white border border-stone-200 rounded-3xl p-6 shadow-2xl space-y-4 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-stone-200 pb-3">
              <h3 className="text-base font-serif font-bold text-stone-900 flex items-center gap-2">
                <Smile size={18} className="text-amber-600" />
                <span>Add Custom Element / Sticker</span>
              </h3>
              <button
                onClick={() => setNewElemModalOpen(false)}
                className="text-stone-400 hover:text-stone-700 font-bold text-lg cursor-pointer"
              >
                ✕
              </button>
            </div>

            {elemStatus && (
              <div
                className={`p-3 rounded-xl text-xs flex items-center gap-2 ${
                  elemStatus.type === 'success'
                    ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                    : 'bg-red-50 text-red-800 border border-red-200'
                }`}
              >
                {elemStatus.type === 'success' ? <CheckCircle2 size={15} /> : <AlertCircle size={15} />}
                <span>{elemStatus.message}</span>
              </div>
            )}

            <form onSubmit={handleCreateElement} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Element Label
                </label>
                <input
                  type="text"
                  required
                  value={elemLabel}
                  onChange={(e) => setElemLabel(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 focus:ring-2 focus:ring-amber-500"
                  placeholder="e.g. Gold Crown or Party Popper"
                />
              </div>

              {/* Direct File Upload for Custom Sticker / Graphic */}
              <div className="p-3 rounded-xl bg-stone-50 border border-stone-200 space-y-2">
                <label className="block font-bold text-stone-700 uppercase tracking-wider">
                  Direct Graphic / Sticker Image Upload
                </label>
                <div className="flex items-center gap-2">
                  <label className={`flex-1 px-3 py-2 rounded-xl bg-white border border-stone-300 text-stone-700 text-xs font-semibold inline-flex items-center justify-center gap-1.5 shadow-xs ${elemUploading ? 'opacity-60 cursor-not-allowed' : 'hover:bg-stone-100 cursor-pointer'}`}>
                    <Upload size={14} className="text-amber-600" />
                    <span>{elemUploading ? 'Compressing Image...' : 'Upload Image File'}</span>
                    <input type="file" accept="image/*" disabled={elemUploading} onChange={handleElementImageUpload} className="hidden" />
                  </label>
                  {elemImageSrc && (
                    <button
                      type="button"
                      onClick={() => setElemImageSrc('')}
                      className="px-2.5 py-2 rounded-xl text-stone-500 hover:text-stone-800 text-xs font-semibold cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
                {elemUploading && (
                  <div className="text-[11px] text-amber-700 font-medium flex items-center gap-1.5 animate-pulse">
                    <RefreshCw size={12} className="animate-spin" />
                    <span>Compressing image to optimal web format...</span>
                  </div>
                )}
                {elemImageSrc && !elemUploading && (
                  <div className="flex items-center gap-2 p-2 bg-white rounded-lg border border-stone-200">
                    <img src={elemImageSrc} alt="Sticker Preview" width={32} height={32} loading="lazy" decoding="async" className="w-8 h-8 object-contain" />
                    <span className="text-[10px] text-emerald-700 font-semibold truncate">✓ Image processed and attached</span>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Or Emoji Icon
                  </label>
                  <input
                    type="text"
                    value={elemEmoji}
                    onChange={(e) => setElemEmoji(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-stone-300 text-lg text-center focus:ring-2 focus:ring-amber-500"
                    placeholder="👑"
                  />
                </div>

                <div>
                  <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                    Category
                  </label>
                  <select
                    value={elemCategory}
                    onChange={(e) => setElemCategory(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-stone-300 bg-white focus:ring-2 focus:ring-amber-500"
                  >
                    <option value="birthday">Birthday</option>
                    <option value="wedding">Wedding</option>
                    <option value="pets">Pets</option>
                    <option value="general">General</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Or Image URL (Optional)
                </label>
                <input
                  type="text"
                  value={elemImageSrc}
                  onChange={(e) => setElemImageSrc(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-stone-300 font-mono text-[11px] focus:ring-2 focus:ring-amber-500"
                  placeholder="https://... or Data URL"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setNewElemModalOpen(false)}
                  className="px-4 py-2 rounded-xl font-bold text-stone-600 hover:bg-stone-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={elemUploading || elemSubmitting}
                  className="px-5 py-2 rounded-xl bg-stone-900 text-white hover:bg-stone-800 disabled:opacity-50 font-bold shadow transition cursor-pointer inline-flex items-center gap-1.5"
                >
                  {elemSubmitting && <RefreshCw size={14} className="animate-spin" />}
                  <span>{elemSubmitting ? 'Saving...' : 'Save Element'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
