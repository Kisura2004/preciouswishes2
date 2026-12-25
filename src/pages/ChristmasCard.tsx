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
  ArrowRight,
  PenTool
} from 'lucide-react';
import { createShortCard, fetchCardBySlug } from '../lib/cardApi';
import type { StoredCardRecord } from '../types';
import { globalSynth } from '../utils/audioSynth';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { trackCustomEvent } from '../hooks/usePageTracker';
import { useSiteConfig, getResolvedFestivalYear } from '../context/SiteConfigContext';
import { SnowfallAnimationLayer } from '../components/ChristmasAssets';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';
import NotFound from './NotFound';

export interface ChristmasThemeOption {
  id: string;
  name: string;
  subtitle: string;
  borderColor: string;
  accentText: string;
  tagline: string;
  defaultMessage: string;
  sceneImage: string;
  imageSrc: string;
  assetAlt: string;
}

export const CHRISTMAS_THEMES: ChristmasThemeOption[] = [
  {
    id: 'theme_santa_cheer',
    name: "Santa's Holiday Cheer",
    subtitle: 'Lantern Glow & Crimson Velvet',
    borderColor: 'border-amber-300/45',
    accentText: '#fde68a',
    tagline: 'Lantern Light & Holiday Wonder',
    defaultMessage: 'May your Christmas be wrapped in warmth, filled with laughter around the table, and blessed with quiet winter wonder.',
    sceneImage: '/assets/christmas/xmas_scene_santa.webp',
    imageSrc: '/assets/christmas/santa_claus.webp',
    assetAlt: 'Santa Claus holding a glowing brass lantern in snowfall'
  },
  {
    id: 'theme_rudolph_light',
    name: 'Rudolph & Starlit Woods',
    subtitle: 'Frosted Antlers & Sleigh Bells',
    borderColor: 'border-emerald-300/45',
    accentText: '#a7f3d0',
    tagline: 'Guided Through Winter Starlight',
    defaultMessage: 'May hope, gentle wonder, and bright cheer guide your steps through winter snows into a luminous New Year.',
    sceneImage: '/assets/christmas/xmas_scene_reindeer.webp',
    imageSrc: '/assets/christmas/reindeer_rudolph.webp',
    assetAlt: 'Reindeer with frost-dusted antlers in starlit snowy forest'
  },
  {
    id: 'theme_evergreen_pines',
    name: 'Evergreen Fir & Parlor Window',
    subtitle: 'Golden Lights & Velvet Ornaments',
    borderColor: 'border-amber-300/45',
    accentText: '#fef08a',
    tagline: 'Peaceful Pines & Bethlehem Star',
    defaultMessage: 'May the timeless peace of Christmas fill your home with candlelight, quiet gratitude, and warm company.',
    sceneImage: '/assets/christmas/xmas_scene_tree.webp',
    imageSrc: '/assets/christmas/christmas_tree.webp',
    assetAlt: 'Lit Nordmann fir Christmas tree beside a snowy parlor window'
  },
  {
    id: 'theme_jingle_hearth',
    name: 'Jingle Bells & Fireside Hearth',
    subtitle: 'Antique Brass & Crimson Silk',
    borderColor: 'border-amber-300/50',
    accentText: '#fed7aa',
    tagline: 'Warm Fires & Cherished Bells',
    defaultMessage: 'Hear the holiday bells ring in steady health, warm fireside evenings, and treasured hours with the people you love.',
    sceneImage: '/assets/christmas/xmas_scene_bells.webp',
    imageSrc: '/assets/christmas/golden_bells.webp',
    assetAlt: 'Antique brass sleigh bells tied with crimson velvet ribbon by fireplace'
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

interface ChristmasDesignerCardProps {
  theme: ChristmasThemeOption;
  recipient: string;
  sender: string;
  message: string;
  year: string;
}

function ChristmasDesignerCard({
  theme,
  recipient,
  sender,
  message,
  year,
}: ChristmasDesignerCardProps) {
  return (
    <div className={`relative w-full aspect-[3/4] rounded-[28px] overflow-hidden border ${theme.borderColor} shadow-[0_28px_70px_rgba(0,0,0,0.85)] bg-stone-950 select-none`}>
      {/* Full-Bleed Designer Holiday Illustration */}
      <img
        src={theme.sceneImage}
        alt={theme.assetAlt}
        className="absolute inset-0 w-full h-full object-cover object-top"
      />

      {/* Top Subtle Scrim + Lower Editorial Typography Vignette */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black/95" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[52%] bg-gradient-to-t from-black/95 via-black/75 to-transparent" />

      {/* Foil Double Hairline Stationery Frame */}
      <div className="pointer-events-none absolute inset-3 rounded-[20px] border border-amber-200/35" />
      <div className="pointer-events-none absolute inset-4 rounded-[16px] border border-amber-100/15" />

      {/* Top Minimal Edition Eyebrow */}
      <div className="relative z-10 flex items-center justify-between px-6 pt-6 text-[10px] font-mono uppercase tracking-[0.2em] text-amber-100/90 drop-shadow">
        <span>Christmas Edition</span>
        <span>{year}</span>
      </div>

      {/* Bottom Calibrated Graphic-Designer Typography Block */}
      <div className="absolute inset-x-0 bottom-0 z-10 px-6 sm:px-7 pb-6 sm:pb-7 text-center space-y-3">
        <div className="space-y-1">
          <span className="text-[10px] font-mono uppercase tracking-[0.22em] text-amber-300/90 block">
            {theme.tagline}
          </span>
          <h2 className="text-2xl sm:text-[1.75rem] font-serif text-white leading-tight tracking-tight drop-shadow-md">
            Merry Christmas,{' '}
            <span className="italic font-medium" style={{ color: theme.accentText }}>
              {recipient}
            </span>
          </h2>
        </div>

        <p className="font-serif italic text-stone-100/95 text-xs sm:text-sm leading-relaxed max-w-sm mx-auto drop-shadow line-clamp-4">
          &ldquo;{message}&rdquo;
        </p>

        <div className="pt-2.5 flex flex-col items-center gap-1">
          <div className="w-12 h-px bg-amber-300/45" />
          <span className="text-[10px] font-mono uppercase tracking-[0.18em] text-stone-300 pt-1">
            With Warmest Wishes From
          </span>
          <span className="text-sm sm:text-base font-serif italic text-amber-200">
            {sender}
          </span>
        </div>
      </div>
    </div>
  );
}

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
  const [missingWishRoute, setMissingWishRoute] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMissingWishRoute(false);
    if (!wishIdFromUrl || initialCard) return;
    fetchCardBySlug(wishIdFromUrl).then((card) => {
      if (card) {
        setLoadedWish({
          senderName: card.senderName || card.payload?.senderName,
          recipientName: card.recipientName || card.payload?.recipientName,
          customMessage: card.message || card.payload?.customMessage,
          themeId: card.themeId || card.payload?.themeId,
        });
      } else if (paramWishId) {
        setMissingWishRoute(true);
      }
    }).catch(() => {
      if (paramWishId) setMissingWishRoute(true);
    });
  }, [wishIdFromUrl, paramWishId, initialCard]);

  const activeTheme = CHRISTMAS_THEMES.find(t => t.id === (loadedWish?.themeId || themeFromUrl || selectedThemeId)) || CHRISTMAS_THEMES[0];
  const activeRecipient = loadedWish?.recipientName || recipientFromUrl || recipientName.trim() || 'Someone Special';
  const activeSender = loadedWish?.senderName || nameFromUrl || senderName.trim() || 'A Dear Friend';
  const activeMessage = loadedWish?.customMessage || msgFromUrl || customMessage;

  // SEO Metadata (keep all hooks above any early return to avoid React error #300)
  useDocumentMetadata({
    title: missingWishRoute
      ? 'Page Not Found (404)'
      : isReceiverMode
        ? (activeRecipient && activeRecipient !== 'Someone Special'
          ? `A special card for ${activeRecipient}${activeSender && activeSender !== 'A Dear Friend' ? ` from ${activeSender}` : ''}`
          : activeSender && activeSender !== 'A Dear Friend'
            ? `You received a 3D musical card from ${activeSender}`
            : `A special card just for you`)
        : 'Christmas Cards & Wish Delivery Maker',
    description: missingWishRoute
      ? 'The requested page could not be found on PreciousWishes. Browse free digital greeting cards, holiday templates, and quick wishes from our homepage!'
      : isReceiverMode
        ? 'Tap to break the wax seal and open your animated greeting card.'
        : 'Create free Christmas cards and instant Christmas wish delivery links with falling snow, handwritten notes, cozy carols, and 3D envelopes. No sign-up!',
    keywords: 'christmas wish delivery, free christmas cards online, digital christmas wishes maker, animated christmas cards whatsapp, handwritten christmas card',
    ogImage: initialCard
      ? `https://preciouswishes.com/api/og?slug=${encodeURIComponent(initialCard.slug)}&r=${encodeURIComponent(activeRecipient)}&s=${encodeURIComponent(activeSender)}&occ=christmas`
      : 'https://preciouswishes.com/og-envelope.png',
    canonicalUrl: isReceiverMode || missingWishRoute ? undefined : 'https://preciouswishes.com/christmas',
    noindex: isReceiverMode || missingWishRoute
  });

  // Audio cleanup on unmount
  useEffect(() => {
    return () => {
      globalSynth.stop();
    };
  }, []);

  if (missingWishRoute) {
    return <NotFound />;
  }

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
    if (result.savedRemotely) {
      trackCustomEvent('card_created', { path: '/christmas', cardId: result.slug, channel: 'christmas' });
    }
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
        trackCustomEvent('card_shared', { path: '/christmas', channel: 'native_share' });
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
      trackCustomEvent('card_shared', { path: '/christmas', channel: 'copy' });
      setTimeout(() => setIsCopied(false), 3000);
    }).catch(() => { });
  };

  const handleApplyPreset = (preset: typeof MESSAGE_PRESETS[0]) => {
    setCustomMessage(preset.text);
  };

  return (
    <div className="min-h-[calc(100dvh-4rem)] flex flex-col bg-[#070b12] text-stone-100 font-sans select-none overflow-hidden relative">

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

        {/* Right: Audio Toggle, Handwritten Link & Quick Share CTA */}
        <div className="flex items-center gap-2">
          <Link
            to="/christmas/handwritten"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-950 border border-stone-800 hover:border-amber-500/40 text-stone-200 hover:text-amber-300 text-xs font-semibold transition shrink-0"
            title="Write a hand written card (Free • Short Ad)"
          >
            <PenTool size={13} />
            <span>Hand Written Card</span>
            <span className="px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[9px] font-bold uppercase tracking-wider">Free • Short Ad</span>
          </Link>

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
            /* FLAT LIVE CANVAS: Illustrated Designer Holiday Card */
            <div
              ref={cardRef}
              className="w-full max-w-[410px] my-auto animate-fadeIn"
            >
              <ChristmasDesignerCard
                theme={activeTheme}
                recipient={activeRecipient}
                sender={activeSender}
                message={activeMessage}
                year={String(festivalYear)}
              />
            </div>
          ) : (
            /* 3D ENVELOPE UNBOXING SIMULATION */
            <div className="w-full max-w-[430px] my-auto text-center space-y-5 animate-fadeIn">
              {!envelopeOpened ? (
                /* Closed 3D Luxury Velvet Envelope */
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
                    className="group relative w-full aspect-[4/3] rounded-[28px] border-2 border-amber-300/60 shadow-[0_24px_60px_rgba(0,0,0,0.7)] hover:shadow-[0_28px_70px_rgba(251,191,36,0.35)] transition-all duration-500 cursor-pointer flex flex-col justify-between p-6 overflow-hidden transform hover:-translate-y-1 bg-stone-950"
                  >
                    <img
                      src="/assets/christmas/xmas_envelope_cover.webp"
                      alt="Wax-sealed crimson ribbon Christmas envelope"
                      className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 select-none"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/55 via-black/15 to-black/80" />
                    <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-amber-200/35" />

                    {/* Recipient Address Label */}
                    <div className="relative z-10 self-center px-4 py-1.5 rounded-full bg-black/55 backdrop-blur-md border border-amber-300/45 shadow-sm">
                      <span className="text-xs font-serif italic text-amber-100">
                        For Dearest:{' '}
                        <strong className="font-bold text-white not-italic">{activeRecipient}</strong>
                      </span>
                    </div>

                    {/* Interactive Unseal CTA */}
                    <div className="relative z-10 self-center pt-4">
                      <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400/95 group-hover:bg-amber-300 text-stone-950 text-[11px] font-mono uppercase tracking-widest font-bold shadow-lg transition">
                        <span>Tap Seal to Open Card</span>
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                /* Revealed Designer Card inside 3D simulation */
                <div className="space-y-4 animate-fadeIn">
                  <ChristmasDesignerCard
                    theme={activeTheme}
                    recipient={activeRecipient}
                    sender={activeSender}
                    message={activeMessage}
                    year={String(festivalYear)}
                  />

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
                          <div className="w-12 h-14 rounded-xl bg-black/50 border border-white/15 overflow-hidden shrink-0 shadow-xs">
                            <img
                              src={theme.sceneImage}
                              alt={theme.name}
                              width={48}
                              height={56}
                              className="w-full h-full object-cover object-top select-none"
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
                    Pick Santa&apos;s Holiday Cheer for joyful family wishes, Rudolph &amp; Starlit Woods for long-distance encouragement, Evergreen Fir &amp; Parlor Window for timeless holiday blessings, or Jingle Bells &amp; Fireside Hearth for cozy celebrations.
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
                onClick={() => trackCustomEvent('card_shared', { path: '/christmas', channel: 'whatsapp' })}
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
