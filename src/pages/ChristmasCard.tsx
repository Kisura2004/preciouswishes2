import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import {
  Send,
  Copy,
  Check,
  Volume2,
  VolumeX,
  RotateCcw,
  Share2,
  Gift,
  CheckCircle2,
  QrCode,
  X,
  Type,
  Palette,
  MessageSquare,
  ChevronLeft,
  BookOpen,
  ArrowRight
} from 'lucide-react';
import { createShortCard, fetchCardBySlug } from '../lib/cardApi';
import type { StoredCardRecord } from '../types';
import { globalSynth } from '../utils/audioSynth';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { useSiteConfig, getResolvedFestivalYear } from '../context/SiteConfigContext';
import { SnowfallAnimationLayer } from '../components/ChristmasAssets';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';
import AdSenseBanner from '../components/AdSenseBanner';

export interface ChristmasThemeOption {
  id: string;
  name: string;
  subtitle: string;
  cardBg: string;
  borderColor: string;
  glowGradient: string;
  accentText: string;
  tagline: string;
  defaultMessage: string;
  imageSrc: string;
  assetAlt: string;
}

export const CHRISTMAS_THEMES: ChristmasThemeOption[] = [
  {
    id: 'theme_santa_cheer',
    name: "Santa's Holiday Cheer",
    subtitle: 'Warm Velvet & North Pole Joy',
    cardBg: 'from-[#2e0909] via-[#1c0505] to-[#0c0202]',
    borderColor: 'border-red-400/80',
    glowGradient: 'from-red-600 via-rose-500 to-amber-500',
    accentText: '#fecaca',
    tagline: 'Delivering Warmth & Belly Laughs',
    defaultMessage: 'May your Christmas be wrapped in warmth, filled with belly laughs, and blessed with joyful holiday surprises from Santa! Wishing you and your loved ones the merriest holiday season!',
    imageSrc: '/assets/christmas/santa_claus.png',
    assetAlt: 'Jolly Santa Claus'
  },
  {
    id: 'theme_rudolph_light',
    name: 'Rudolph & Golden Light',
    subtitle: 'Gentle Magic & Guided Hope',
    cardBg: 'from-[#072418] via-[#04160e] to-[#020b07]',
    borderColor: 'border-emerald-400/80',
    glowGradient: 'from-emerald-600 via-amber-500 to-teal-500',
    accentText: '#a7f3d0',
    tagline: 'A Bright Beacon of Wonder',
    defaultMessage: 'Like Rudolph’s bright beacon through a snowy winter night, may hope, wonder, and endless joy illuminate your path this Christmas. Sending you the warmest holiday hugs!',
    imageSrc: '/assets/christmas/reindeer_rudolph.png',
    assetAlt: 'Rudolph the Reindeer'
  },
  {
    id: 'theme_evergreen_pines',
    name: 'Evergreen Tree & Star',
    subtitle: 'Peaceful Pines & Bethlehem Light',
    cardBg: 'from-[#041a2f] via-[#02101e] to-[#010810]',
    borderColor: 'border-amber-400/80',
    glowGradient: 'from-amber-500 via-yellow-400 to-emerald-600',
    accentText: '#fef08a',
    tagline: 'Serene Peace & Eternal Hope',
    defaultMessage: 'May the evergreen spirit of Christmas bring serene peace to your heart, quiet joy to your soul, and radiant holiday light to every corner of your home. Merry Christmas!',
    imageSrc: '/assets/christmas/christmas_tree.png',
    assetAlt: 'Evergreen Christmas Tree'
  },
  {
    id: 'theme_jingle_hearth',
    name: 'Jingle Bells & Cozy Hearth',
    subtitle: 'Crackling Fires & Warm Cider',
    cardBg: 'from-[#2a1303] via-[#1a0a02] to-[#0a0401]',
    borderColor: 'border-amber-400/80',
    glowGradient: 'from-amber-600 via-orange-500 to-yellow-500',
    accentText: '#fed7aa',
    tagline: 'Warm Fires & Cherished Moments',
    defaultMessage: 'Hear the holiday bells ring in health, sweet comfort, and togetherness! Here is to crackling fireplaces, warm drinks, and treasured moments with those who mean the most.',
    imageSrc: '/assets/christmas/golden_bells.png',
    assetAlt: 'Golden Jingle Bells'
  }
];

