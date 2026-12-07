import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import {
  Type,
  Image as ImageIcon,
  Download,
  ChevronLeft,
  Palette,
  Plus,
  Trash2,
  Send,
  Check,
  Music,
  Search,
  Camera,
  Upload,
  Undo2,
  Redo2,
  Bold,
  Italic,
  AlignLeft,
  AlignCenter,
  AlignRight,
  Minus,
  ExternalLink,
  X,
  Cake as CakeIcon,
  LayoutTemplate,
  Smile,
  ZoomIn,
  ZoomOut,
  Layers,
  BringToFront,
  SendToBack,
  Copy,
  Crop,
  SlidersHorizontal,
  Eye,
  Play,
  Square,
  Sparkles
} from 'lucide-react';
import { ColorAndStyleStudio } from '../components/ColorAndStyleStudio';
import { BirthdayCakePicker } from '../components/BirthdayCakePicker';
import { OccasionIcon } from '../components/OccasionIcon';
import { CardDesign, CardElement, CardOccasion, UserPhoto, FontPairingId } from '../types';
import {
  CURATED_THEMES,
  CURATED_THEMES_LIST,
  FONT_PAIRINGS_LIST,
  CuratedThemeId,
  applyCuratedThemeToDesign,
  applyFontPairingToDesign,
  ensureStudioFontsLoaded,
} from '../data/curatedThemes';
import {
  OCCASIONS_LIST,
  QUICK_BUILD_TEMPLATES,
  TEMPLATE_STOCK_BACKGROUNDS,
  FONTS_LIST,
  TEXT_GRADIENTS,
  STOCK_PHOTOS_GALLERY,
  STICKERS_GALLERY
} from '../constants';
import { MELODIES, globalSynth } from '../utils/audioSynth';
import CardWorkspace from '../components/CardWorkspace';
import CardOpeningSimulation from '../components/CardOpeningSimulation';
import { CameraSnapModal } from '../components/CameraSnapModal';
import { CropImageModal } from '../components/CropImageModal';
import { compressImageBase64, getImageDimensions, adaptElementsForRatio } from '../utils';
import { createShortCard } from '../lib/cardApi';
import { exportCardAsImage, CardExportResult } from '../utils/cardExporter';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import EmojiImage from '../components/EmojiImage';
import { ASSET_CATEGORIES } from '../data/bespokeStickers';
import { BlurUpImage } from '../components/BlurUpImage';
import { CardTemplatePreview } from '../components/CardTemplatePreview';

type StudioPanelTab = 'inspector' | 'text' | 'photos' | 'graphics' | 'style' | 'audio' | 'templates';