const MESSAGE_PRESETS = [
  {
    id: 'warm_family',
    title: 'Family',
    text: 'May the peace and blessings of Christmas fill your home with radiant joy, laughter around the hearth, and cherished moments with everyone you love.'
  },
  {
    id: 'dear_friend',
    title: 'Friend',
    text: 'You are one of the greatest gifts in my life. Thank you for your kindness, laughter, and friendship. Wishing you the warmest, coziest Christmas ever!'
  },
  {
    id: 'romantic_love',
    title: 'Sweetheart',
    text: 'Christmas is so much more magical having you by my side. Here is to sweet moments together, shared laughter, and a holiday season filled with all my love.'
  },
  {
    id: 'peaceful_wonder',
    title: 'Peace',
    text: 'May the quiet peace and joyful wonder of this season bless your spirit, bring comfort to your heart, and light up all your tomorrows. Merry Christmas!'
  }
];

type StudioTab = 'names' | 'artwork' | 'message';

export default function ChristmasCard({ initialCard }: { initialCard?: StoredCardRecord } = {}) {
  const [searchParams] = useSearchParams();
  const { siteConfig } = useSiteConfig();
  const festivalYear = getResolvedFestivalYear(siteConfig.features?.festivalYear);

  const { wishId: paramWishId } = useParams<{ wishId?: string }>();
  const wishIdFromUrl = paramWishId || searchParams.get('id');
  const nameFromUrl = searchParams.get('from');
  const recipientFromUrl = searchParams.get('to');
  const msgFromUrl = searchParams.get('msg');
  const themeFromUrl = searchParams.get('theme');

  const [loadedWish, setLoadedWish] = useState<{
    senderName?: string;
    recipientName?: string;
    customMessage?: string;
    themeId?: string;
  } | null>(() =>
    initialCard
      ? {
        senderName: initialCard.senderName || initialCard.payload?.senderName,
        recipientName: initialCard.recipientName || initialCard.payload?.recipientName,
        customMessage: initialCard.message || initialCard.payload?.customMessage,
        themeId: initialCard.themeId || initialCard.payload?.themeId,
      }
      : null
  );

  // Receiver Mode Detection: If landing on URL with sender & recipient or short card ID, start directly in unbox mode
  const isReceiverMode = Boolean(initialCard || (nameFromUrl && recipientFromUrl) || wishIdFromUrl);

  // Editor Canvas Mode: 'flat' (live card canvas) or '3D' (envelope unboxing simulation)
  const [canvasMode, setCanvasMode] = useState<'flat' | '3D'>(() => isReceiverMode ? '3D' : 'flat');
  const [activeTab, setActiveTab] = useState<StudioTab>('names');

  // Creator state
  const [senderName, setSenderName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [selectedThemeId, setSelectedThemeId] = useState<string>('theme_santa_cheer');
  const [customMessage, setCustomMessage] = useState<string>(CHRISTMAS_THEMES[0].defaultMessage);

  // Link generation & modal state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [shareSaveWarning, setShareSaveWarning] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);

  // Audio & Animation states
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!wishIdFromUrl || initialCard) return;
    fetchCardBySlug(wishIdFromUrl).then((card) => {
      if (card) {
        setLoadedWish({
          senderName: card.senderName || card.payload?.senderName,
          recipientName: card.recipientName || card.payload?.recipientName,
          customMessage: card.message || card.payload?.customMessage,
          themeId: card.themeId || card.payload?.themeId,
        });
      }
    }).catch(() => { });
  }, [wishIdFromUrl, initialCard]);

  const activeTheme = CHRISTMAS_THEMES.find(t => t.id === (loadedWish?.themeId || themeFromUrl || selectedThemeId)) || CHRISTMAS_THEMES[0];
  const activeRecipient = loadedWish?.recipientName || recipientFromUrl || recipientName.trim() || 'Someone Special';
  const activeSender = loadedWish?.senderName || nameFromUrl || senderName.trim() || 'A Dear Friend';
  const activeMessage = loadedWish?.customMessage || msgFromUrl || customMessage;

  // SEO Metadata
  useDocumentMetadata({
    title: isReceiverMode
      ? (activeRecipient && activeRecipient !== 'Someone Special'
        ? `A special card for ${activeRecipient}${activeSender && activeSender !== 'A Dear Friend' ? ` from ${activeSender}` : ''}`
        : activeSender && activeSender !== 'A Dear Friend'
          ? `You received a 3D musical card from ${activeSender}`
          : `A special card just for you`)
      : `Christmas Card Maker Online: Quick Heartfelt 3D Holiday Wishes (${festivalYear})`,
    description: isReceiverMode
      ? 'Tap to break the wax seal and open your animated greeting card.'
      : `Create handcrafted Christmas cards with Santa, reindeer, evergreen pines, and jingle bells. Features gentle snowfall, 3D envelope unboxing, and instant private shareable links. 100% free with zero sign-up.`,
    keywords: 'christmas card maker, free christmas wishes, merry christmas ecard, send christmas card online, santa claus wish, reindeer greeting card, holiday 3d envelope with music, free xmas card generator',
    ogImage: initialCard
      ? `https://preciouswishes.com/api/og?slug=${encodeURIComponent(initialCard.slug)}&r=${encodeURIComponent(activeRecipient)}&s=${encodeURIComponent(activeSender)}&occ=christmas`
      : 'https://preciouswishes.com/og-envelope.png',
    canonicalUrl: isReceiverMode ? undefined : 'https://preciouswishes.com/christmas',
    noindex: isReceiverMode
  });

  // Audio cleanup on unmount
  useEffect(() => {
    return () => {
      globalSynth.stop();
    };
  }, []);

  // Play gentle holiday bells and music when opening envelope
  const handleOpenEnvelope = () => {
    setEnvelopeOpened(true);
    if (soundEnabled) {
      try {
        globalSynth.playCheerChime();
        globalSynth.playMelody('christmas', 'chime');
      } catch { }
    }
  };

  const handleReplayEnvelope = () => {
    setEnvelopeOpened(false);
    globalSynth.stop();
  };

  const toggleSound = () => {
    if (soundEnabled) {
      globalSynth.stop();
      setSoundEnabled(false);
    } else {
      try {
        globalSynth.playMelody('christmas', 'chime');
      } catch { }
      setSoundEnabled(true);
    }
  };

  const handleGenerateLink = async () => {
    setIsGenerating(true);
    const cleanSender = senderName.trim() || 'A Dear Friend';
    const cleanRecipient = recipientName.trim() || 'Someone Special';
    const cleanMsg = customMessage.trim() || activeTheme.defaultMessage;

    const result = await createShortCard({
      cardType: 'christmas',
      recipientName: cleanRecipient,
      senderName: cleanSender,
      title: activeTheme.name,
      message: cleanMsg,
      occasion: 'christmas',
      themeId: selectedThemeId,
      payload: {
        senderName: cleanSender,
        recipientName: cleanRecipient,
        customMessage: cleanMsg,
        themeId: selectedThemeId,
        theme: 'christmas',
        occasion: 'christmas',
      },
    });

    const fullUrl = result.url;
    setGeneratedLink(fullUrl);
    setShareSaveWarning(!result.savedRemotely);
    setIsGenerating(false);
    setShowShareModal(true);

    if (result.savedRemotely && navigator.clipboard) {
      navigator.clipboard.writeText(fullUrl).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 3000);
      }).catch(() => { });
    }
  };

  const handleNativeShare = async () => {
    if (!generatedLink) return;
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: `Christmas Wish for ${activeRecipient}`,
          text: `${activeSender} sent you a personalized 3D Christmas card on PreciousWishes!`,
          url: generatedLink,
        });
        return;
      } catch {
        // Fallback cleanly to clipboard copy
      }
    }
    handleCopyLink();
  };

  const handleCopyLink = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    }).catch(() => { });
  };

  const handleApplyPreset = (preset: typeof MESSAGE_PRESETS[0]) => {
    setCustomMessage(preset.text);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col bg-[#070b12] text-stone-100 font-sans select-none overflow-hidden relative">

      {/* Snowfall Animation Canvas Layer */}
      <SnowfallAnimationLayer intensity="medium" className="fixed inset-0 pointer-events-none z-10" />

      {/* Ambient Radial Holiday Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(220,38,38,0.18)_0%,transparent_60%),radial-gradient(ellipse_at_80%_80%,rgba(5,150,105,0.15)_0%,transparent_60%)]" />

      {/* ======================================================== */}
      {/* 1. TOP STUDIO CANVAS HEADER TOOLBAR                      */}
      {/* ======================================================== */}
      <header className="px-4 py-2.5 bg-stone-900/90 backdrop-blur-md border-b border-stone-800 flex items-center justify-between text-xs z-30 shrink-0 gap-3">
        {/* Left: Studio Identity & Back Link */}
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-stone-400 hover:text-white transition group py-1"
            title="Return to Home"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="hidden sm:inline font-medium">Home</span>
          </Link>
          <div className="h-4 w-px bg-stone-800 hidden sm:block" />
          <div className="flex items-center gap-2">
            <span className="font-serif font-bold text-sm tracking-tight text-white">
              Christmas Card Studio
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full bg-red-950/80 text-red-300 border border-red-500/30 font-semibold hidden md:inline">
              Special Event
            </span>
          </div>
        </div>

        {/* Center: Canvas View Mode Switcher (Flat vs 3D) */}
        <div className="flex items-center bg-stone-950 p-1 rounded-xl border border-stone-800 shadow-inner">
          <button
            type="button"
            onClick={() => {
              setCanvasMode('flat');
              if (envelopeOpened) setEnvelopeOpened(false);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${canvasMode === 'flat'
              ? 'bg-amber-400 text-stone-950 shadow-xs'
              : 'text-stone-400 hover:text-white'
              }`}
          >
            <Palette size={13} />
            <span>Live Canvas</span>
          </button>
          <button
            type="button"
            onClick={() => setCanvasMode('3D')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${canvasMode === '3D'
              ? 'bg-amber-400 text-stone-950 shadow-xs'
              : 'text-stone-400 hover:text-white'
              }`}
          >
            <Gift size={13} />
            <span>3D Envelope</span>
          </button>
        </div>

        {/* Right: Audio Toggle & Quick Share CTA */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            className={`p-2 rounded-xl border transition cursor-pointer shadow-xs ${soundEnabled
              ? 'bg-stone-800 border-amber-500/30 text-amber-300 hover:text-white'
              : 'bg-stone-950 border-stone-800 text-stone-500 hover:text-stone-300'
              }`}
            title={soundEnabled ? 'Mute Holiday Audio' : 'Unmute Holiday Audio'}
            aria-label="Toggle Sound"
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {!isReceiverMode && (
            <button
              type="button"
              onClick={handleGenerateLink}
              disabled={isGenerating}
              className="px-3.5 sm:px-4 py-1.5 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer shrink-0"
            >
              <Send size={13} />
              <span>Share Wish</span>
            </button>
          )}
        </div>
      </header>

      {/* ======================================================== */}
      {/* 2. MAIN WORKSPACE BODY (CANVAS CENTER, CONTROLS SIDEBAR)  */}
      {/* ======================================================== */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 relative z-20 overflow-hidden">

        {/* ---------------------------------------------------- */}
        {/* A. CANVAS STAGE (HERO CENTER)                        */}
        {/* ---------------------------------------------------- */}
        <main className="flex-1 flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto relative">

          {canvasMode === 'flat' ? (
            /* FLAT LIVE CANVAS: Interactive Master Card Display */
            <div
              ref={cardRef}
              className="w-full max-w-md my-auto animate-fadeIn"
            >
              <div className={`relative w-full rounded-3xl bg-gradient-to-b ${activeTheme.cardBg} border-2 ${activeTheme.borderColor} p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.8)] space-y-5 text-center overflow-hidden transition-all duration-500`}>

                {/* Aura Glow */}
                <div className={`absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-gradient-to-b ${activeTheme.glowGradient} rounded-full blur-3xl opacity-35 pointer-events-none`} />

                {/* Card Header */}
                <div className="relative z-10 space-y-1 border-b border-white/10 pb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold block">
                    Christmas Greeting
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-serif text-white tracking-tight drop-shadow-md">
                    Merry Christmas, <span style={{ color: activeTheme.accentText }}>{activeRecipient}</span>!
                  </h2>
                </div>

                {/* Handcrafted Graphic Artwork */}
                <div className="relative z-10 flex flex-col items-center justify-center py-2">
                  <img
                    src={activeTheme.imageSrc}
                    alt={activeTheme.assetAlt}
                    width={140}
                    height={140}
                    className="w-28 sm:w-32 h-28 sm:h-32 object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)] transform hover:scale-105 transition-transform duration-300 select-none"
                  />
                  <span className="text-[11px] font-mono tracking-widest text-stone-300 uppercase font-semibold mt-2">
                    {activeTheme.tagline}
                  </span>
                </div>

                {/* Message Body */}
                <div className="relative z-10 px-4 py-3.5 rounded-2xl bg-black/40 backdrop-blur-xs border border-white/10 text-stone-200 font-serif text-sm sm:text-base leading-relaxed italic shadow-inner">
                  "{activeMessage}"
                </div>

                {/* Sender Signature */}
                <div className="relative z-10 pt-1 text-center">
                  <span className="text-[10px] font-mono text-stone-300 uppercase tracking-widest block">With Warmest Love From</span>
                  <span className="text-base font-serif italic text-amber-200 font-bold">
                    {activeSender}
                  </span>
                </div>

                {/* Footer Seal */}
                <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-stone-400 font-mono">
                  <span>PreciousWishes</span>
                  <span className="text-amber-400 font-semibold">{festivalYear}</span>
                </div>
              </div>
            </div>
          ) : (
            /* 3D ENVELOPE UNBOXING SIMULATION */
            <div className="w-full max-w-md my-auto text-center space-y-6 animate-fadeIn">
              {!envelopeOpened ? (
                /* Closed 3D Envelope */
                <div className="space-y-4">
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full bg-red-950/80 text-red-200 border border-red-500/40 font-semibold inline-block">
                      Holiday Keepsake
                    </span>
                    <h2 className="text-2xl font-serif text-white font-normal drop-shadow-md">
                      A Christmas Wish For You
                    </h2>
                    <p className="text-xs text-stone-400 font-light">
                      Sent with love from <span className="font-semibold text-amber-300">{activeSender}</span>
                    </p>
                  </div>

                  <div
                    onClick={handleOpenEnvelope}
                    className="group relative w-full aspect-[4/3] rounded-3xl bg-gradient-to-br from-red-900 via-rose-950 to-stone-950 border-2 border-amber-400/60 shadow-[0_20px_50px_rgba(220,38,38,0.3)] hover:shadow-[0_25px_60px_rgba(251,191,36,0.4)] transition-all duration-500 cursor-pointer flex flex-col items-center justify-center p-6 overflow-hidden transform hover:-translate-y-1"
                  >
                    <div className="absolute inset-0 border-t-[3px] border-amber-400/40 pointer-events-none" />
                    <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                      <line x1="0" y1="0" x2="50%" y2="50%" stroke="#fbbf24" strokeWidth="1" />
                      <line x1="100%" y1="0" x2="50%" y2="50%" stroke="#fbbf24" strokeWidth="1" />
                    </svg>

                    {/* Recipient Tag */}
                    <div className="relative z-10 px-5 py-2 rounded-2xl bg-black/40 backdrop-blur-md border border-amber-400/40 shadow-inner mb-4">
                      <span className="text-xs font-serif italic text-amber-200">
                        To Dearest: <strong className="font-bold text-white not-italic">{activeRecipient}</strong>
                      </span>
                    </div>

                    {/* Wax Seal Button */}
                    <div className="relative z-10 group-hover:scale-110 transition-transform duration-300 flex flex-col items-center gap-2">
                      <div className="h-16 w-16 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 shadow-[0_0_24px_rgba(251,191,36,0.8)] border-2 border-yellow-200 flex items-center justify-center text-stone-950 p-2.5 overflow-hidden">
                        <img
                          src="/assets/christmas/golden_bells.webp"
                          alt="Wax Seal Bells"
                          width={44}
                          height={44}
                          className="w-11 h-11 object-contain drop-shadow-sm select-none"
                        />
                      </div>
                      <span className="text-[11px] font-mono uppercase tracking-widest text-amber-300 font-bold animate-pulse">
                        Tap to Open Card
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Revealed Card inside 3D simulation */
                <div className="space-y-4 animate-fadeIn">
                  <div className={`relative w-full rounded-3xl bg-gradient-to-b ${activeTheme.cardBg} border-2 ${activeTheme.borderColor} p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] space-y-5 text-center overflow-hidden`}>

                    <div className={`absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-gradient-to-b ${activeTheme.glowGradient} rounded-full blur-3xl opacity-35 pointer-events-none`} />

                    <div className="relative z-10 space-y-1 border-b border-white/10 pb-3">
                      <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold block">
                        Christmas Greeting
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-serif text-white tracking-tight drop-shadow-md">
                        Merry Christmas, <span style={{ color: activeTheme.accentText }}>{activeRecipient}</span>!
                      </h2>
                    </div>

                    <div className="relative z-10 flex flex-col items-center justify-center py-2">
                      <img
                        src={activeTheme.imageSrc}
                        alt={activeTheme.assetAlt}
                        width={140}
                        height={140}
                        className="w-28 sm:w-32 h-28 sm:h-32 object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.6)] select-none"
                      />
                      <span className="text-[11px] font-mono tracking-widest text-stone-300 uppercase font-semibold mt-2">
                        {activeTheme.tagline}
                      </span>
                    </div>

                    <div className="relative z-10 px-4 py-3.5 rounded-2xl bg-black/40 backdrop-blur-xs border border-white/10 text-stone-200 font-serif text-sm sm:text-base leading-relaxed italic shadow-inner">
                      "{activeMessage}"
                    </div>

                    <div className="relative z-10 pt-1 text-center">
                      <span className="text-[10px] font-mono text-stone-300 uppercase tracking-widest block">With Warmest Love From</span>
                      <span className="text-base font-serif italic text-amber-200 font-bold">
                        {activeSender}
                      </span>
                    </div>

                    <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-stone-400 font-mono">
                      <span>PreciousWishes</span>
                      <span className="text-amber-400 font-semibold">{festivalYear}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={handleReplayEnvelope}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-white text-xs font-semibold transition cursor-pointer"
                    >
                      <RotateCcw size={13} />
                      <span>Replay Unwrap</span>
                    </button>

                    {isReceiverMode && (
                      <Link
                        to="/christmas"
                        className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white text-xs font-bold transition shadow-md hover:scale-105 active:scale-95 cursor-pointer"
                      >
                        <Gift size={13} />
                        <span>Send a Wish Back</span>
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>
          )}

        </main>

        {/* ---------------------------------------------------- */}
        {/* B. STUDIO CONTROLS SIDEBAR (DEDICATED TOOLS PANEL)   */}
        {/* ---------------------------------------------------- */}
        {!isReceiverMode && (
          <aside
            aria-label="Studio customization tools"
            className="w-full lg:w-[380px] xl:w-[420px] bg-stone-900/95 backdrop-blur-md border-t lg:border-t-0 lg:border-l border-stone-800 flex flex-col shrink-0 z-30"
          >
            {/* Control Tabs */}
            <div className="px-3 pt-3 border-b border-stone-800 bg-stone-950/60 shrink-0">
              <div className="flex gap-1.5 pb-2.5">
                {[
                  { id: 'names' as StudioTab, label: 'To & From', icon: Type },
                  { id: 'artwork' as StudioTab, label: 'Artwork', icon: Palette },
                  { id: 'message' as StudioTab, label: 'Message', icon: MessageSquare }
                ].map((tab) => {
                  const isActive = activeTab === tab.id;
                  const Icon = tab.icon;

                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl text-xs font-bold transition cursor-pointer ${isActive
                        ? 'bg-amber-400 text-stone-950 shadow-xs'
                        : 'bg-stone-900 border border-stone-800 text-stone-400 hover:text-white hover:bg-stone-850'
                        }`}
                    >
                      <Icon size={13} />
                      <span>{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Tab Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 max-h-[420px] lg:max-h-none">

              {/* TAB 1: NAMES (RECIPIENT & SENDER) */}
              {activeTab === 'names' && (
                <div className="space-y-4 animate-fadeIn">
                  <div className="space-y-1 text-left">
                    <label htmlFor="christmas-recipient" className="text-xs font-bold text-stone-300">
                      Who is this Christmas card for? (Recipient)
                    </label>
                    <input
                      id="christmas-recipient"
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="e.g. Grandma, My Love, Alex..."
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs placeholder-stone-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
                    />
                  </div>

                  <div className="space-y-1 text-left">
                    <label htmlFor="christmas-sender" className="text-xs font-bold text-stone-300">
                      Who is sending this wish? (Your Name)
                    </label>
                    <input
                      id="christmas-sender"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Aunt Sarah, The Miller Family..."
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs placeholder-stone-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
                    />
                  </div>

                  <div className="p-3.5 rounded-xl bg-stone-950/70 border border-stone-800 text-stone-400 text-[11px] leading-relaxed">
                    Changes appear live on the canvas. Next, pick a festive artwork atmosphere or customize your personal sentiment.
                  </div>
                </div>
              )}

              {/* TAB 2: ARTWORK THEME SELECTOR */}
              {activeTab === 'artwork' && (
                <div className="space-y-3 animate-fadeIn">
                  <span className="text-xs font-bold text-stone-300 block text-left">
                    Choose a Handcrafted Atmosphere
                  </span>

                  <div className="space-y-2.5">
                    {CHRISTMAS_THEMES.map((theme) => {
                      const isSelected = selectedThemeId === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => {
                            setSelectedThemeId(theme.id);
                            setCustomMessage(theme.defaultMessage);
                          }}
                          className={`w-full p-3 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex items-center gap-3.5 ${isSelected
                            ? 'bg-red-950/60 border-amber-400 shadow-md ring-1 ring-amber-400/40'
                            : 'bg-stone-950/70 border-stone-800 hover:border-stone-700 hover:bg-stone-950'
                            }`}
                        >
                          <div className="w-12 h-12 rounded-xl bg-black/50 border border-white/10 flex items-center justify-center shrink-0 p-1">
                            <img
                              src={theme.imageSrc}
                              alt={theme.name}
                              width={44}
                              height={44}
                              className="w-10 h-10 object-contain drop-shadow-sm select-none"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between">
                              <span className="text-xs font-bold text-white truncate">{theme.name}</span>
                              {isSelected && <CheckCircle2 size={15} className="text-amber-400 shrink-0 ml-1" />}
                            </div>
                            <span className="text-[11px] text-stone-400 font-light block truncate">{theme.subtitle}</span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* TAB 3: MESSAGE & SENTIMENT PRESETS */}
              {activeTab === 'message' && (
                <div className="space-y-3 animate-fadeIn text-left">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-stone-300">
                      Personal Greeting Message
                    </span>
                    <span className="text-[10px] font-mono text-stone-500">1-Click Presets</span>
                  </div>

                  {/* 1-Click Sentiment Pills */}
                  <div className="grid grid-cols-4 gap-1.5">
                    {MESSAGE_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleApplyPreset(preset)}
                        className="py-1.5 px-2 rounded-xl text-[11px] font-semibold bg-stone-950 border border-stone-800 hover:border-amber-400/60 text-stone-300 hover:text-white transition text-center truncate cursor-pointer active:scale-95"
                      >
                        {preset.title}
                      </button>
                    ))}
                  </div>

                  <textarea
                    id="christmas-custom-msg"
                    rows={4}
                    value={customMessage}
                    onChange={(e) => setCustomMessage(e.target.value)}
                    placeholder="Type your heartfelt holiday wishes here..."
                    className="w-full px-4 py-3 rounded-xl bg-stone-950 border border-stone-700 text-white text-xs placeholder-stone-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition resize-none leading-relaxed"
                  />
                </div>
              )}

            </div>

            {/* Bottom Panel Action: Generate Link CTA */}
            <div className="p-3.5 border-t border-stone-800 bg-stone-950/80">
              <button
                type="button"
                onClick={handleGenerateLink}
                disabled={isGenerating}
                className="w-full py-3 rounded-xl bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white text-xs font-bold uppercase tracking-wider shadow-lg hover:shadow-red-500/25 active:scale-98 transition cursor-pointer flex items-center justify-center gap-2"
              >
                <Send size={14} />
                <span>{isGenerating ? 'Packaging Wish...' : 'Create & Share Wish Link'}</span>
              </button>
            </div>
          </aside>
        )}

      </div>

      {/* ======================================================== */}
      {/* 3. CANVAS STATUS & ACTIONS BOTTOM BAR                    */}
      {/* ======================================================== */}
      <footer className="px-4 py-2 bg-stone-900 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400 z-30 shrink-0 gap-3">
        <div className="flex items-center gap-2 truncate">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <span className="truncate text-stone-300 font-medium">
            {canvasMode === 'flat' ? 'Live Canvas View' : '3D Envelope Unboxing'}
          </span>
          <span className="text-stone-600 hidden sm:inline">•</span>
          <span className="text-stone-400 hidden sm:inline">{activeTheme.name}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setCanvasMode(canvasMode === 'flat' ? '3D' : 'flat')}
            className="px-3 py-1 rounded-lg bg-stone-800 hover:bg-stone-750 text-stone-200 text-xs font-semibold transition cursor-pointer border border-stone-700/60"
          >
            {canvasMode === 'flat' ? 'Test 3D Envelope' : 'Return to Canvas'}
          </button>
        </div>
      </footer>

      {/* ======================================================== */}
      {/* 4. EDITORIAL HOLIDAY GUIDE & INTERNAL DIRECTORY          */}
      {/* ======================================================== */}
      {!isReceiverMode && (
        <section className="relative z-20 bg-[#faf8f5] text-stone-900 border-t border-stone-200 py-14 px-4 sm:px-6 lg:px-10 select-text">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 space-y-5 shadow-xs">
              <div className="flex items-center gap-2 text-red-700 text-xs font-mono font-bold uppercase tracking-widest">
                <BookOpen size={14} />
                <span>Holiday Correspondence Guide</span>
              </div>
              <h1 className="text-2xl sm:text-3xl font-serif text-stone-950 font-normal leading-tight">
                Crafting Meaningful Christmas Cards &amp; 3D Winter Keepsakes
              </h1>
              <p className="text-sm text-stone-600 font-light leading-relaxed">
                Ever since Sir Henry Cole commissioned the first printed Christmas card in London in 1843, sending seasonal greetings has served as an annual pause to reconnect with family, old friends, mentors, and neighbors separated by distance. Unlike hurried two-word group texts lost inside notification streams, an intentional digital holiday card with snowfall, sleigh bells, and a tactile 3D envelope creates a quiet moment of warmth when opened.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5">
                  <h2 className="text-sm font-serif font-bold text-stone-900">1. Recall a Shared Moment</h2>
                  <p className="text-xs text-stone-600 font-light leading-relaxed">
                    Mention one concrete memory from the past twelve months—a summer visit, a helpful phone call, or how much their kindness steadied your year.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5">
                  <h2 className="text-sm font-serif font-bold text-stone-900">2. Match Visual &amp; Musical Mood</h2>
                  <p className="text-xs text-stone-600 font-light leading-relaxed">
                    Pick Santa&apos;s Cheer for joyful family wishes, Rudolph &amp; Golden Light for long-distance encouragement, or Evergreen Pines for classic peaceful blessings.
                  </p>
                </div>
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-1.5">
                  <h2 className="text-sm font-serif font-bold text-stone-900">3. Short Links Open Anywhere</h2>
                  <p className="text-xs text-stone-600 font-light leading-relaxed">
                    Click Share Wish to copy a concise `/c/` link that displays a rich preview in WhatsApp, iMessage, SMS, and email with zero app downloads or sign-ups.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 pt-2 text-xs font-bold">
                <Link
                  to="/blog/christmas-card-wishes-what-to-write-by-recipient"
                  className="inline-flex items-center gap-1.5 text-red-700 hover:text-red-900 underline"
                >
                  <span>What to Write in a Christmas Card (65+ Wishes)</span>
                  <ArrowRight size={12} />
                </Link>
                <Link
                  to="/blog/how-to-make-send-digital-christmas-card-short-link"
                  className="inline-flex items-center gap-1.5 text-stone-700 hover:text-stone-950 underline"
                >
                  <span>How to Share a 3D Card Over WhatsApp &amp; QR</span>
                  <ArrowRight size={12} />
                </Link>
                <Link
                  to="/blog/the-evolution-of-christmas-cards-and-holiday-gifting"
                  className="inline-flex items-center gap-1.5 text-stone-700 hover:text-stone-950 underline"
                >
                  <span>Read the History of Christmas Cards</span>
                  <ArrowRight size={12} />
                </Link>
                <Link
                  to="/templates/holidays-christmas"
                  className="inline-flex items-center gap-1.5 text-stone-700 hover:text-stone-950 underline"
                >
                  <span>Explore Holiday Portrait Templates &amp; Wishes</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>

            <AdSenseBanner format="horizontal" />
            <PopularWishesDirectory currentSlug="/christmas" limit={6} />
          </div>
        </section>
      )}

      {/* ======================================================== */}
      {/* 4. SHARE LINK MODAL                                      */}
      {/* ======================================================== */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="w-full max-w-md rounded-3xl bg-stone-900 border border-stone-800 p-6 text-center space-y-4 shadow-2xl">
            <div className="flex items-center justify-between text-white border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-400" />
                <span className="font-serif font-bold text-sm">Christmas Wish Link Ready!</span>
              </div>
              <button
                onClick={() => setShowShareModal(false)}
                className="text-stone-400 hover:text-white p-1 rounded-lg transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-stone-300 font-light text-left">
              Send this private link to <strong className="text-amber-300 font-bold">{activeRecipient}</strong>. When they tap it, they will watch your 3D envelope unbox with falling snow!
            </p>

            {shareSaveWarning && (
              <div className="rounded-xl bg-red-950/70 border border-red-500/50 p-3 text-left text-[11px] text-red-200 space-y-1">
                <p className="font-bold text-red-100">Connection interrupted while saving short link.</p>
                <p>Please check your connection and tap Retry below so your recipient can open this card smoothly.</p>
                <button
                  type="button"
                  onClick={handleGenerateLink}
                  className="mt-1 px-3 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white font-bold text-[11px] cursor-pointer"
                >
                  Retry Save
                </button>
              </div>
            )}

            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={generatedLink}
                className="flex-1 px-3 py-2.5 rounded-xl bg-stone-950 border border-stone-800 text-xs text-stone-300 truncate outline-none select-all font-mono"
              />
              <button
                type="button"
                onClick={handleCopyLink}
                className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold transition flex items-center gap-1 shrink-0 cursor-pointer"
              >
                {isCopied ? <Check size={14} /> : <Copy size={14} />}
                <span>{isCopied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {typeof navigator !== 'undefined' && 'share' in navigator && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="px-4 py-2.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-200 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                >
                  <Share2 size={13} />
                  <span>Share</span>
                </button>
              )}
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Merry Christmas ${activeRecipient}! I made a special interactive holiday card for you with falling snow and 3D envelope: ${generatedLink}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold text-center transition flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Share2 size={13} />
                <span>WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setShowShareModal(false);
                  setShowQrModal(true);
                }}
                className="px-4 py-2.5 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer"
              >
                <QrCode size={13} />
                <span>QR Code</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* 5. QR CODE MODAL                                         */}
      {/* ======================================================== */}
      {showQrModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-fadeIn">
          <div className="w-full max-w-sm rounded-3xl bg-stone-900 border border-stone-800 p-6 text-center space-y-4 shadow-2xl">
            <div className="flex items-center justify-between text-white border-b border-stone-800 pb-3">
              <span className="font-serif font-bold text-sm">Christmas Wish QR Code</span>
              <button
                onClick={() => setShowQrModal(false)}
                className="text-stone-400 hover:text-white p-1 rounded-lg transition cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            <div className="p-4 bg-white rounded-2xl flex items-center justify-center">
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(generatedLink)}`}
                alt="Christmas Wish QR Code"
                width={200}
                height={200}
                className="w-48 h-48 object-contain"
              />
            </div>

            <p className="text-xs text-stone-400 font-light">
              Scan with any mobile camera to unbox this Christmas card instantly!
            </p>
          </div>
        </div>
      )}

    </div>
  );
}