export default function Create() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();

  // Active Studio Settings Tab (Left on PC, Bottom on mobile)
  const [activePanelTab, setActivePanelTab] = useState<StudioPanelTab>('inspector');
  const panelBodyRef = useRef<HTMLDivElement>(null);
  const [showCoverCustomize, setShowCoverCustomize] = useState(false);

  // Preview Mode: 'flat' (Interactive Canvas Studio) or '3D' (Realistic Envelope Simulation)
  const [canvasOption, setCanvasOption] = useState<'flat' | '3D'>('flat');

  // Canvas Zoom Level (1 = 100%, 0.85 = 85%, 1.25 = 125%)
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  // Selected element on canvas
  const [selectedElementId, setSelectedElementId] = useState<string | null>(null);

  // Quick build filter (for Templates tab)
  const [templateOccasionFilter, setTemplateOccasionFilter] = useState<string>('all');

  // Stock Photos Search & Filter
  const [stockSearchQuery, setStockSearchQuery] = useState<string>('');
  const [stockCategoryFilter, setStockCategoryFilter] = useState<string>('all');

  // Photos tab sub-view: 'template_bgs' | 'stock' | 'upload' | 'cakes'
  const [photosSubView, setPhotosSubView] = useState<'template_bgs' | 'stock' | 'upload' | 'cakes'>('template_bgs');
  const [templateBgSearch, setTemplateBgSearch] = useState<string>('');
  const [templateBgOccasion, setTemplateBgOccasion] = useState<string>('all');

  // Stickers search & filter
  const [stickerCategoryFilter, setStickerCategoryFilter] = useState<string>('all');
  const [stickerSearchQuery, setStickerSearchQuery] = useState<string>('');

  // Camera & Crop Modal State
  const [isCameraModalOpen, setIsCameraModalOpen] = useState<boolean>(false);
  const [croppingImageEl, setCroppingImageEl] = useState<CardElement | null>(null);

  // Audio previewing state in soundtrack tab
  const [previewingTrackId, setPreviewingTrackId] = useState<string | null>(null);

  // User uploaded photos gallery state
  const [userUploadedPhotos, setUserUploadedPhotos] = useState<UserPhoto[]>(() => {
    try {
      const saved = localStorage.getItem('preciouswishes_user_photos');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('preciouswishes_user_photos', JSON.stringify(userUploadedPhotos));
    } catch {
      // Ignore storage errors
    }
  }, [userUploadedPhotos]);

  useEffect(() => {
    ensureStudioFontsLoaded();
  }, []);

  // Sharing, Alert & Download States
  const [shareConfig, setShareConfig] = useState<{ url: string; ogImageUrl?: string; slug?: string; copied: boolean } | null>(null);
  const [isGeneratingShare, setIsGeneratingShare] = useState<boolean>(false);
  const [customAlert, setCustomAlert] = useState<{ title?: string; message: string } | null>(null);
  const [downloadModalUrl, setDownloadModalUrl] = useState<string | null>(null);
  const [downloadMeta, setDownloadMeta] = useState<CardExportResult | null>(null);
  const [downloadExportMode, setDownloadExportMode] = useState<'flat' | 'fold' | 'cover'>('fold');
  const [isExportingImage, setIsExportingImage] = useState<boolean>(false);

  // Active Design State (Canonical 5:7 Portrait Canvas)
  const [design, setDesignState] = useState<CardDesign>({
    occasion: 'birthday',
    themeId: 'vintage-letterpress',
    fontPairing: 'editorial-serif',
    layoutVariant: 'editorial-frame',
    particleEffect: 'petals',
    backgroundColor: '#FAF4E8',
    coverColor: '#F1E5D1',
    coverGradient: CURATED_THEMES['vintage-letterpress'].coverGradient,
    aspectRatio: 'portrait',
    musicTrack: 'birthday',
    elements: [
      {
        id: 'init_title',
        type: 'text',
        x: 50,
        y: 16,
        width: 400,
        rotation: 0,
        zIndex: 1,
        text: 'HAPPY BIRTHDAY',
        fontFamily: 'font-serif',
        fontSize: 36,
        color: '#251812',
        align: 'center',
        bold: true
      },
      {
        id: 'init_cake',
        type: 'image',
        x: 50,
        y: 47,
        width: 340,
        height: 240,
        rotation: 0,
        zIndex: 2,
        src: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1000&q=80',
        name: 'Chocolate Ganache & Berry Cake',
        borderRadius: 12
      },
      {
        id: 'init_msg',
        type: 'text',
        x: 50,
        y: 80,
        width: 390,
        rotation: 0,
        zIndex: 3,
        text: 'Wishing you a joyful day filled with laughter, warm smiles, and endless happiness!',
        fontFamily: 'font-sans',
        fontSize: 17,
        color: '#5C463B',
        align: 'center'
      }
    ]
  });

  // Support pre-populating design from Wishes Library query params
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const customMsg = params.get('msg');
    const customTitle = params.get('title');
    const customOcc = params.get('occ');

    if (customMsg || customTitle || customOcc) {
      setDesignState((prev) => {
        const nextElements = [...(prev.elements || [])];
        const msgIdx = nextElements.findIndex((el) => el.id === 'init_msg' || el.text?.toLowerCase().includes('wishing'));
        const titleIdx = nextElements.findIndex((el) => el.id === 'init_title' || el.bold);

        if (customMsg && msgIdx !== -1) {
          nextElements[msgIdx] = { ...nextElements[msgIdx], text: customMsg };
        }
        if (customTitle && titleIdx !== -1) {
          nextElements[titleIdx] = { ...nextElements[titleIdx], text: customTitle.toUpperCase() };
        }

        return {
          ...prev,
          occasion: (customOcc as any) || prev.occasion,
          elements: nextElements
        };
      });
    }
  }, []);

  // History State for Undo / Redo
  const [historyPast, setHistoryPast] = useState<CardDesign[]>([]);
  const [historyFuture, setHistoryFuture] = useState<CardDesign[]>([]);

  // Update Design wrapper with automatic snapshot stack recording
  const setDesign = (
    nextDesign: CardDesign | ((prev: CardDesign) => CardDesign),
    saveHistory: boolean = true
  ) => {
    setDesignState((current) => {
      const resolved = typeof nextDesign === 'function' ? nextDesign(current) : nextDesign;
      if (JSON.stringify(current) === JSON.stringify(resolved)) {
        return current;
      }
      if (saveHistory) {
        setHistoryPast((past) => [...past.slice(-29), current]);
        setHistoryFuture([]);
      }
      return resolved;
    });
  };

  const handleUndo = () => {
    if (historyPast.length === 0) return;
    const previous = historyPast[historyPast.length - 1];
    const newPast = historyPast.slice(0, historyPast.length - 1);
    setHistoryPast(newPast);
    setHistoryFuture((future) => [design, ...future]);
    setDesignState(previous);
  };

  const handleRedo = () => {
    if (historyFuture.length === 0) return;
    const next = historyFuture[0];
    const newFuture = historyFuture.slice(1);
    setHistoryFuture(newFuture);
    setHistoryPast((past) => [...past, design]);
    setDesignState(next);
  };

  // Keyboard Shortcuts for Undo (Cmd/Ctrl + Z) and Redo (Cmd/Ctrl + Shift + Z or Cmd/Ctrl + Y)
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (activeTag === 'input' || activeTag === 'textarea' || activeTag === 'select') {
        return;
      }
      const isCmdOrCtrl = e.metaKey || e.ctrlKey;
      if (isCmdOrCtrl && e.key.toLowerCase() === 'z') {
        if (e.shiftKey) {
          e.preventDefault();
          handleRedo();
        } else {
          e.preventDefault();
          handleUndo();
        }
      } else if (isCmdOrCtrl && e.key.toLowerCase() === 'y') {
        e.preventDefault();
        handleRedo();
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [historyPast, historyFuture, design]);

  // SEO Setup: Card Studio Editor (Parameterized customization states should not be indexed)
  const isParameterized = searchParams.has('template') || searchParams.has('occasion') || searchParams.has('cat');
  useDocumentMetadata({
    title: "Card Design Studio - Professional E-Card Editor",
    description: "Design customized digital greeting cards with interactive preview, typography, custom colors, photo assets, and high-resolution export.",
    keywords: "card editor, greeting card studio, custom ecard designer, birthday card maker",
    canonicalUrl: "https://preciouswishes.com/create",
    noindex: isParameterized,
    structuredData: isParameterized
      ? undefined
      : [
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
            { "@type": "ListItem", "position": 2, "name": "Card Studio", "item": "https://preciouswishes.com/create" }
          ]
        },
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          "name": "Card Studio Builder - Free Online E-Cards",
          "description": "Create, customize, and deliver bespoke digital greeting cards with music and 3D animations.",
          "image": "https://preciouswishes.com/preview-banner.png",
          "applicationCategory": "DesignApplication",
          "operatingSystem": "Web Browser",
          "isAccessibleForFree": true,
          "provider": { "@type": "Organization", "name": "PreciousWishes", "url": "https://preciouswishes.com" },
          "offers": {
            "@type": "Offer",
            "price": "0",
            "priceCurrency": "USD",
            "availability": "https://schema.org/InStock"
          }
        },
        {
          "@context": "https://schema.org",
          "@type": "HowTo",
          "name": "How to Create and Share a Personalized 3D Greeting Card",
          "description": "Design a portrait greeting card with custom typography, photos, and soothing melodies, then share via a short link on WhatsApp or email.",
          "totalTime": "PT1M",
          "step": [
            { "@type": "HowToStep", "position": 1, "name": "Pick an Editorial Template", "text": "Choose a portrait greeting card template or start from a blank 5:7 studio canvas." },
            { "@type": "HowToStep", "position": 2, "name": "Personalize Text, Photos & Music", "text": "Customize messages, fonts, uploaded images, stickers, and soundtrack." },
            { "@type": "HowToStep", "position": 3, "name": "Share Short 3D Card Link", "text": "Generate your short PreciousWishes link to send via WhatsApp or email." }
          ]
        }
      ]
  });

  // Handle URL params and Gallery custom card handoff
  useEffect(() => {
    try {
      const galleryDesignStr = sessionStorage.getItem('preciouswishes_custom_design');
      if (galleryDesignStr) {
        sessionStorage.removeItem('preciouswishes_custom_design');
        const customDesign = JSON.parse(galleryDesignStr);
        if (customDesign && typeof customDesign === 'object') {
          if (customDesign.aspectRatio && customDesign.aspectRatio !== 'portrait' && Array.isArray(customDesign.elements)) {
            customDesign.elements = adaptElementsForRatio(customDesign.elements, customDesign.aspectRatio, 'portrait');
          }
          customDesign.aspectRatio = 'portrait';
          setDesignState(customDesign);
          window.scrollTo({ top: 0, behavior: 'instant' });
          return;
        }
      }
    } catch (e) {
      console.warn('Could not parse gallery custom design from sessionStorage:', e);
    }

    const templateId = searchParams.get('template');
    const occasionParam = searchParams.get('occasion');

    if (templateId) {
      const match = QUICK_BUILD_TEMPLATES.find(t => t.id === templateId);
      if (match) {
        const loadedDesign = JSON.parse(JSON.stringify(match.design));
        loadedDesign.aspectRatio = 'portrait';
        setDesignState(loadedDesign);
        window.scrollTo({ top: 0, behavior: 'instant' });
        return;
      }
    }

    if (occasionParam) {
      const templatesForOccasion = QUICK_BUILD_TEMPLATES.filter(t => t.occasion === occasionParam);
      if (templatesForOccasion.length > 0) {
        const loadedDesign = JSON.parse(JSON.stringify(templatesForOccasion[0].design));
        loadedDesign.aspectRatio = 'portrait';
        setDesignState(loadedDesign);
      } else {
        setDesignState(prev => ({ ...prev, occasion: occasionParam as CardOccasion, aspectRatio: 'portrait' }));
      }
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [searchParams]);

  // Filter templates
  const filteredTemplates = QUICK_BUILD_TEMPLATES.filter((tpl) => {
    return templateOccasionFilter === 'all' || tpl.occasion === templateOccasionFilter;
  });

  const handleAddNewText = (type: 'heading' | 'subheading' | 'body' = 'body') => {
    const textId = 'txt_' + Math.random().toString(36).substring(2, 9);
    let sampleText = 'Write personal wish message...';
    let fontSize = 18;
    let bold = false;

    if (type === 'heading') {
      sampleText = 'HAPPY BIRTHDAY!';
      fontSize = 32;
      bold = true;
    } else if (type === 'subheading') {
      sampleText = 'To the sweetest person';
      fontSize = 22;
      bold = true;
    }

    const newText: CardElement = {
      id: textId,
      type: 'text',
      x: 50,
      y: 50,
      width: type === 'heading' ? 360 : 280,
      rotation: 0,
      zIndex: design.elements.length + 1,
      text: sampleText,
      fontFamily: type === 'heading' ? 'font-serif' : 'font-sans',
      fontSize,
      bold,
      color: '#1c1917',
      align: 'center'
    };
    setDesign({ ...design, elements: [...design.elements, newText] });
    setSelectedElementId(textId);
    setActivePanelTab('inspector');
  };

  const handleAddSticker = (emoji: string) => {
    const isGraphic = emoji.includes('/assets/graphics/') || emoji.includes('/glowing/');
    const defaultSz = isGraphic ? 56 : 50;
    const stkId = 'stk_' + Math.random().toString(36).substring(2, 9);
    const newSticker: CardElement = {
      id: stkId,
      type: 'sticker',
      x: 50 + (Math.random() * 12 - 6),
      y: 50 + (Math.random() * 12 - 6),
      width: defaultSz,
      height: defaultSz,
      rotation: isGraphic ? 0 : Math.random() * 16 - 8,
      zIndex: design.elements.length + 1,
      src: emoji,
      fontSize: defaultSz
    };
    setDesign({ ...design, elements: [...design.elements, newSticker] });
    setSelectedElementId(stkId);
  };

  const handlePictureUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const rawDataUrl = event.target?.result as string;
      if (!rawDataUrl) return;

      const compressed = await compressImageBase64(rawDataUrl, 500, 0.75);
      const { aspectRatio } = await getImageDimensions(compressed);

      const photoId = 'uphoto_' + Date.now() + '_' + Math.random().toString(36).substring(2, 6);
      const newPhoto: UserPhoto = {
        id: photoId,
        title: file.name || 'Uploaded Photo',
        url: compressed,
        aspectRatio,
        uploadedAt: Date.now()
      };
      setUserUploadedPhotos((prev) => [newPhoto, ...prev.filter((p) => p.url !== compressed)]);

      let elWidth = 160;
      let elHeight = 120;
      if (aspectRatio >= 1) {
        elWidth = 160;
        elHeight = Math.round(160 / aspectRatio);
      } else {
        elHeight = 160;
        elWidth = Math.round(160 * aspectRatio);
      }

      const imgId = 'img_' + Math.random().toString(36).substring(2, 9);
      const newImg: CardElement = {
        id: imgId,
        type: 'image',
        x: 50,
        y: 50,
        rotation: 0,
        zIndex: design.elements.length + 1,
        src: compressed,
        width: elWidth,
        height: elHeight,
        borderRadius: 8
      };
      setDesign({ ...design, elements: [...design.elements, newImg] });
      setSelectedElementId(imgId);
      setActivePanelTab('inspector');
      e.target.value = '';
    };
    reader.readAsDataURL(file);
  };

  const handleCameraCapture = async (dataUrl: string) => {
    const compressed = await compressImageBase64(dataUrl, 500, 0.75);
    const { aspectRatio } = await getImageDimensions(compressed);

    const photoId = 'uphoto_cam_' + Date.now();
    const newPhoto: UserPhoto = {
      id: photoId,
      title: 'Camera Snapshot',
      url: compressed,
      aspectRatio,
      uploadedAt: Date.now()
    };
    setUserUploadedPhotos((prev) => [newPhoto, ...prev.filter((p) => p.url !== compressed)]);

    let elWidth = 160;
    let elHeight = 120;
    if (aspectRatio >= 1) {
      elWidth = 160;
      elHeight = Math.round(160 / aspectRatio);
    } else {
      elHeight = 160;
      elWidth = Math.round(160 * aspectRatio);
    }

    const imgId = 'img_cam_' + Math.random().toString(36).substring(2, 8);
    const newImg: CardElement = {
      id: imgId,
      type: 'image',
      x: 50,
      y: 50,
      rotation: 0,
      zIndex: design.elements.length + 1,
      src: compressed,
      width: elWidth,
      height: elHeight,
      borderRadius: 12
    };
    setDesign({ ...design, elements: [...design.elements, newImg] });
    setSelectedElementId(imgId);
    setActivePanelTab('inspector');
  };

  const handleApplyCrop = (croppedDataUrl: string, width?: number, height?: number) => {
    if (!croppingImageEl) return;
    const updated = design.elements.map((item) => {
      if (item.id === croppingImageEl.id) {
        return {
          ...item,
          src: croppedDataUrl,
          width: width || item.width,
          height: height || item.height
        };
      }
      return item;
    });
    setDesign({ ...design, elements: updated }, true);
    setCroppingImageEl(null);
  };

  const generateShareableLink = async () => {
    setIsGeneratingShare(true);
    try {
      const cleanDesign: CardDesign = JSON.parse(JSON.stringify(design));
      cleanDesign.aspectRatio = 'portrait';

      if (cleanDesign.backgroundImage && cleanDesign.backgroundImage.startsWith('data:image')) {
        cleanDesign.backgroundImage = await compressImageBase64(cleanDesign.backgroundImage, 500, 0.75);
      }
      if (cleanDesign.coverImage && cleanDesign.coverImage.startsWith('data:image')) {
        cleanDesign.coverImage = await compressImageBase64(cleanDesign.coverImage, 500, 0.75);
      }
      if (cleanDesign.coverStampImage && cleanDesign.coverStampImage.startsWith('data:image')) {
        cleanDesign.coverStampImage = await compressImageBase64(cleanDesign.coverStampImage, 180, 0.85);
      }
      if (Array.isArray(cleanDesign.elements)) {
        for (let i = 0; i < cleanDesign.elements.length; i++) {
          const el = cleanDesign.elements[i];
          if (el.type === 'image' && el.src && el.src.startsWith('data:image')) {
            el.src = await compressImageBase64(el.src, 500, 0.75);
          }
        }
      }

      // Keep total JSON comfortably under Vercel's 4.5MB request limit when multiple custom photos exist
      if (JSON.stringify(cleanDesign).length > 2_400_000) {
        if (cleanDesign.backgroundImage?.startsWith('data:image')) {
          cleanDesign.backgroundImage = await compressImageBase64(cleanDesign.backgroundImage, 360, 0.62);
        }
        if (cleanDesign.coverImage?.startsWith('data:image')) {
          cleanDesign.coverImage = await compressImageBase64(cleanDesign.coverImage, 360, 0.62);
        }
        if (Array.isArray(cleanDesign.elements)) {
          for (let i = 0; i < cleanDesign.elements.length; i++) {
            const el = cleanDesign.elements[i];
            if (el.type === 'image' && el.src?.startsWith('data:image')) {
              el.src = await compressImageBase64(el.src, 360, 0.62);
            }
          }
        }
      }

      const result = await createShortCard({
        cardType: 'studio',
        recipientName: cleanDesign.recipientName,
        senderName: cleanDesign.senderName,
        title: cleanDesign.coverTitle,
        occasion: cleanDesign.occasion,
        themeId: cleanDesign.themeId || cleanDesign.layoutVariant,
        fontPairing: cleanDesign.fontPairing,
        mediaUrls: cleanDesign.mediaUrls,
        design: cleanDesign,
      });

      if (!result.savedRemotely) {
        setCustomAlert({
          title: 'Could Not Save Share Link',
          message: 'We could not reach the card storage server to create your short link. Please check your internet connection and tap Share Link again.',
        });
        return;
      }

      try {
        await navigator.clipboard.writeText(result.url);
        setShareConfig({ url: result.url, ogImageUrl: result.ogImageUrl, slug: result.slug, copied: true });
      } catch {
        setShareConfig({ url: result.url, ogImageUrl: result.ogImageUrl, slug: result.slug, copied: false });
      }
    } finally {
      setIsGeneratingShare(false);
    }
  };

  const executeDownloadImage = async (modeOverride?: 'flat' | 'fold' | 'cover') => {
    setSelectedElementId(null);
    setIsExportingImage(true);

    try {
      const mode = modeOverride !== undefined ? modeOverride : (canvasOption === '3D' ? 'fold' : 'flat');
      setDownloadExportMode(mode);
      const result = await exportCardAsImage(design, { mode, scale: 2.0 });

      setDownloadModalUrl(result.dataUrl);
      setDownloadMeta(result);

      try {
        const a = document.createElement('a');
        a.download = result.filename;
        a.href = result.dataUrl;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
      } catch (clickErr) {
        console.warn('Direct download link click intercepted by sandbox, modal preview activated:', clickErr);
      }
    } catch (err) {
      console.error('Failed to render card canvas image:', err);
      setCustomAlert({ title: 'Download Notice', message: 'You can right-click or long-press the card preview to save it directly!' });
    } finally {
      setIsExportingImage(false);
    }
  };

  // Selected element lookup
  const selectedElement = design.elements.find(el => el.id === selectedElementId);

  // Occasion info
  const currentOccasionObj = OCCASIONS_LIST.find(o => o.id === design.occasion) || OCCASIONS_LIST[0];

  return (
    <div className="h-[100dvh] w-full max-w-full flex flex-col font-sans select-none overflow-hidden bg-stone-100 text-stone-900">

      {/* 1. TOP HEADER WITH REAL-TIME ACTIONS */}
      <header className="bg-white border-b border-stone-200/90 px-2 sm:px-4 md:px-6 py-2 sm:py-2.5 flex items-center justify-between gap-1 sm:gap-3 shrink-0 z-30 shadow-xs w-full max-w-full">

        {/* Left: Back & Card Occasion & Ratio */}
        <div className="flex items-center gap-1 sm:gap-2.5 shrink-0 min-w-0">
          <button
            type="button"
            onClick={() => navigate('/')}
            className="flex items-center gap-1 text-xs font-semibold text-stone-600 hover:text-stone-900 py-1.5 px-1.5 sm:px-2 rounded-lg hover:bg-stone-100 transition cursor-pointer shrink-0"
            title="Return to Home"
          >
            <ChevronLeft size={16} />
            <span className="hidden sm:inline">Home</span>
          </button>

          <div className="h-4 w-px bg-stone-200 hidden sm:block shrink-0" />

          {/* Occasion Title */}
          <div className="flex items-center gap-1.5 shrink-0" title={`Card Occasion: ${currentOccasionObj.label}`}>
            <h1 className="text-xs sm:text-sm font-bold text-stone-900 flex items-center gap-1.5 font-serif m-0">
              <OccasionIcon id={design.occasion || 'birthday'} size={16} strokeWidth={1.6} className="text-stone-700 shrink-0 pointer-events-none select-none" />
              <span>{currentOccasionObj.label} Card</span>
            </h1>
          </div>
        </div>

        {/* Center: View Switcher (Edit Card vs Preview 3D) */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <div className="flex items-center bg-stone-100 p-0.5 rounded-xl border border-stone-200 shrink-0">
            <button
              type="button"
              onClick={() => setCanvasOption('flat')}
              className={`px-2 sm:px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${canvasOption === 'flat'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
                }`}
              title="Edit card layout and text"
            >
              <Layers size={13} />
              <span className="hidden sm:inline">Edit Card</span>
              <span className="sm:hidden text-[10px] xs:text-[11px]">Edit</span>
            </button>
            <button
              type="button"
              onClick={() => setCanvasOption('3D')}
              className={`px-2 sm:px-3 py-1 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer ${canvasOption === '3D'
                ? 'bg-stone-900 text-white shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
                }`}
              title="Preview 3D folding envelope opening"
            >
              <Eye size={13} />
              <span className="hidden sm:inline">Preview 3D</span>
              <span className="sm:hidden text-[10px] xs:text-[11px]">3D</span>
            </button>
          </div>
        </div>

        {/* Right: History (Undo/Redo) & Canvas Zoom controls */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0 ml-auto z-10">
          {/* Undo / Redo */}
          <div className="flex items-center gap-0.5 bg-stone-100 p-0.5 rounded-xl border border-stone-200 shrink-0">
            <button
              type="button"
              onClick={handleUndo}
              disabled={historyPast.length === 0}
              className={`p-1 sm:p-1.5 rounded-lg text-xs font-bold transition ${historyPast.length > 0
                ? 'text-stone-800 hover:bg-white hover:shadow-3xs cursor-pointer'
                : 'text-stone-300 cursor-not-allowed'
                }`}
              title="Undo last edit (Cmd/Ctrl + Z)"
            >
              <Undo2 size={13} />
            </button>
            <button
              type="button"
              onClick={handleRedo}
              disabled={historyFuture.length === 0}
              className={`p-1 sm:p-1.5 rounded-lg text-xs font-bold transition ${historyFuture.length > 0
                ? 'text-stone-800 hover:bg-white hover:shadow-3xs cursor-pointer'
                : 'text-stone-300 cursor-not-allowed'
                }`}
              title="Redo edit (Cmd/Ctrl + Y)"
            >
              <Redo2 size={13} />
            </button>
          </div>

          {/* Zoom controls (hidden on mobile, visible on desktop/tablet) */}
          <div className="hidden md:flex items-center gap-1 bg-stone-100 p-0.5 rounded-xl border border-stone-200 shrink-0">
            <button
              type="button"
              onClick={() => setZoomLevel(prev => Math.max(0.4, Number((prev - 0.25).toFixed(2))))}
              className="p-1 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-white transition cursor-pointer"
              title="Zoom out canvas (-)"
            >
              <ZoomOut size={13} />
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(1)}
              className="px-2 py-0.5 text-[11px] font-mono font-bold text-stone-700 hover:bg-white rounded transition"
              title="Reset Zoom (Fit to Screen)"
            >
              {Math.round(zoomLevel * 100)}%
            </button>
            <button
              type="button"
              onClick={() => setZoomLevel(prev => {
                const step = prev >= 3.0 ? 1.0 : 0.25;
                return Math.min(10.0, Number((prev + step).toFixed(2)));
              })}
              className="p-1 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-white transition cursor-pointer"
              title="Zoom in canvas (+)"
            >
              <ZoomIn size={13} />
            </button>
          </div>

          <button
            type="button"
            onClick={generateShareableLink}
            disabled={isGeneratingShare}
            className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs shadow-xs transition cursor-pointer flex items-center gap-1.5 shrink-0 disabled:opacity-60"
            title="Create a short shareable link for this card"
          >
            <Send size={12} className="shrink-0" />
            <span className="hidden sm:inline">{isGeneratingShare ? 'Creating...' : 'Share Card'}</span>
            <span className="sm:hidden">{isGeneratingShare ? '...' : 'Share'}</span>
          </button>
        </div>

      </header>

      {/* 2. SPLIT WORKSPACE: PREVIEW CANVAS ON LEFT, RELEVANT SETTINGS ON RIGHT */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden relative">

        {/* ======================================================== */}
        {/* INTERACTIVE PREVIEW & EDITING CANVAS STAGE (Top on mobile, Right on PC) */}
        {/* ======================================================== */}
        <section
          aria-label="Live interactive card canvas preview"
          className="order-1 lg:order-2 flex-1 lg:h-full h-[47vh] sm:h-[49vh] min-h-[260px] max-h-[52vh] lg:max-h-none w-full min-w-0 bg-[#f3f1ec] relative flex flex-col overflow-hidden border-b lg:border-b-0 border-stone-200"
        >
          {/* CANVA-LIKE CONTEXTUAL EDITING RIBBON DOCKED ABOVE CANVAS */}
          <div className="px-2.5 sm:px-4 py-1.5 sm:py-2 bg-white/95 backdrop-blur-md border-b border-stone-200/90 flex items-center justify-between gap-1.5 sm:gap-2 overflow-x-auto scrollbar-none z-20 shrink-0 min-h-[40px] sm:min-h-[44px]">
            {selectedElement ? (
              /* DOCKED CANVA-STYLE ELEMENT CONTROLS */
              <div className="flex items-center gap-2 flex-nowrap w-full">
                {/* Element Badge */}
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-1 rounded-md bg-stone-900 text-amber-400 font-mono shrink-0 flex items-center gap-1">
                  {selectedElement.type === 'text' && <Type size={11} />}
                  {selectedElement.type === 'image' && <ImageIcon size={11} />}
                  {selectedElement.type === 'sticker' && <Smile size={11} />}
                  <span>{selectedElement.type}</span>
                </span>

                <div className="h-4 w-px bg-stone-200 shrink-0" />

                {/* TEXT SPECIFIC CANVA CONTROLS */}
                {selectedElement.type === 'text' && (
                  <div className="flex items-center gap-1.5 flex-nowrap shrink-0">
                    {/* Font Dropdown */}
                    <select
                      value={selectedElement.fontFamily || 'font-sans'}
                      onChange={(e) => {
                        const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, fontFamily: e.target.value } : item);
                        setDesign({ ...design, elements: updated });
                      }}
                      className="rounded-lg border border-stone-200 bg-stone-50 px-2 py-1 text-xs font-semibold text-stone-800 cursor-pointer max-w-[130px] truncate"
                      title="Font Family"
                    >
                      {FONTS_LIST.map(f => (
                        <option key={f.id} value={f.id}>{f.label.split('(')[0].trim()}</option>
                      ))}
                    </select>

                    {/* Font Size Minus / Plus */}
                    <div className="flex items-center bg-stone-100 rounded-lg border border-stone-200 p-0.5">
                      <button
                        type="button"
                        onClick={() => {
                          const cur = selectedElement.fontSize || 16;
                          const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, fontSize: Math.max(10, cur - 2) } : item);
                          setDesign({ ...design, elements: updated });
                        }}
                        className="p-1 hover:bg-white rounded text-stone-700 transition"
                        title="Decrease text size"
                      >
                        <Minus size={11} />
                      </button>
                      <span className="px-1.5 text-xs font-mono font-bold text-stone-800 min-w-[24px] text-center">
                        {selectedElement.fontSize || 16}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          const cur = selectedElement.fontSize || 16;
                          const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, fontSize: Math.min(80, cur + 2) } : item);
                          setDesign({ ...design, elements: updated });
                        }}
                        className="p-1 hover:bg-white rounded text-stone-700 transition"
                        title="Increase text size"
                      >
                        <Plus size={11} />
                      </button>
                    </div>

                    {/* Text Color Swatch */}
                    <div className="flex items-center bg-stone-100 px-1.5 py-0.5 rounded-lg border border-stone-200" title="Text Color">
                      <input
                        type="color"
                        value={selectedElement.color || '#1c1917'}
                        onChange={(e) => {
                          const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, color: e.target.value, textGradient: undefined } : item);
                          setDesign({ ...design, elements: updated });
                        }}
                        className="h-6 w-6 rounded border-0 bg-transparent cursor-pointer p-0"
                      />
                    </div>

                    {/* Bold & Italic */}
                    <button
                      type="button"
                      onClick={() => {
                        const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, bold: !item.bold } : item);
                        setDesign({ ...design, elements: updated });
                      }}
                      className={`p-1.5 rounded-lg text-xs font-bold transition ${selectedElement.bold ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                        }`}
                      title="Toggle Bold"
                    >
                      <Bold size={13} />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, italic: !item.italic } : item);
                        setDesign({ ...design, elements: updated });
                      }}
                      className={`p-1.5 rounded-lg text-xs font-bold transition ${selectedElement.italic ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                        }`}
                      title="Toggle Italic"
                    >
                      <Italic size={13} />
                    </button>

                    {/* Alignment */}
                    <div className="flex items-center bg-stone-100 p-0.5 rounded-lg border border-stone-200">
                      {(['left', 'center', 'right'] as const).map(align => (
                        <button
                          key={align}
                          type="button"
                          onClick={() => {
                            const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, align } : item);
                            setDesign({ ...design, elements: updated });
                          }}
                          className={`p-1 rounded text-xs transition ${(selectedElement.align || 'center') === align ? 'bg-white shadow-3xs text-stone-900 font-bold' : 'text-stone-500 hover:text-stone-800'
                            }`}
                          title={`Align ${align}`}
                        >
                          {align === 'left' && <AlignLeft size={13} />}
                          {align === 'center' && <AlignCenter size={13} />}
                          {align === 'right' && <AlignRight size={13} />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* IMAGE SPECIFIC CANVA CONTROLS */}
                {selectedElement.type === 'image' && (
                  <div className="flex items-center gap-1.5 flex-nowrap shrink-0">
                    <button
                      type="button"
                      onClick={() => setCroppingImageEl(selectedElement)}
                      className="px-2.5 py-1 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition shadow-3xs"
                    >
                      <Crop size={12} />
                      <span>Crop Photo</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActivePanelTab('photos');
                        setPhotosSubView('cakes');
                      }}
                      className="px-2.5 py-1 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition shadow-3xs"
                    >
                      <CakeIcon size={12} />
                      <span>Cakes</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActivePanelTab('photos');
                        setPhotosSubView('upload');
                      }}
                      className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer transition border border-stone-200"
                    >
                      <Upload size={12} />
                      <span>Replace</span>
                    </button>
                  </div>
                )}

                {/* STICKER SPECIFIC CONTROLS */}
                {selectedElement.type === 'sticker' && (
                  <div className="flex items-center gap-1 bg-stone-100 rounded-lg border border-stone-200 p-0.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        const cur = selectedElement.fontSize || 40;
                        const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, fontSize: Math.max(20, cur - 6) } : item);
                        setDesign({ ...design, elements: updated });
                      }}
                      className="p-1 hover:bg-white rounded text-stone-700 transition"
                      title="Decrease sticker size"
                    >
                      <Minus size={11} />
                    </button>
                    <span className="px-1 text-xs font-mono font-bold text-stone-700">Size</span>
                    <button
                      type="button"
                      onClick={() => {
                        const cur = selectedElement.fontSize || 40;
                        const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, fontSize: Math.min(120, cur + 6) } : item);
                        setDesign({ ...design, elements: updated });
                      }}
                      className="p-1 hover:bg-white rounded text-stone-700 transition"
                      title="Increase sticker size"
                    >
                      <Plus size={11} />
                    </button>
                  </div>
                )}

                <div className="h-4 w-px bg-stone-200 shrink-0" />

                {/* COMMON ACTIONS: FORWARD, BACK, DUPLICATE, DELETE */}
                <div className="flex items-center gap-1 flex-nowrap ml-2 sm:ml-auto shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      const maxZ = Math.max(...design.elements.map(e => e.zIndex || 0), 1);
                      const updated = design.elements.map(e => e.id === selectedElement.id ? { ...e, zIndex: maxZ + 1 } : e);
                      setDesign({ ...design, elements: updated });
                    }}
                    className="p-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition cursor-pointer"
                    title="Bring Forward / To Front"
                  >
                    <BringToFront size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const minZ = Math.min(...design.elements.map(e => e.zIndex || 0), 1);
                      const updated = design.elements.map(e => e.id === selectedElement.id ? { ...e, zIndex: Math.max(1, minZ - 1) } : e);
                      setDesign({ ...design, elements: updated });
                    }}
                    className="p-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition cursor-pointer"
                    title="Send Backward / To Back"
                  >
                    <SendToBack size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const dupId = 'el_' + Date.now();
                      const dupEl = {
                        ...selectedElement,
                        id: dupId,
                        x: Math.min(90, (selectedElement.x || 50) + 4),
                        y: Math.min(90, (selectedElement.y || 50) + 4),
                        zIndex: design.elements.length + 1
                      };
                      setDesign({ ...design, elements: [...design.elements, dupEl] });
                      setSelectedElementId(dupId);
                    }}
                    className="p-1.5 rounded-lg text-stone-600 hover:text-stone-900 hover:bg-stone-100 transition cursor-pointer"
                    title="Duplicate Element"
                  >
                    <Copy size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const updated = design.elements.filter(e => e.id !== selectedElement.id);
                      setDesign({ ...design, elements: updated });
                      setSelectedElementId(null);
                    }}
                    className="p-1.5 rounded-lg text-rose-600 hover:text-rose-700 hover:bg-rose-50 transition cursor-pointer"
                    title="Delete Element"
                  >
                    <Trash2 size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedElementId(null)}
                    className="ml-1 text-[11px] font-bold text-stone-500 hover:text-stone-900 px-2 py-1 rounded hover:bg-stone-100 cursor-pointer"
                    title="Deselect element"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              /* DOCKED CANVA-STYLE CARD CANVAS CONTROLS (When nothing selected) */
              <div className="flex items-center justify-between gap-3 w-full">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[11px] font-mono text-stone-700 uppercase font-bold flex items-center gap-1.5 shrink-0">
                    <SlidersHorizontal size={13} className="text-amber-600" />
                    <span>Interactive Card</span>
                  </span>
                  <span className="text-stone-300 shrink-0">&bull;</span>
                  <span className="text-[11px] text-stone-600 truncate">
                    Click any text or photo on the card to move, resize, or type directly
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  {/* Camera Snap Shortcut */}
                  <button
                    type="button"
                    onClick={() => setIsCameraModalOpen(true)}
                    className="px-2.5 py-1 bg-stone-100 hover:bg-stone-200 text-stone-800 rounded-lg text-[11px] font-bold flex items-center gap-1 border border-stone-200 transition cursor-pointer"
                    title="Snap camera photo directly into card"
                  >
                    <Camera size={12} />
                    <span className="hidden sm:inline">Camera</span>
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* MAIN INTERACTIVE CARD STAGE */}
          <div className="flex-1 w-full h-full min-h-0 flex items-center justify-center p-1.5 sm:p-4 md:p-6 overflow-hidden relative">
            {canvasOption === 'flat' ? (
              <CardWorkspace
                design={design}
                onUpdateDesign={setDesign}
                selectedElementId={selectedElementId}
                onSelectElement={(id) => {
                  setSelectedElementId(id);
                  if (id) {
                    setActivePanelTab('inspector');
                    panelBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                onRequestCakesTab={() => {
                  setActivePanelTab('photos');
                  setPhotosSubView('cakes');
                }}
                hideToolbar={true}
                userZoom={zoomLevel}
                onZoomChange={setZoomLevel}
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-start overflow-y-auto overflow-x-hidden px-1 sm:px-3 pt-2 pb-4">
                <CardOpeningSimulation
                  design={design}
                  onUpdateDesign={setDesign}
                  userZoom={zoomLevel}
                  onZoomChange={setZoomLevel}
                />
              </div>
            )}
          </div>

          {/* CANVAS STATUS FOOTER: EXCLUSIVE BOTTOM ACTION BAR */}
          <div className="px-3 sm:px-4 py-2 bg-white border-t border-stone-200/90 flex items-center justify-between text-xs text-stone-600 z-10 shrink-0 gap-2 shadow-2xs">
            <div className="flex items-center gap-1.5 shrink-0 truncate">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span className="truncate font-semibold text-stone-700 text-xs">
                {canvasOption === 'flat' ? 'Editing Card' : '3D Envelope Preview'}
                <span className="hidden sm:inline font-normal text-stone-500"> · Ready to share anytime</span>
              </span>
            </div>

            {/* Download & Share Buttons below the canvas */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={() => executeDownloadImage()}
                disabled={isExportingImage}
                aria-label="Download card design as PNG image"
                className="px-2.5 sm:px-3.5 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs font-bold transition flex items-center gap-1 sm:gap-1.5 cursor-pointer border border-stone-200 shadow-3xs active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
                title="Download HD PNG card image"
              >
                <Download size={13} className={isExportingImage ? 'animate-bounce text-amber-500 shrink-0' : 'text-stone-700 shrink-0'} />
                <span className="hidden sm:inline">{isExportingImage ? 'Exporting...' : 'Download Card'}</span>
                <span className="sm:hidden">{isExportingImage ? '...' : 'Download'}</span>
              </button>

              <button
                type="button"
                onClick={() => generateShareableLink()}
                disabled={isGeneratingShare}
                aria-label="Share card with a private web link"
                className="px-3 sm:px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-400 hover:from-amber-300 hover:to-amber-200 text-stone-950 text-xs font-black tracking-wide transition flex items-center gap-1 sm:gap-1.5 cursor-pointer shadow-sm hover:shadow-md border border-amber-300/80 active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
                title="Generate private web link to share your card"
              >
                <Send size={12} className="text-stone-950 shrink-0" />
                <span>{isGeneratingShare ? 'Creating...' : 'Share Link'}</span>
              </button>
            </div>
          </div>
        </section>

        {/* ======================================================== */}
        {/* STUDIO CONTROLS & ASSETS (Left on PC, Bottom on mobile)  */}
        {/* ======================================================== */}
        <aside
          aria-label="Studio tools and inspector settings"
          className="order-2 lg:order-1 flex-1 lg:flex-none w-full lg:w-[390px] xl:w-[430px] lg:h-full bg-white border-r-0 lg:border-r border-stone-200/90 flex flex-col shadow-lg z-20 shrink-0 overflow-hidden"
        >
          {/* TOP STUDIO NAVIGATION TABS (Zero-overflow 6-tab grid: everything visible at a glance) */}
          <div className="px-2 sm:px-3 pt-2.5 pb-2 border-b border-stone-200/90 bg-stone-50/80 shrink-0">
            <div className="grid grid-cols-6 gap-1" role="tablist" aria-label="Card studio sections">
              {[
                {
                  id: 'inspector' as StudioPanelTab,
                  label: selectedElement ? 'Item' : 'Write',
                  icon: SlidersHorizontal,
                  active: activePanelTab === 'inspector',
                },
                {
                  id: 'templates' as StudioPanelTab,
                  label: 'Designs',
                  icon: LayoutTemplate,
                  active: activePanelTab === 'templates',
                },
                {
                  id: 'text' as StudioPanelTab,
                  label: 'Text+',
                  icon: Type,
                  active: activePanelTab === 'text',
                },
                {
                  id: 'photos' as StudioPanelTab,
                  label: 'Media',
                  icon: ImageIcon,
                  active: activePanelTab === 'photos' || activePanelTab === 'graphics',
                },
                {
                  id: 'style' as StudioPanelTab,
                  label: 'Paper',
                  icon: Palette,
                  active: activePanelTab === 'style',
                },
                {
                  id: 'audio' as StudioPanelTab,
                  label: 'Music',
                  icon: Music,
                  active: activePanelTab === 'audio',
                },
              ].map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={tab.active}
                    onClick={() => {
                      setActivePanelTab(tab.id);
                      panelBodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className={`flex flex-col items-center justify-center gap-0.5 py-1.5 px-1 rounded-xl text-[10px] font-bold transition cursor-pointer ${
                      tab.active
                        ? 'bg-stone-900 text-white shadow-xs'
                        : 'bg-white border border-stone-200 text-stone-600 hover:text-stone-900 hover:bg-stone-100'
                    }`}
                  >
                    <Icon size={14} className={tab.active ? 'text-amber-400' : 'text-stone-500'} />
                    <span className="leading-none truncate max-w-full">{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* PANEL SCROLLABLE CONTENT BODY */}
          <div ref={panelBodyRef} className="flex-1 overflow-y-auto p-4 space-y-4">

            {/* 1. INSPECTOR TAB (Adapts to selected element, or shows Card Canvas properties if none selected) */}
            {activePanelTab === 'inspector' && (
              <div className="space-y-4 text-left">
                {selectedElement ? (
                  /* Element-Specific Controls */
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b border-stone-200 pb-2.5">
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-amber-400 text-stone-950 font-mono">
                          {selectedElement.type === 'text' ? 'Text Element' : selectedElement.type === 'image' ? 'Photo Element' : 'Sticker Graphic'}
                        </span>
                        <h4 className="text-xs font-bold text-stone-900 truncate max-w-[180px]">
                          {selectedElement.type === 'text' ? (selectedElement.text?.slice(0, 24) || 'Text') : selectedElement.name || 'Photo Asset'}
                        </h4>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedElementId(null)}
                        className="text-xs text-amber-800 hover:text-amber-950 font-bold cursor-pointer inline-flex items-center gap-1 bg-amber-50 hover:bg-amber-100 px-2.5 py-1 rounded-lg border border-amber-200"
                      >
                        <ChevronLeft size={13} />
                        <span>Card Text</span>
                      </button>
                    </div>

                    {/* Text Element Inspector */}
                    {selectedElement.type === 'text' && (
                      <div className="space-y-3.5">
                        <div>
                          <label className="text-[10px] font-bold text-stone-400 uppercase font-mono block mb-1">Text Message</label>
                          <textarea
                            rows={3}
                            value={selectedElement.text || ''}
                            onChange={(e) => {
                              const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, text: e.target.value } : item);
                              setDesign({ ...design, elements: updated });
                            }}
                            className="w-full rounded-xl border border-stone-200 bg-stone-50/70 p-3 text-xs text-stone-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400 font-medium"
                            placeholder="Type text message..."
                          />
                        </div>

                        {/* Typography: Font Family & Size */}
                        <div className="grid grid-cols-2 gap-2.5">
                          <div>
                            <label className="text-[10px] font-bold text-stone-400 uppercase font-mono block mb-1">Font Family</label>
                            <select
                              value={selectedElement.fontFamily || 'font-sans'}
                              onChange={(e) => {
                                const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, fontFamily: e.target.value } : item);
                                setDesign({ ...design, elements: updated });
                              }}
                              className="w-full rounded-xl border border-stone-200 bg-white p-2 text-xs text-stone-800 font-bold cursor-pointer"
                            >
                              {FONTS_LIST.map((f) => (
                                <option key={f.id} value={f.id}>
                                  {f.label}
                                </option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <div className="flex items-center justify-between mb-1">
                              <label className="text-[10px] font-bold text-stone-400 uppercase font-mono">Font Size</label>
                              <span className="text-[10px] font-mono text-stone-500 font-bold">{selectedElement.fontSize || 16} px</span>
                            </div>
                            <input
                              type="range"
                              min={10}
                              max={72}
                              value={selectedElement.fontSize || 16}
                              onChange={(e) => {
                                const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, fontSize: Number(e.target.value) } : item);
                                setDesign({ ...design, elements: updated });
                              }}
                              className="w-full accent-amber-500 cursor-pointer"
                            />
                          </div>
                        </div>

                        {/* Text Styling: Bold, Italic, Alignment & Color */}
                        <div className="flex items-center justify-between pt-1">
                          <div className="flex items-center gap-1 bg-stone-100 p-0.5 rounded-xl border border-stone-200">
                            <button
                              type="button"
                              onClick={() => {
                                const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, bold: !item.bold } : item);
                                setDesign({ ...design, elements: updated });
                              }}
                              className={`p-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${selectedElement.bold ? 'bg-stone-900 text-white' : 'text-stone-700 hover:bg-stone-200'
                                }`}
                              title="Bold"
                            >
                              <Bold size={13} />
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, italic: !item.italic } : item);
                                setDesign({ ...design, elements: updated });
                              }}
                              className={`p-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${selectedElement.italic ? 'bg-stone-900 text-white' : 'text-stone-700 hover:bg-stone-200'
                                }`}
                              title="Italic"
                            >
                              <Italic size={13} />
                            </button>

                            <div className="h-4 w-px bg-stone-300 mx-0.5" />

                            {(['left', 'center', 'right'] as const).map(align => (
                              <button
                                key={align}
                                type="button"
                                onClick={() => {
                                  const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, align } : item);
                                  setDesign({ ...design, elements: updated });
                                }}
                                className={`p-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${(selectedElement.align || 'center') === align ? 'bg-stone-900 text-white' : 'text-stone-600 hover:bg-stone-200'
                                  }`}
                                title={`Align ${align}`}
                              >
                                {align === 'left' && <AlignLeft size={13} />}
                                {align === 'center' && <AlignCenter size={13} />}
                                {align === 'right' && <AlignRight size={13} />}
                              </button>
                            ))}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <input
                              type="color"
                              value={selectedElement.color || '#1c1917'}
                              onChange={(e) => {
                                const val = e.target.value.toUpperCase();
                                const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, color: val, textGradient: undefined } : item);
                                setDesign({ ...design, elements: updated });
                              }}
                              className="h-8 w-8 rounded-lg border border-stone-300 bg-white p-0.5 cursor-pointer"
                              title="Color"
                            />
                          </div>
                        </div>

                        {/* Text Gradient Presets */}
                        <div className="space-y-1.5">
                          <label className="text-[10px] font-bold text-stone-400 uppercase font-mono block">Text Gradient Presets</label>
                          <div className="flex flex-wrap gap-1">
                            {TEXT_GRADIENTS.map(grad => (
                              <button
                                key={grad.name}
                                type="button"
                                onClick={() => {
                                  const updated = design.elements.map(item => item.id === selectedElement.id ? {
                                    ...item,
                                    textGradient: grad.value === 'none' ? undefined : grad.value
                                  } : item);
                                  setDesign({ ...design, elements: updated });
                                }}
                                className={`px-2 py-1 rounded-lg text-[10px] font-bold border transition cursor-pointer ${(selectedElement.textGradient || 'none') === grad.value
                                  ? 'border-amber-500 bg-amber-50 text-amber-900'
                                  : 'border-stone-200 bg-white text-stone-600 hover:border-stone-300'
                                  }`}
                              >
                                {grad.name}
                                </button>
                              ))}
                            </div>
                          </div>

                        {/* Text Effects: Outline, Drop Shadow & Glow */}
                        <div className="space-y-2.5 p-3 bg-stone-50 rounded-2xl border border-stone-200/80">
                          <label className="text-[10px] font-bold text-stone-500 uppercase font-mono block">Text Effects</label>

                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[11px] font-semibold text-stone-700">
                              <span>Outline / Stroke</span>
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-[10px] text-stone-500">{selectedElement.textBorderWidth || 0}px</span>
                                <input
                                  type="color"
                                  value={selectedElement.textBorderColor || '#000000'}
                                  onChange={(e) => {
                                    const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, textBorderColor: e.target.value } : item);
                                    setDesign({ ...design, elements: updated });
                                  }}
                                  className="h-5 w-5 rounded border border-stone-300 bg-white cursor-pointer p-0"
                                  title="Outline Color"
                                />
                              </div>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={12}
                              value={selectedElement.textBorderWidth || 0}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, textBorderWidth: val, textBorderColor: item.textBorderColor || '#000000' } : item);
                                setDesign({ ...design, elements: updated });
                              }}
                              className="w-full accent-amber-500 cursor-pointer"
                            />
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[11px] font-semibold text-stone-700">
                              <span>Drop Shadow</span>
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-[10px] text-stone-500">{selectedElement.textShadowBlur || 0}px</span>
                                <input
                                  type="color"
                                  value={selectedElement.textShadowColor && selectedElement.textShadowColor.startsWith('#') ? selectedElement.textShadowColor : '#000000'}
                                  onChange={(e) => {
                                    const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, textShadowColor: e.target.value } : item);
                                    setDesign({ ...design, elements: updated });
                                  }}
                                  className="h-5 w-5 rounded border border-stone-300 bg-white cursor-pointer p-0"
                                  title="Shadow Color"
                                />
                              </div>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={30}
                              value={selectedElement.textShadowBlur || 0}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                const updated = design.elements.map(item => item.id === selectedElement.id ? {
                                  ...item,
                                  textShadowBlur: val,
                                  textShadowColor: item.textShadowColor || '#000000',
                                  textShadowOffsetX: 2,
                                  textShadowOffsetY: 2,
                                } : item);
                                setDesign({ ...design, elements: updated });
                              }}
                              className="w-full accent-amber-500 cursor-pointer"
                            />
                          </div>

                          <div className="space-y-1">
                            <div className="flex items-center justify-between text-[11px] font-semibold text-stone-700">
                              <span>Glow Effect</span>
                              <div className="flex items-center gap-1.5">
                                <span className="font-mono text-[10px] text-stone-500">{selectedElement.textGlowRadius || 0}px</span>
                                <input
                                  type="color"
                                  value={selectedElement.textGlowColor || '#f59e0b'}
                                  onChange={(e) => {
                                    const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, textGlowColor: e.target.value } : item);
                                    setDesign({ ...design, elements: updated });
                                  }}
                                  className="h-5 w-5 rounded border border-stone-300 bg-white cursor-pointer p-0"
                                  title="Glow Color"
                                />
                              </div>
                            </div>
                            <input
                              type="range"
                              min={0}
                              max={35}
                              value={selectedElement.textGlowRadius || 0}
                              onChange={(e) => {
                                const val = Number(e.target.value);
                                const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, textGlowRadius: val, textGlowColor: item.textGlowColor || '#f59e0b' } : item);
                                setDesign({ ...design, elements: updated });
                              }}
                              className="w-full accent-amber-500 cursor-pointer"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Image Element Inspector */}
                    {selectedElement.type === 'image' && (
                      <div className="space-y-3.5">
                        <div className="p-3 bg-stone-50 border border-stone-200 rounded-2xl flex items-center gap-3">
                          <img
                            src={selectedElement.src}
                            alt={selectedElement.name || "Selected photo asset"}
                            width={64}
                            height={64}
                            loading="lazy"
                            decoding="async"
                            className="w-16 h-16 object-cover rounded-xl border border-stone-200"
                          />
                          <div className="flex-1 space-y-1">
                            <span className="text-xs font-bold text-stone-900 block truncate">
                              {selectedElement.name || 'Photo Asset'}
                            </span>
                            <span className="text-[10px] text-stone-500 font-mono block">
                              Dimensions: {selectedElement.width || 160} × {selectedElement.height || 120} px
                            </span>
                          </div>
                        </div>

                        {/* Corner Radius Slider */}
                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px] font-mono font-bold text-stone-500 uppercase">
                            <span>Corner Radius</span>
                            <span>{selectedElement.borderRadius || 0} px</span>
                          </div>
                          <input
                            type="range"
                            min={0}
                            max={32}
                            value={selectedElement.borderRadius || 0}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, borderRadius: val } : item);
                              setDesign({ ...design, elements: updated });
                            }}
                            className="w-full accent-amber-500 cursor-pointer"
                          />
                        </div>

                        {/* Actions */}
                        <div className="grid grid-cols-3 gap-2">
                          <button
                            type="button"
                            onClick={() => setCroppingImageEl(selectedElement)}
                            className="py-2.5 px-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition cursor-pointer shadow-3xs"
                          >
                            <Crop size={13} />
                            <span>Crop</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setActivePanelTab('photos');
                              setPhotosSubView('upload');
                            }}
                            className="py-2.5 px-2 bg-stone-100 hover:bg-stone-200 text-stone-800 border border-stone-200 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition cursor-pointer shadow-3xs"
                          >
                            <Upload size={13} />
                            <span>Replace</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setActivePanelTab('photos');
                              setPhotosSubView('cakes');
                            }}
                            className="py-2.5 px-2 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-xl text-[11px] font-bold flex items-center justify-center gap-1 transition cursor-pointer shadow-3xs"
                          >
                            <CakeIcon size={13} />
                            <span>Cakes</span>
                          </button>
                        </div>
                      </div>
                    )}

                    {/* Sticker Graphic Inspector */}
                    {selectedElement.type === 'sticker' && (
                      <div className="space-y-3.5">
                        <div className="p-4 bg-stone-50 border border-stone-200 rounded-2xl flex items-center justify-center">
                          <div className="text-4xl">
                            <EmojiImage emoji={selectedElement.src || ''} className="w-12 h-12" />
                          </div>
                        </div>

                        <div className="space-y-1">
                          <div className="flex justify-between text-[10px] font-mono font-bold text-stone-500 uppercase">
                            <span>Graphic Size</span>
                            <span>{selectedElement.fontSize || 40} px</span>
                          </div>
                          <input
                            type="range"
                            min={20}
                            max={100}
                            value={selectedElement.fontSize || 40}
                            onChange={(e) => {
                              const val = Number(e.target.value);
                              const updated = design.elements.map(item => item.id === selectedElement.id ? { ...item, fontSize: val } : item);
                              setDesign({ ...design, elements: updated });
                            }}
                            className="w-full accent-amber-500 cursor-pointer"
                          />
                        </div>
                      </div>
                    )}

                    {/* Layer Controls: Front, Back, Duplicate, Delete */}
                    <div className="pt-3 border-t border-stone-200 space-y-2">
                      <label className="text-[10px] font-bold text-stone-400 uppercase font-mono block">Arrange & Actions</label>
                      <div className="grid grid-cols-4 gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            const maxZ = Math.max(...design.elements.map(e => e.zIndex || 0), 1);
                            const updated = design.elements.map(e => e.id === selectedElement.id ? { ...e, zIndex: maxZ + 1 } : e);
                            setDesign({ ...design, elements: updated });
                          }}
                          className="py-2 px-1 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer border border-stone-200"
                        >
                          <BringToFront size={13} className="text-amber-600" />
                          <span>Front</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const minZ = Math.min(...design.elements.map(e => e.zIndex || 0), 1);
                            const updated = design.elements.map(e => e.id === selectedElement.id ? { ...e, zIndex: Math.max(1, minZ - 1) } : e);
                            setDesign({ ...design, elements: updated });
                          }}
                          className="py-2 px-1 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer border border-stone-200"
                        >
                          <SendToBack size={13} className="text-amber-600" />
                          <span>Back</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const dupId = 'el_' + Date.now();
                            const dupEl = {
                              ...selectedElement,
                              id: dupId,
                              x: (selectedElement.x || 50) + 4,
                              y: (selectedElement.y || 50) + 4,
                              zIndex: design.elements.length + 1
                            };
                            setDesign({ ...design, elements: [...design.elements, dupEl] });
                            setSelectedElementId(dupId);
                          }}
                          className="py-2 px-1 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer border border-stone-200"
                        >
                          <Copy size={13} />
                          <span>Duplicate</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            const updated = design.elements.filter(e => e.id !== selectedElement.id);
                            setDesign({ ...design, elements: updated });
                            setSelectedElementId(null);
                          }}
                          className="py-2 px-1 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer border border-rose-200"
                        >
                          <Trash2 size={13} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Friendly Card Setup (When nothing selected on canvas) */
                  <div className="space-y-4">
                    {/* Clear 3-Step Visual Guide */}
                    <div className="grid grid-cols-3 gap-1.5 p-1.5 rounded-2xl bg-stone-100 border border-stone-200/80 text-[10px] font-bold text-center">
                      <button
                        type="button"
                        onClick={() => setActivePanelTab('templates')}
                        className="py-1.5 px-2 rounded-xl bg-white text-stone-700 hover:text-stone-950 border border-stone-200/80 transition cursor-pointer truncate"
                      >
                        1. Pick Design
                      </button>
                      <div className="py-1.5 px-2 rounded-xl bg-stone-900 text-amber-300 truncate">
                        2. Edit Words
                      </div>
                      <button
                        type="button"
                        onClick={() => setCanvasOption('3D')}
                        className="py-1.5 px-2 rounded-xl bg-white text-stone-700 hover:text-stone-950 border border-stone-200/80 transition cursor-pointer truncate"
                      >
                        3. 3D &amp; Share
                      </button>
                    </div>

                    <div className="border-b border-stone-200 pb-2">
                      <h4 className="text-sm font-bold text-stone-900 font-serif">
                        Personalize Your Card
                      </h4>
                      <p className="text-[11px] text-stone-500 font-normal mt-0.5 leading-relaxed">
                        Type your names, headline, and message below—updates appear live on the card. Click any text or photo on the card to drag or restyle.
                      </p>
                    </div>

                    {/* Step 1: Names, Headline & Direct Greeting Message */}
                    <div className="p-3.5 rounded-2xl bg-amber-50/70 border border-amber-200/90 space-y-3">
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-stone-700 mb-0.5">To (Recipient)</label>
                          <input
                            type="text"
                            value={design.recipientName || ''}
                            onChange={(e) => setDesign(prev => ({ ...prev, recipientName: e.target.value }), false)}
                            placeholder="e.g. Elena"
                            className="w-full px-2.5 py-2 rounded-lg bg-white border border-amber-200/90 text-xs text-stone-900 focus:outline-none focus:border-amber-500"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-bold text-stone-700 mb-0.5">From (Your Name)</label>
                          <input
                            type="text"
                            value={design.senderName || ''}
                            onChange={(e) => setDesign(prev => ({ ...prev, senderName: e.target.value }), false)}
                            placeholder="e.g. Maya"
                            className="w-full px-2.5 py-2 rounded-lg bg-white border border-amber-200/90 text-xs text-stone-900 focus:outline-none focus:border-amber-500"
                          />
                        </div>
                      </div>

                      {(() => {
                        const textEls = design.elements.filter((e) => e.type === 'text');
                        const headlineEl =
                          textEls.find((e) => /headline|title/i.test(e.id || '')) || textEls[0];
                        const msgEl =
                          textEls.find(
                            (e) => e.id !== headlineEl?.id && /msg|message/i.test(e.id || '')
                          ) || textEls.find((e) => e.id !== headlineEl?.id);
                        return (
                          <div className="space-y-2.5">
                            {headlineEl && (
                              <div>
                                <div className="flex items-center justify-between mb-0.5">
                                  <label className="block text-[10px] font-bold text-stone-700">
                                    Card Headline
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => setSelectedElementId(headlineEl.id)}
                                    className="text-[10px] font-bold text-amber-800 hover:underline cursor-pointer"
                                  >
                                    Font &amp; Color
                                  </button>
                                </div>
                                <input
                                  type="text"
                                  value={(headlineEl.text || '').replace(/\n/g, ' ')}
                                  onChange={(e) => {
                                    const updated = design.elements.map((item) =>
                                      item.id === headlineEl.id ? { ...item, text: e.target.value } : item
                                    );
                                    setDesign({ ...design, elements: updated }, false);
                                  }}
                                  placeholder="Card title..."
                                  className="w-full px-2.5 py-2 rounded-lg bg-white border border-amber-200/90 text-xs font-semibold text-stone-900 focus:outline-none focus:border-amber-500"
                                />
                              </div>
                            )}
                            {msgEl && (
                              <div>
                                <div className="flex items-center justify-between mb-0.5">
                                  <label className="block text-[10px] font-bold text-stone-700">
                                    Card Message
                                  </label>
                                  <button
                                    type="button"
                                    onClick={() => setSelectedElementId(msgEl.id)}
                                    className="text-[10px] font-bold text-amber-800 hover:underline cursor-pointer"
                                  >
                                    Font &amp; Color
                                  </button>
                                </div>
                                <textarea
                                  rows={3}
                                  value={msgEl.text || ''}
                                  onChange={(e) => {
                                    const updated = design.elements.map((item) =>
                                      item.id === msgEl.id ? { ...item, text: e.target.value } : item
                                    );
                                    setDesign({ ...design, elements: updated }, false);
                                  }}
                                  placeholder="Write your heartfelt message..."
                                  className="w-full px-2.5 py-2 rounded-lg bg-white border border-amber-200/90 text-xs text-stone-900 focus:outline-none focus:border-amber-500 leading-relaxed"
                                />
                              </div>
                            )}
                          </div>
                        );
                      })()}

                      <div className="pt-1 border-t border-amber-200/70">
                        <button
                          type="button"
                          onClick={() => setShowCoverCustomize((v) => !v)}
                          className="text-[11px] font-bold text-amber-900 hover:underline cursor-pointer"
                        >
                          {showCoverCustomize ? 'Hide 3D Envelope Cover Text ▲' : 'Customize 3D Envelope Cover Text ▼'}
                        </button>
                        {showCoverCustomize && (
                          <div className="mt-2 grid grid-cols-1 gap-2">
                            <input
                              type="text"
                              value={design.coverTitle || ''}
                              onChange={(e) => setDesign(prev => ({ ...prev, coverTitle: e.target.value }), false)}
                              placeholder="Envelope Cover Title (e.g. FOR YOU)"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-amber-200/90 text-xs text-stone-900 focus:outline-none focus:border-amber-500"
                            />
                            <input
                              type="text"
                              value={design.coverSubtitle || ''}
                              onChange={(e) => setDesign(prev => ({ ...prev, coverSubtitle: e.target.value }), false)}
                              placeholder="Envelope Cover Subtitle"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-white border border-amber-200/90 text-xs text-stone-900 focus:outline-none focus:border-amber-500"
                            />
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Quick Curated Stationery & Font Pairing Switcher */}
                    <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200/90 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-stone-900 flex items-center gap-1.5 font-serif">
                          <Sparkles size={14} className="text-amber-600" />
                          <span>Stationery &amp; Typography</span>
                        </span>
                        <button
                          type="button"
                          onClick={() => setActivePanelTab('style')}
                          className="text-[10px] font-bold text-amber-800 hover:underline cursor-pointer"
                        >
                          All themes →
                        </button>
                      </div>

                      <div className="grid grid-cols-5 gap-1.5" role="group" aria-label="Curated Stationery Themes">
                        {CURATED_THEMES_LIST.map((theme) => {
                          const isSelected = (design.themeId || 'vintage-letterpress') === theme.id;
                          return (
                            <button
                              key={theme.id}
                              type="button"
                              onClick={() => {
                                ensureStudioFontsLoaded();
                                setDesign(prev => applyCuratedThemeToDesign(prev, theme.id as CuratedThemeId));
                              }}
                              title={`${theme.name} — ${theme.tagline}`}
                              className={`flex flex-col items-center gap-1 p-1.5 rounded-xl border transition cursor-pointer ${isSelected
                                ? 'border-amber-600 bg-white ring-2 ring-amber-400/50 shadow-xs'
                                : 'border-stone-200 bg-white/70 hover:border-stone-300'
                                }`}
                            >
                              <span
                                className="w-6 h-6 rounded-full border shadow-inner flex items-center justify-center"
                                style={{
                                  backgroundColor: theme.paperColor,
                                  borderColor: theme.frameColor,
                                }}
                              >
                                <span
                                  className="w-2.5 h-2.5 rounded-full"
                                  style={{ backgroundColor: theme.waxColor }}
                                />
                              </span>
                              <span className="text-[9px] font-bold text-stone-700 leading-tight truncate w-full text-center">
                                {theme.name.split(' ')[0]}
                              </span>
                            </button>
                          );
                        })}
                      </div>

                      <div className="space-y-1.5 pt-1 border-t border-stone-200/70">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-stone-500 block">
                          Font Pairing
                        </span>
                        <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Typography Pairing">
                          {FONT_PAIRINGS_LIST.map((fp) => {
                            const activePairing = (design.fontPairing || 'editorial-serif') === fp.id;
                            return (
                              <button
                                key={fp.id}
                                type="button"
                                onClick={() => {
                                  ensureStudioFontsLoaded();
                                  setDesign(prev => applyFontPairingToDesign(prev, fp.id as FontPairingId));
                                }}
                                className={`px-2 py-1.5 rounded-xl border text-center transition cursor-pointer ${activePairing
                                  ? 'bg-stone-900 border-stone-900 text-white shadow-xs'
                                  : 'bg-white border-stone-200 text-stone-700 hover:border-stone-400'
                                  }`}
                              >
                                <span className={`block text-xs leading-tight ${fp.headlineFontClass}`}>
                                  Aa
                                </span>
                                <span className="block text-[9px] font-medium opacity-85 truncate mt-0.5">
                                  {fp.name.split(' ')[0]}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Template Stock Backdrops & Paper Studio */}
                    <div className="p-3.5 rounded-2xl bg-amber-50/60 border border-amber-200/90 space-y-2.5">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-stone-900 flex items-center gap-1.5 font-serif">
                          <LayoutTemplate size={14} className="text-amber-600" />
                          <span>Template Stock Backdrops</span>
                        </span>
                        <span className="text-[10px] font-mono font-bold text-amber-800 bg-amber-200/60 px-2 py-0.5 rounded-md">
                          70+ Curated
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-600 leading-snug">
                        Apply high-resolution photographic and artistic backdrops from our master card collection:
                      </p>

                      {/* 4 quick pick thumbnails */}
                      <div className="grid grid-cols-4 gap-1.5 pt-0.5">
                        {TEMPLATE_STOCK_BACKGROUNDS.slice(0, 4).map((bg) => {
                          const isActive = design.backgroundImage === bg.url;
                          return (
                            <button
                              key={bg.id}
                              type="button"
                              onClick={() => {
                                setDesign(prev => ({
                                  ...prev,
                                  backgroundImage: bg.url,
                                  backgroundImageOpacity: bg.defaultOpacity ?? 85,
                                  backgroundImageBlur: bg.defaultBlur ?? 0,
                                  backgroundImageBrightness: 100,
                                  backgroundImageContrast: 100,
                                  backgroundImageFit: 'cover',
                                  backgroundGradient: undefined
                                }));
                              }}
                              className={`group relative rounded-xl overflow-hidden border aspect-[4/3] cursor-pointer transition ${isActive ? 'ring-2 ring-amber-500 border-amber-500 shadow-sm' : 'border-stone-200 hover:border-amber-400'
                                }`}
                              title={`Apply "${bg.title}" backdrop`}
                            >
                              <BlurUpImage
                                src={bg.thumb}
                                alt={bg.title}
                                aspectRatio="h-full w-full"
                                className="w-full h-full object-cover group-hover:scale-105 transition"
                              />
                              {isActive && (
                                <div className="absolute inset-0 bg-amber-500/25 flex items-center justify-center">
                                  <span className="p-0.5 rounded-full bg-amber-400 text-stone-950">
                                    <Check size={10} strokeWidth={3} />
                                  </span>
                                </div>
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => setActivePanelTab('style')}
                        className="w-full py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition cursor-pointer shadow-3xs flex items-center justify-center gap-1.5"
                      >
                        <Palette size={13} className="text-amber-400" />
                        <span>Browse All Stock Backdrops & Color Studio</span>
                      </button>
                    </div>

                    {/* Ambient Melody shortcut */}
                    <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
                      <span className="text-xs font-bold text-stone-800 flex items-center gap-1.5">
                        <Music size={14} className="text-amber-600" />
                        <span>Current Audio Melody</span>
                      </span>
                      <p className="text-[11px] text-stone-600">
                        Active track: <strong>{MELODIES[design.musicTrack || 'birthday']?.title || 'Happy Birthday'}</strong>
                      </p>
                      <button
                        type="button"
                        onClick={() => setActivePanelTab('audio')}
                        className="w-full py-2 bg-white hover:bg-stone-100 text-stone-800 border border-stone-200 rounded-xl text-xs font-bold transition cursor-pointer shadow-3xs"
                      >
                        Choose Different Melody
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 2. TEXT TAB (Add Heading, Subheading, Body Text, Pre-written Wishes) */}
            {activePanelTab === 'text' && (
              <div className="space-y-4 text-left">
                <div className="border-b border-stone-200 pb-2">
                  <h4 className="text-xs font-bold text-stone-900 uppercase font-mono tracking-wider">
                    Add Typography & Messages
                  </h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Click to insert custom typography or choose pre-written wishes.
                  </p>
                </div>

                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => handleAddNewText('heading')}
                    className="w-full py-3 px-4 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-serif font-bold transition flex items-center justify-between cursor-pointer shadow-3xs"
                  >
                    <span className="text-base font-black tracking-wide">Add Headline</span>
                    <Plus size={15} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAddNewText('subheading')}
                    className="w-full py-2.5 px-4 bg-stone-100 hover:bg-stone-200 text-stone-900 rounded-xl text-xs font-bold transition flex items-center justify-between cursor-pointer border border-stone-200"
                  >
                    <span className="text-sm font-semibold">Add Subheading</span>
                    <Plus size={14} />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAddNewText('body')}
                    className="w-full py-2 px-4 bg-stone-50 hover:bg-stone-100 text-stone-700 rounded-xl text-xs font-normal transition flex items-center justify-between cursor-pointer border border-stone-200"
                  >
                    <span>Add Body Message</span>
                    <Plus size={13} />
                  </button>
                </div>

                {/* Pre-written Wishes Library */}
                <div className="pt-3 border-t border-stone-200 space-y-2">
                  <span className="text-[10px] font-bold text-stone-500 font-mono uppercase block">
                    Curated Greeting Messages (1-Click Add)
                  </span>
                  {[
                    "Wishing you a day filled with laughter, love, and sweet celebration!",
                    "May all your birthday dreams and heartfelt wishes come true this year!",
                    "Another year older, wiser, and even more wonderful. Happy Birthday!",
                    "Sending you the warmest hugs and sweetest smiles on your special milestone!",
                    "Thank you for being such an incredible presence and inspiring light in my life.",
                    "Celebrating your incredible journey and wishing you endless success and joy!"
                  ].map((msg, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        const newText: CardElement = {
                          id: 'txt_wish_' + Date.now() + '_' + i,
                          type: 'text',
                          x: 50,
                          y: 75,
                          rotation: 0,
                          zIndex: design.elements.length + 1,
                          text: msg,
                          fontFamily: 'font-sans',
                          fontSize: 15,
                          color: '#1c1917',
                          align: 'center'
                        };
                        setDesign({ ...design, elements: [...design.elements, newText] });
                        setSelectedElementId(newText.id);
                        setActivePanelTab('inspector');
                      }}
                      className="w-full text-left p-3 rounded-xl bg-stone-50 hover:bg-amber-50/70 border border-stone-200/80 text-[11px] text-stone-800 transition cursor-pointer hover:border-amber-300"
                    >
                      "{msg}"
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* 3. PHOTOS & MEDIA TAB (Upload, Camera, Stock Photos, and Celebration Cakes) */}
            {activePanelTab === 'photos' && (
              <div className="space-y-4 text-left">
                {/* Subview Navigation */}
                <div className="flex gap-1 bg-stone-100 p-0.5 rounded-xl border border-stone-200 overflow-x-auto no-scrollbar">
                  <button
                    type="button"
                    onClick={() => setPhotosSubView('template_bgs')}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${photosSubView === 'template_bgs' ? 'bg-stone-900 text-white shadow-3xs' : 'text-stone-600 hover:text-stone-900'
                      }`}
                  >
                    <LayoutTemplate size={12} className={photosSubView === 'template_bgs' ? 'text-amber-400' : 'text-amber-600'} />
                    <span>Template Backdrops</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotosSubView('stock')}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${photosSubView === 'stock' ? 'bg-stone-900 text-white shadow-3xs' : 'text-stone-600 hover:text-stone-900'
                      }`}
                  >
                    <Search size={12} />
                    <span>Stock Photos</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotosSubView('upload')}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${photosSubView === 'upload' ? 'bg-stone-900 text-white shadow-3xs' : 'text-stone-600 hover:text-stone-900'
                      }`}
                  >
                    <Upload size={12} />
                    <span>Uploads</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPhotosSubView('cakes')}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap ${photosSubView === 'cakes' ? 'bg-stone-900 text-white shadow-3xs' : 'text-stone-600 hover:text-stone-900'
                      }`}
                  >
                    <CakeIcon size={12} />
                    <span>Cakes</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePanelTab('graphics')}
                    className="flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap text-stone-600 hover:text-stone-900"
                  >
                    <Smile size={12} className="text-amber-600" />
                    <span>Stickers</span>
                  </button>
                </div>

                {/* Subview 0: Template Stock Backdrops */}
                {photosSubView === 'template_bgs' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] uppercase font-bold text-stone-500 font-mono flex items-center gap-1">
                        <Sparkles size={11} className="text-amber-500" />
                        <span>Master Template Backdrops ({TEMPLATE_STOCK_BACKGROUNDS.length})</span>
                      </span>
                      {design.backgroundImage && (
                        <button
                          type="button"
                          onClick={() => setDesign(prev => ({ ...prev, backgroundImage: undefined }))}
                          className="text-[10px] font-bold text-rose-600 hover:text-rose-800 transition cursor-pointer"
                        >
                          Clear Backdrop
                        </button>
                      )}
                    </div>

                    <div className="relative">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        type="text"
                        placeholder="Search template backdrops (e.g. starry, floral, birthday, gold)..."
                        value={templateBgSearch}
                        onChange={(e) => setTemplateBgSearch(e.target.value)}
                        className="w-full pl-9 pr-7 py-2 rounded-xl border border-stone-200 text-xs bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                      {templateBgSearch && (
                        <button
                          type="button"
                          onClick={() => setTemplateBgSearch('')}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
                        >
                          <X size={12} />
                        </button>
                      )}
                    </div>

                    {/* Category Filter Pills */}
                    <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
                      {[
                        { id: 'all', label: 'All Backdrops' },
                        { id: 'birthday', label: 'Birthday' },
                        { id: 'wedding', label: 'Wedding & Romance' },
                        { id: 'anniversary', label: 'Anniversary' },
                        { id: 'thankyou', label: 'Thank You' },
                        { id: 'goodluck', label: 'Starlight & Celestial' },
                        { id: 'nature', label: 'Nature & Floral' },
                        { id: 'congratulations', label: 'Congratulations' },
                        { id: 'getwell', label: 'Healing & Solace' },
                        { id: 'christmas', label: 'Christmas & Holiday' }
                      ].map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setTemplateBgOccasion(cat.id)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition cursor-pointer ${templateBgOccasion === cat.id ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                            }`}
                        >
                          {cat.label}
                        </button>
                      ))}
                    </div>

                    {/* Template Backdrops Grid */}
                    <div className="grid grid-cols-2 gap-2.5 max-h-[460px] overflow-y-auto pr-1">
                      {TEMPLATE_STOCK_BACKGROUNDS.filter(bg => {
                        let matchCat = templateBgOccasion === 'all';
                        if (!matchCat) {
                          if (templateBgOccasion === 'nature') {
                            matchCat = bg.occasion === 'nature' || bg.keywords.some(k => ['nature', 'forest', 'meadow', 'flower', 'floral', 'leaf', 'ocean', 'pine'].includes(k.toLowerCase()));
                          } else if (templateBgOccasion === 'wedding') {
                            matchCat = bg.occasion === 'wedding' || bg.occasion === 'romance' || bg.occasion === 'mothersday' || bg.keywords.some(k => ['wedding', 'love', 'romance', 'vows', 'rose'].includes(k.toLowerCase()));
                          } else if (templateBgOccasion === 'goodluck') {
                            matchCat = bg.occasion === 'goodluck' || bg.occasion === 'graduation' || bg.keywords.some(k => ['celestial', 'starlight', 'stars', 'aurora', 'cosmic', 'sky'].includes(k.toLowerCase()));
                          } else {
                            matchCat = bg.occasion.toLowerCase() === templateBgOccasion.toLowerCase();
                          }
                        }
                        if (!templateBgSearch.trim()) return matchCat;
                        const q = templateBgSearch.toLowerCase().trim();
                        return matchCat && (`${bg.title} ${bg.occasion} ${(bg.keywords || []).join(' ')}`.toLowerCase().includes(q));
                      }).map((bg) => {
                        const isSelected = design.backgroundImage === bg.url;
                        return (
                          <div
                            key={bg.id}
                            onClick={() => {
                              setDesign(prev => ({
                                ...prev,
                                backgroundImage: bg.url,
                                backgroundImageOpacity: prev.backgroundImageOpacity ?? bg.defaultOpacity ?? 85,
                                backgroundImageBlur: prev.backgroundImageBlur ?? bg.defaultBlur ?? 0,
                                backgroundImageBrightness: 100,
                                backgroundImageContrast: 100,
                                backgroundImageFit: 'cover',
                                backgroundGradient: undefined
                              }));
                            }}
                            className={`group relative rounded-xl overflow-hidden border aspect-[4/3] bg-stone-100 cursor-pointer hover:shadow-md transition text-left ${isSelected
                              ? 'ring-2 ring-amber-500 border-amber-500 shadow-md scale-[0.98]'
                              : 'border-stone-200/90 hover:border-amber-400'
                              }`}
                          >
                            <BlurUpImage
                              src={bg.thumb}
                              alt={bg.title}
                              aspectRatio="h-full w-full"
                              className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-2 flex flex-col justify-between">
                              <div className="flex justify-between items-start">
                                <span className="text-[8px] font-mono uppercase tracking-wider font-extrabold px-1.5 py-0.5 rounded bg-black/60 text-amber-300 backdrop-blur-xs">
                                  {bg.occasion}
                                </span>
                                {isSelected && (
                                  <span className="p-1 rounded-full bg-amber-400 text-stone-950 shadow-md">
                                    <Check size={10} strokeWidth={3} />
                                  </span>
                                )}
                              </div>
                              <span className="text-[10px] font-bold text-white line-clamp-1 group-hover:text-amber-300 transition">
                                {bg.title}
                              </span>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Subview 1: Stock Photos */}
                {photosSubView === 'stock' && (
                  <div className="space-y-3">
                    <div className="relative">
                      <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
                      <input
                        type="text"
                        placeholder="Search high-res stock photos..."
                        value={stockSearchQuery}
                        onChange={(e) => setStockSearchQuery(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 rounded-xl border border-stone-200 text-xs bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
                      />
                    </div>

                    {/* Stock Category Pills */}
                    <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
                      {['all', 'Birthday', 'Nature', 'Cozy', 'Pets', 'Flowers'].map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setStockCategoryFilter(cat)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition cursor-pointer ${stockCategoryFilter === cat ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                            }`}
                        >
                          {cat === 'all' ? 'All Photos' : cat}
                        </button>
                      ))}
                    </div>

                    {/* Stock Photos Grid */}
                    <div className="grid grid-cols-2 gap-2.5 max-h-[460px] overflow-y-auto pr-1">
                      {STOCK_PHOTOS_GALLERY.filter(item => {
                        const matchCat = stockCategoryFilter === 'all' || item.category === stockCategoryFilter;
                        if (!stockSearchQuery.trim()) return matchCat;
                        const q = stockSearchQuery.toLowerCase();
                        return matchCat && (item.title.toLowerCase().includes(q) || item.keywords.some(k => k.toLowerCase().includes(q)));
                      }).map((photo) => (
                        <div
                          key={photo.id}
                          className="group relative rounded-xl overflow-hidden border border-stone-200/90 aspect-[4/3] bg-stone-100 hover:shadow-md transition"
                        >
                          <BlurUpImage
                            src={photo.thumb}
                            alt={photo.title}
                            aspectRatio="h-full w-full"
                            className="w-full h-full object-cover group-hover:scale-105 transition duration-200"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition p-2 flex flex-col justify-between">
                            <span className="text-[10px] text-white font-bold truncate">{photo.title}</span>
                            <div className="flex gap-1 pt-1">
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setDesign(prev => ({
                                    ...prev,
                                    backgroundImage: photo.url,
                                    backgroundImageOpacity: prev.backgroundImageOpacity ?? 85,
                                    backgroundImageBlur: 0,
                                    backgroundImageBrightness: 100,
                                    backgroundImageContrast: 100,
                                    backgroundImageFit: 'cover',
                                    backgroundGradient: undefined
                                  }));
                                }}
                                className="flex-1 py-1 px-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-[10px] font-bold transition flex items-center justify-center gap-0.5 cursor-pointer shadow-2xs"
                                title="Set as canvas background"
                              >
                                <LayoutTemplate size={10} />
                                <span>Set Bg</span>
                              </button>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  const newImg: CardElement = {
                                    id: 'sp_' + Date.now(),
                                    type: 'image',
                                    x: 50,
                                    y: 50,
                                    width: 160,
                                    height: 120,
                                    rotation: 0,
                                    zIndex: design.elements.length + 1,
                                    src: photo.url,
                                    name: photo.title,
                                    borderRadius: 10
                                  };
                                  setDesign({ ...design, elements: [...design.elements, newImg] });
                                  setSelectedElementId(newImg.id);
                                  setActivePanelTab('inspector');
                                }}
                                className="flex-1 py-1 px-1.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-[10px] font-bold transition flex items-center justify-center gap-0.5 cursor-pointer shadow-2xs"
                                title="Add as floating sticker"
                              >
                                <Plus size={10} />
                                <span>Sticker</span>
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Subview 2: Uploads & Camera */}
                {photosSubView === 'upload' && (
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-2">
                      <button
                        type="button"
                        onClick={() => setIsCameraModalOpen(true)}
                        className="py-3 px-3 rounded-xl bg-amber-400 hover:bg-amber-500 text-stone-950 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-3xs"
                      >
                        <Camera size={14} />
                        <span>Snap Camera</span>
                      </button>
                      <label className="py-3 px-3 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-3xs">
                        <Upload size={14} />
                        <span>Upload Photo</span>
                        <input type="file" accept="image/*" onChange={handlePictureUpload} className="hidden" />
                      </label>
                    </div>

                    {userUploadedPhotos.length > 0 && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-stone-400 uppercase font-mono block">Your Uploaded Photos</span>
                        <div className="grid grid-cols-2 gap-2 max-h-[360px] overflow-y-auto pr-1">
                          {userUploadedPhotos.map((photo) => (
                            <div
                              key={photo.id}
                              onClick={() => {
                                const newImg: CardElement = {
                                  id: 'img_' + Date.now(),
                                  type: 'image',
                                  x: 50,
                                  y: 50,
                                  width: 160,
                                  height: 120,
                                  rotation: 0,
                                  zIndex: design.elements.length + 1,
                                  src: photo.url,
                                  name: photo.title,
                                  borderRadius: 8
                                };
                                setDesign({ ...design, elements: [...design.elements, newImg] });
                                setSelectedElementId(newImg.id);
                                setActivePanelTab('inspector');
                              }}
                              className="group relative rounded-xl overflow-hidden border border-stone-200/90 aspect-[4/3] bg-stone-100 cursor-pointer hover:shadow-md transition"
                            >
                              <BlurUpImage
                                src={photo.url}
                                alt={photo.title}
                                aspectRatio="h-full w-full"
                                className="w-full h-full object-cover group-hover:scale-105 transition"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Subview 3: Birthday Cakes Collection */}
                {photosSubView === 'cakes' && (
                  <BirthdayCakePicker
                    design={design}
                    onUpdateDesign={(d) => {
                      setDesign(d);
                    }}
                    onCustomUpload={handlePictureUpload}
                  />
                )}
              </div>
            )}

            {/* 4. GRAPHICS & STICKERS TAB (Accessible directly under Media) */}
            {activePanelTab === 'graphics' && (
              <div className="space-y-3.5 text-left">
                <div className="flex gap-1 bg-stone-100 p-0.5 rounded-xl border border-stone-200 overflow-x-auto no-scrollbar">
                  <button
                    type="button"
                    onClick={() => {
                      setActivePanelTab('photos');
                      setPhotosSubView('template_bgs');
                    }}
                    className="flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap text-stone-600 hover:text-stone-900"
                  >
                    <LayoutTemplate size={12} className="text-amber-600" />
                    <span>Backdrops</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePanelTab('photos');
                      setPhotosSubView('stock');
                    }}
                    className="flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap text-stone-600 hover:text-stone-900"
                  >
                    <Search size={12} />
                    <span>Stock</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePanelTab('photos');
                      setPhotosSubView('upload');
                    }}
                    className="flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap text-stone-600 hover:text-stone-900"
                  >
                    <Upload size={12} />
                    <span>Uploads</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePanelTab('photos');
                      setPhotosSubView('cakes');
                    }}
                    className="flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap text-stone-600 hover:text-stone-900"
                  >
                    <CakeIcon size={12} />
                    <span>Cakes</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivePanelTab('graphics')}
                    className="flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap bg-stone-900 text-white shadow-3xs"
                  >
                    <Smile size={12} className="text-amber-400" />
                    <span>Stickers</span>
                  </button>
                </div>

                <div className="border-b border-stone-200 pb-2">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-stone-900 uppercase font-mono tracking-wider flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      Graphics & Stickers
                    </h4>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 border border-amber-200">
                      {STICKERS_GALLERY.length} Assets
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Click any graphic or stamp to place it directly onto your wish card canvas.
                  </p>
                </div>

                {/* Search Bar */}
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-stone-400 pointer-events-none" />
                  <input
                    type="text"
                    placeholder="Search cakes, dogs, flowers, hearts, stars..."
                    value={stickerSearchQuery}
                    onChange={(e) => setStickerSearchQuery(e.target.value)}
                    className="w-full pl-8 pr-7 py-1.5 bg-stone-100/90 border border-stone-200 rounded-xl text-xs placeholder:text-stone-400 focus:outline-none focus:border-amber-400 focus:bg-white transition"
                  />
                  {stickerSearchQuery && (
                    <button
                      type="button"
                      onClick={() => setStickerSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 text-xs w-4 h-4 flex items-center justify-center rounded-full hover:bg-stone-200 cursor-pointer"
                    >
                      ×
                    </button>
                  )}
                </div>

                {/* Sticker Category Filter */}
                <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
                  {ASSET_CATEGORIES.map((cat) => {
                    const isSelected = stickerCategoryFilter === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setStickerCategoryFilter(cat.id)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold whitespace-nowrap transition cursor-pointer flex items-center gap-1 ${isSelected
                          ? 'bg-gradient-to-r from-amber-600 to-amber-700 text-white shadow-sm ring-1 ring-amber-400/50'
                          : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                          }`}
                      >
                        {cat.label}
                      </button>
                    );
                  })}
                </div>

                {/* Stickers Grid */}
                {(() => {
                  const query = stickerSearchQuery.trim().toLowerCase();
                  const filtered = STICKERS_GALLERY.filter((stk) => {
                    const matchesCategory = stickerCategoryFilter === 'all' || stk.category === stickerCategoryFilter;
                    const matchesSearch =
                      !query ||
                      stk.label.toLowerCase().includes(query) ||
                      stk.category.toLowerCase().includes(query) ||
                      (stk as any).tags?.some((t: string) => t.toLowerCase().includes(query));
                    return matchesCategory && matchesSearch;
                  });

                  if (filtered.length === 0) {
                    return (
                      <div className="p-6 text-center rounded-2xl bg-stone-50 border border-stone-200/80">
                        <Sparkles className="w-6 h-6 text-stone-300 mx-auto mb-2" />
                        <p className="text-xs font-bold text-stone-700">No graphics found</p>
                        <p className="text-[11px] text-stone-400 mt-1">
                          No items matching &ldquo;{stickerSearchQuery}&rdquo;. Try searching &ldquo;cake&rdquo;, &ldquo;dog&rdquo;, &ldquo;rose&rdquo;, &ldquo;ring&rdquo;, or &ldquo;coffee&rdquo;.
                        </p>
                        <button
                          type="button"
                          onClick={() => { setStickerSearchQuery(''); setStickerCategoryFilter('all'); }}
                          className="mt-3 px-3 py-1 rounded-lg bg-stone-200 hover:bg-stone-300 text-stone-700 text-xs font-medium cursor-pointer transition"
                        >
                          Reset Filters
                        </button>
                      </div>
                    );
                  }

                  return (
                    <div className="grid grid-cols-4 gap-2 max-h-[460px] overflow-y-auto pr-1">
                      {filtered.map((stk) => {
                        return (
                          <button
                            key={stk.id}
                            type="button"
                            onClick={() => handleAddSticker(stk.emoji)}
                            className="p-2.5 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 hover:scale-105 cursor-pointer relative group bg-gradient-to-b from-stone-900 to-stone-950 border border-stone-800 hover:border-amber-400/80 hover:shadow-[0_0_14px_rgba(251,191,36,0.35)]"
                            title={stk.label}
                          >
                            <div className="w-8 h-8 flex items-center justify-center">
                              <EmojiImage
                                emoji={stk.emoji}
                                className="w-7 h-7 drop-shadow-[0_0_6px_rgba(251,191,36,0.3)]"
                              />
                            </div>
                            <span className="text-[9px] font-medium truncate max-w-full mt-1 text-center text-amber-100/90 group-hover:text-amber-300">
                              {stk.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  );
                })()}
              </div>
            )}

            {/* 5. PAPER & COLOR STYLE STUDIO TAB */}
            {activePanelTab === 'style' && (
              <ColorAndStyleStudio
                design={design}
                onChangeDesign={(updated) => setDesign(prev => ({ ...prev, ...updated }))}
                onUpdateDesign={setDesign}
                onUploadCustomImage={handlePictureUpload}
                onCustomImageUpload={handlePictureUpload}
                userPhotos={userUploadedPhotos}
              />
            )}

            {/* 6. SOUNDTRACK TAB */}
            {activePanelTab === 'audio' && (
              <div className="space-y-4 text-left">
                <div className="border-b border-stone-200 pb-2">
                  <h4 className="text-xs font-bold text-stone-900 uppercase font-mono tracking-wider flex items-center gap-1.5">
                    <Music size={14} className="text-amber-600" />
                    <span>Greeting Card Soundtrack</span>
                  </h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    This ambient melody plays harmoniously when the recipient opens your 3D digital envelope.
                  </p>
                </div>

                <div className="space-y-2">
                  {Object.entries(MELODIES).map(([id, melody]) => {
                    const isSelected = (design.musicTrack || 'birthday') === id;
                    const isPreviewing = previewingTrackId === id;

                    return (
                      <div
                        key={id}
                        className={`p-3.5 rounded-2xl border transition flex items-center justify-between gap-3 ${isSelected
                          ? 'bg-amber-50/80 border-amber-400 shadow-3xs'
                          : 'bg-stone-50/70 border-stone-200/80 hover:bg-white'
                          }`}
                      >
                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-stone-900 truncate">
                              {melody.title}
                            </span>
                            {isSelected && (
                              <span className="text-[10px] font-bold bg-amber-400 text-stone-950 px-2 py-0.5 rounded-md font-mono tracking-wide">
                                Active
                              </span>
                            )}
                          </div>
                          <div className="space-y-0.5">
                            <p className="text-[10px] font-bold text-amber-800 tracking-wide">
                              {melody.orchestration || 'Acoustic Chamber Ensemble'}
                            </p>
                            <p className="text-[10px] text-stone-500 font-medium truncate">
                              Instruments: {(melody.instruments || []).join(' • ')}
                            </p>
                            <span className="text-[9px] text-stone-400 block font-mono">
                              Tempo: {melody.bpm} BPM • Multi-Instrument Audio Synthesis
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <button
                            type="button"
                            onClick={() => {
                              if (isPreviewing) {
                                globalSynth.stop();
                                setPreviewingTrackId(null);
                              } else {
                                globalSynth.stop();
                                globalSynth.playMelody(id);
                                setPreviewingTrackId(id);
                              }
                            }}
                            className={`p-2 rounded-xl text-xs font-bold transition flex items-center justify-center cursor-pointer ${isPreviewing ? 'bg-amber-500 text-stone-950 shadow-3xs' : 'bg-stone-200 text-stone-700 hover:bg-stone-300'
                              }`}
                            title={isPreviewing ? "Stop audio preview" : "Listen to melody"}
                          >
                            {isPreviewing ? <Square size={13} /> : <Play size={13} className="ml-0.5" />}
                          </button>

                          <button
                            type="button"
                            onClick={() => setDesign({ ...design, musicTrack: id })}
                            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${isSelected
                              ? 'bg-stone-900 text-white'
                              : 'bg-white border border-stone-200 hover:bg-stone-100 text-stone-700'
                              }`}
                          >
                            {isSelected ? 'Selected' : 'Use'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 7. TEMPLATES TAB */}
            {activePanelTab === 'templates' && (
              <div className="space-y-4 text-left">
                <div className="border-b border-stone-200 pb-2">
                  <h4 className="text-xs font-bold text-stone-900 uppercase font-mono tracking-wider">
                    Instant Card Templates
                  </h4>
                  <p className="text-[11px] text-stone-500 mt-0.5">
                    Click any design to replace the canvas with a pre-configured template.
                  </p>
                </div>

                {/* Occasion filter */}
                <div className="flex gap-1 overflow-x-auto pb-1 scrollbar-none">
                  {[
                    'all',
                    'birthday',
                    'wedding',
                    'anniversary',
                    'thankyou',
                    'congratulations',
                    'goodluck',
                    'graduation',
                    'getwell',
                    'sympathy',
                    'holidays-christmas'
                  ].map(occ => (
                    <button
                      key={occ}
                      type="button"
                      onClick={() => setTemplateOccasionFilter(occ)}
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize whitespace-nowrap transition cursor-pointer ${templateOccasionFilter === occ ? 'bg-stone-900 text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                        }`}
                    >
                      {occ !== 'all' && (
                        <OccasionIcon id={occ} size={13} strokeWidth={1.6} className="shrink-0 pointer-events-none select-none opacity-80" />
                      )}
                      <span>{occ === 'all' ? 'All Occasions' : occ}</span>
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-2 gap-3 max-h-[460px] overflow-y-auto pr-1">
                  {filteredTemplates.map(tpl => (
                    <div
                      key={tpl.id}
                      className="group bg-white border border-stone-200/90 rounded-2xl overflow-hidden hover:shadow-md hover:border-amber-400 transition"
                    >
                      <div
                        onClick={() => {
                          const copy = JSON.parse(JSON.stringify(tpl.design));
                          copy.aspectRatio = copy.aspectRatio || 'portrait';
                          setDesign(copy, true);
                          setSelectedElementId(null);
                          setActivePanelTab('inspector');
                        }}
                        className="cursor-pointer"
                        title="Click to apply complete template"
                      >
                        <CardTemplatePreview
                          title={tpl.title}
                          templateId={tpl.id}
                          headline={tpl.headline}
                          message={tpl.defaultMessage}
                          image={tpl.image}
                          design={tpl.design}
                          fullPreview={true}
                          showTitleOverlay={false}
                          className="rounded-none border-0 shadow-none hover:shadow-none"
                        />
                      </div>
                      <div className="p-2.5 space-y-1.5 border-t border-stone-100">
                        <div className="flex justify-between items-center text-[10px]">
                          <span className="font-mono font-bold text-amber-900">
                            No. {String(filteredTemplates.indexOf(tpl) + 1).padStart(2, '0')}
                          </span>
                          <span className="text-stone-400 capitalize">{tpl.occasion}</span>
                        </div>
                        <span className="text-xs font-bold text-stone-900 block truncate group-hover:text-amber-800 transition">{tpl.title}</span>

                        <div className="flex gap-1 pt-1">
                          {tpl.design?.backgroundImage && (
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setDesign(prev => ({
                                  ...prev,
                                  backgroundImage: tpl.design.backgroundImage,
                                  backgroundImageOpacity: tpl.design.backgroundImageOpacity ?? 85,
                                  backgroundImageBlur: tpl.design.backgroundImageBlur ?? 0,
                                  backgroundImageBrightness: 100,
                                  backgroundImageContrast: 100,
                                  backgroundImageFit: 'cover',
                                  backgroundGradient: undefined
                                }));
                              }}
                              className={`flex-1 py-1.5 px-2 rounded-xl text-[10px] font-bold transition flex items-center justify-center gap-1 cursor-pointer border ${design.backgroundImage === tpl.design.backgroundImage
                                ? 'bg-amber-400 text-stone-950 border-amber-500 shadow-2xs'
                                : 'bg-stone-50 hover:bg-amber-50 text-stone-700 hover:text-amber-900 border-stone-200'
                                }`}
                              title="Keep custom messages & stickers, only apply this template backdrop"
                            >
                              <LayoutTemplate size={10} />
                              <span>{design.backgroundImage === tpl.design.backgroundImage ? 'Active Backdrop' : 'Use Background'}</span>
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => {
                              const copy = JSON.parse(JSON.stringify(tpl.design));
                              copy.aspectRatio = 'portrait';
                              setDesign(copy, true);
                              setSelectedElementId(null);
                              setActivePanelTab('inspector');
                            }}
                            className="flex-1 py-1.5 px-2 rounded-xl text-[10px] font-bold transition bg-stone-900 hover:bg-stone-800 text-white flex items-center justify-center gap-1 cursor-pointer shadow-3xs"
                            title="Load full template with pre-configured layout"
                          >
                            <span>Load All</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        </aside>

      </div>

      {/* MODALS */}
      {/* 1. Camera Snapshot Modal */}
      <CameraSnapModal
        isOpen={isCameraModalOpen}
        onClose={() => setIsCameraModalOpen(false)}
        onCapture={handleCameraCapture}
      />

      {/* 2. Image Crop Modal */}
      {croppingImageEl && croppingImageEl.src && (
        <CropImageModal
          imageSrc={croppingImageEl.src}
          isOpen={true}
          onClose={() => setCroppingImageEl(null)}
          onApplyCrop={handleApplyCrop}
        />
      )}

      {/* 3. Share URL Modal */}
      {shareConfig && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 border border-stone-200 text-left">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-stone-900 font-serif flex items-center gap-2">
                <Send size={15} className="text-amber-600" />
                <span>Card Ready to Share!</span>
              </span>
              <button
                type="button"
                onClick={() => setShareConfig(null)}
                className="text-stone-400 hover:text-stone-900 p-1 rounded-lg"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-stone-600 leading-relaxed">
              Anyone with this private link can view your greeting card with interactive folding envelope physics and music.
            </p>

            {shareConfig.ogImageUrl && (
              <div className="rounded-2xl overflow-hidden border border-stone-200 bg-stone-50 shadow-2xs">
                <img
                  src={shareConfig.ogImageUrl}
                  alt="Social link preview card"
                  className="w-full h-auto block object-cover aspect-[1200/630]"
                />
                <div className="px-3 py-1.5 bg-white border-t border-stone-100 flex items-center justify-between text-[10px] text-stone-500">
                  <span className="font-semibold text-stone-700 truncate">WhatsApp / iMessage Link Preview</span>
                  <span className="font-mono text-stone-400">preciouswishes.com</span>
                </div>
              </div>
            )}

            <div className="flex items-center gap-2 bg-stone-50 p-2 rounded-xl border border-stone-200">
              <input
                type="text"
                readOnly
                value={shareConfig.url}
                onClick={(e) => (e.target as HTMLInputElement).select()}
                className="flex-1 bg-transparent text-xs text-stone-800 font-mono outline-none px-2 select-all"
              />
              <button
                type="button"
                onClick={async () => {
                  try {
                    await navigator.clipboard.writeText(shareConfig.url);
                    setShareConfig({ ...shareConfig, copied: true });
                  } catch { }
                }}
                className="px-3 py-1.5 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-xs font-bold cursor-pointer transition shadow-3xs shrink-0 flex items-center gap-1 active:scale-95"
              >
                {shareConfig.copied ? (
                  <>
                    <Check size={12} className="text-emerald-400" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <span>Copy Link</span>
                )}
              </button>
            </div>

            {/* Quick Share Targets (WhatsApp, Email, Native Device Apps) */}
            <div className="flex items-center gap-1.5 pt-1">
              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await navigator.share({
                        title: `PreciousWishes • ${currentOccasionObj.label} Card`,
                        text: `✨ I made a personalized ${currentOccasionObj.label.toLowerCase()} card for you on PreciousWishes! Tap to unwrap your 3D envelope & music:`,
                        url: shareConfig.url
                      });
                    } catch {
                      // ignore cancelled share
                    }
                  }}
                  className="flex-1 py-2 px-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-900 text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer border border-stone-200 active:scale-95"
                  title="Share to device apps"
                >
                  <Send size={11} className="text-amber-600" />
                  <span>Share Apps</span>
                </button>
              )}
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`✨ I sent you a personalized card on PreciousWishes!\nTap to open your 3D envelope & music: ${shareConfig.url}`)}`}
                target="_blank"
                rel="noreferrer"
                className="flex-1 py-2 px-2.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer border border-emerald-200 active:scale-95 text-center"
              >
                <span>WhatsApp</span>
              </a>
              <a
                href={`mailto:?subject=${encodeURIComponent(`Special Greeting Card for You`)}&body=${encodeURIComponent(`I made a personalized greeting card for you on PreciousWishes! View it here: ${shareConfig.url}`)}`}
                className="flex-1 py-2 px-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer border border-stone-200 active:scale-95 text-center"
              >
                <span>Email</span>
              </a>
            </div>

            <div className="flex justify-end gap-2 pt-2 border-t border-stone-100">
              <a
                href={shareConfig.url}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-3xs active:scale-95"
              >
                <ExternalLink size={13} />
                <span>Open in 3D Viewer</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 4. Download Preview Modal */}
      {downloadModalUrl && downloadMeta && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 max-w-lg w-full shadow-2xl space-y-4 border border-stone-200 text-left">
            <div className="flex items-center justify-between">
              <span className="text-sm font-bold text-stone-900 font-serif flex items-center gap-2">
                <Check size={16} className="text-emerald-600" />
                <span>Card Export Generated!</span>
              </span>
              <button
                type="button"
                onClick={() => {
                  setDownloadModalUrl(null);
                  setDownloadMeta(null);
                }}
                className="text-stone-400 hover:text-stone-900 p-1 rounded-lg"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex items-center gap-1.5 p-1 bg-stone-100 rounded-xl">
              {[
                { id: 'fold' as const, label: 'Full 2-Page Fold Spread' },
                { id: 'cover' as const, label: 'Front Cover Only' },
                { id: 'flat' as const, label: 'Inside Card Only' }
              ].map(item => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => executeDownloadImage(item.id)}
                  disabled={isExportingImage}
                  className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition cursor-pointer text-center ${downloadExportMode === item.id
                    ? 'bg-white text-stone-900 shadow-2xs border border-stone-200'
                    : 'text-stone-600 hover:text-stone-900'
                    }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="rounded-2xl overflow-hidden border border-stone-200 max-h-72 flex items-center justify-center bg-stone-100 p-2">
              <img
                src={downloadModalUrl}
                alt="PreciousWishes greeting card design preview"
                width={downloadMeta?.width || 600}
                height={downloadMeta?.height || 450}
                loading="lazy"
                decoding="async"
                className="max-h-64 object-contain rounded-lg shadow-md"
              />
            </div>

            <div className="text-[11px] text-stone-500 font-mono space-y-0.5">
              <span>Resolution: {downloadMeta.width} × {downloadMeta.height} px • Exact {downloadMeta.ratioLabel} HD PNG</span>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <a
                href={downloadModalUrl}
                download={downloadMeta.filename}
                className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-3xs"
              >
                <Download size={13} />
                <span>Download PNG Again</span>
              </a>
            </div>
          </div>
        </div>
      )}

      {/* 5. Custom Alert Notice Modal */}
      {customAlert && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/60 backdrop-blur-xs p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl space-y-3 border border-stone-200 text-left">
            <h4 className="text-sm font-bold text-stone-900 font-serif">
              {customAlert.title || 'Notice'}
            </h4>
            <p className="text-xs text-stone-600 leading-relaxed">
              {customAlert.message}
            </p>
            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setCustomAlert(null)}
                className="px-4 py-2 bg-stone-900 text-white rounded-xl text-xs font-bold cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
