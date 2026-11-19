import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import { 
  Send, 
  Copy, 
  Check, 
  Volume2, 
  VolumeX, 
  RotateCcw,
  Sparkles,
  Share2,
  Calendar,
  Heart,
  Gift,
  CheckCircle2,
  QrCode,
  X,
  Eye,
  ArrowRight
} from 'lucide-react';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { globalSynth } from '../utils/audioSynth';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { useSiteConfig, getResolvedFestivalYear } from '../context/SiteConfigContext';
import { 
  HighQualityChristmasTreeSvg,
  SnowfallAnimationLayer,
  GoldenBellClusterSvg,
  ChristmasHollySvg,
  JollySantaClausSvg,
  MajesticReindeerSvg
} from '../components/ChristmasAssets';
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
  renderIllustration: () => React.ReactNode;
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
    renderIllustration: () => (
      <div className="relative flex flex-col items-center justify-center py-2">
        <img
          src="/assets/christmas/santa_claus.png"
          alt="Jolly Santa Claus"
          width={120}
          height={120}
          className="w-28 h-28 object-contain drop-shadow-[0_8px_20px_rgba(220,38,38,0.4)] transform hover:scale-105 transition-transform duration-300 select-none"
        />
        <div className="flex items-center justify-center gap-2 mt-1">
          <ChristmasHollySvg size={20} />
          <span className="text-[11px] font-mono tracking-widest text-red-200 uppercase font-semibold">North Pole Magic</span>
          <ChristmasHollySvg size={20} />
        </div>
      </div>
    )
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
    renderIllustration: () => (
      <div className="relative flex flex-col items-center justify-center py-2">
        <img
          src="/assets/christmas/reindeer_rudolph.png"
          alt="Rudolph the Reindeer"
          width={120}
          height={120}
          className="w-28 h-28 object-contain drop-shadow-[0_8px_20px_rgba(239,68,68,0.45)] transform hover:scale-105 transition-transform duration-300 select-none"
        />
        <div className="flex items-center justify-center gap-2 mt-1">
          <GoldenBellClusterSvg size={22} />
          <span className="text-[11px] font-mono tracking-widest text-emerald-200 uppercase font-semibold">Guided by Wonder</span>
          <GoldenBellClusterSvg size={22} />
        </div>
      </div>
    )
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
    renderIllustration: () => (
      <div className="relative flex flex-col items-center justify-center py-1">
        <img
          src="/assets/christmas/christmas_tree.png"
          alt="Evergreen Christmas Tree"
          width={128}
          height={160}
          className="w-28 h-36 object-contain drop-shadow-[0_8px_24px_rgba(251,191,36,0.45)] transform hover:scale-105 transition-transform duration-300 select-none"
        />
      </div>
    )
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
    renderIllustration: () => (
      <div className="relative flex flex-col items-center justify-center py-2 space-y-1">
        <img
          src="/assets/christmas/golden_bells.png"
          alt="Golden Jingle Bells"
          width={100}
          height={100}
          className="w-24 h-24 object-contain drop-shadow-[0_8px_20px_rgba(245,158,11,0.5)] transform hover:scale-105 transition-transform duration-300 select-none"
        />
        <div className="flex items-center justify-center gap-2">
          <ChristmasHollySvg size={20} />
          <span className="text-[11px] font-mono tracking-widest text-amber-200 uppercase font-semibold">Cozy Holiday Hearth</span>
          <ChristmasHollySvg size={20} />
        </div>
      </div>
    )
  }
];

const MESSAGE_PRESETS = [
  {
    id: 'warm_family',
    title: 'Family Warmth',
    text: 'May the peace and blessings of Christmas fill your home with radiant joy, laughter around the hearth, and cherished moments with everyone you love.'
  },
  {
    id: 'dear_friend',
    title: 'Dear Friend',
    text: 'You are one of the greatest gifts in my life. Thank you for your kindness, laughter, and friendship. Wishing you the warmest, coziest Christmas ever!'
  },
  {
    id: 'romantic_love',
    title: 'Sweet Love',
    text: 'Christmas is so much more magical having you by my side. Here is to sweet moments together, shared laughter, and a holiday season filled with all my love.'
  },
  {
    id: 'peaceful_wonder',
    title: 'Peace & Hope',
    text: 'May the quiet peace and joyful wonder of this season bless your spirit, bring comfort to your heart, and light up all your tomorrows. Merry Christmas!'
  }
];

export default function ChristmasCard() {
  const [searchParams] = useSearchParams();
  const { siteConfig } = useSiteConfig();
  const festivalYear = getResolvedFestivalYear(siteConfig.features?.festivalYear);

  const { wishId: paramWishId } = useParams<{ wishId?: string }>();
  const wishIdFromUrl = paramWishId || searchParams.get('id');
  const nameFromUrl = searchParams.get('from');
  const recipientFromUrl = searchParams.get('to');
  const msgFromUrl = searchParams.get('msg');
  const themeFromUrl = searchParams.get('theme');

  // Creator state
  const [senderName, setSenderName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [selectedThemeId, setSelectedThemeId] = useState<string>('theme_santa_cheer');
  const [customMessage, setCustomMessage] = useState<string>(CHRISTMAS_THEMES[0].defaultMessage);

  // Link generation & modal state
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [showQrModal, setShowQrModal] = useState(false);
  const [previewModeActive, setPreviewModeActive] = useState(false);

  // Audio & Animation states
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  // Receiver Mode Detection: if URL has 'from' or 'id', show recipient unboxing experience
  const isReceiverMode = Boolean((nameFromUrl && recipientFromUrl) || wishIdFromUrl);

  const activeTheme = CHRISTMAS_THEMES.find(t => t.id === (themeFromUrl || selectedThemeId)) || CHRISTMAS_THEMES[0];
  const activeRecipient = recipientFromUrl || recipientName || 'Someone Special';
  const activeSender = nameFromUrl || senderName || 'A Loving Friend';
  const activeMessage = msgFromUrl || customMessage;

  // SEO Metadata
  useDocumentMetadata({
    title: isReceiverMode 
      ? `Merry Christmas ${activeRecipient}! A Special Holiday Card from ${activeSender}` 
      : `Christmas Card Maker Online: Quick Heartfelt 3D Holiday Wishes (${festivalYear}) | PreciousWishes`,
    description: `Send lovely Christmas wishes with Santa, reindeer, evergreen pines, and jingle bells. Features gentle snowfall, 3D envelope unboxing, and instant private shareable links. 100% free with zero sign-up.`,
    keywords: 'christmas card maker, free christmas wishes, merry christmas ecard, send christmas card online, santa claus wish, reindeer greeting card, holiday 3d envelope with music, free xmas card generator'
  });

  // Stop audio on unmount
  useEffect(() => {
    return () => {
      globalSynth.stop();
    };
  }, []);

  // Play gentle holiday bells when opening envelope
  const handleOpenEnvelope = () => {
    setEnvelopeOpened(true);
    setHasInteracted(true);
    if (soundEnabled) {
      try {
        globalSynth.playCheerChime();
        globalSynth.playMelody('christmas', 'chime');
      } catch {}
    }
  };

  const toggleSound = () => {
    if (soundEnabled) {
      globalSynth.stop();
      setSoundEnabled(false);
    } else {
      try {
        globalSynth.playMelody('christmas', 'chime');
      } catch {}
      setSoundEnabled(true);
    }
  };

  const handleGenerateLink = () => {
    setIsGenerating(true);
    const cleanSender = senderName.trim() || 'A Dear Friend';
    const cleanRecipient = recipientName.trim() || 'Someone Special';
    const cleanMsg = customMessage.trim() || activeTheme.defaultMessage;

    const params = new URLSearchParams({
      from: cleanSender,
      to: cleanRecipient,
      theme: selectedThemeId,
      msg: cleanMsg
    });

    const fullUrl = `${window.location.origin}/christmas?${params.toString()}`;
    setGeneratedLink(fullUrl);
    setIsGenerating(false);

    // Auto copy
    if (navigator.clipboard) {
      navigator.clipboard.writeText(fullUrl).then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 3000);
      }).catch(() => {});
    }
  };

  const handleCopyLink = () => {
    if (!generatedLink) return;
    navigator.clipboard.writeText(generatedLink).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 3000);
    }).catch(() => {});
  };

  const handleApplyPreset = (preset: typeof MESSAGE_PRESETS[0]) => {
    setCustomMessage(preset.text);
  };

  return (
    <div className="relative min-h-screen bg-[#070b12] text-stone-100 font-sans select-none overflow-x-hidden">
      {/* 1. Snowfall Animation Canvas Layer (Gentle falling snowflakes) */}
      <SnowfallAnimationLayer intensity="medium" className="fixed inset-0 pointer-events-none z-20" />

      {/* 2. Cozy Holiday Ambient Background Glow */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(220,38,38,0.18)_0%,transparent_60%),radial-gradient(ellipse_at_80%_80%,rgba(5,150,105,0.15)_0%,transparent_60%)]" />

      {/* ========================================================= */}
      {/* CASE A: RECEIVER / 3D UNWRAP PREVIEW EXPERIENCE           */}
      {/* ========================================================= */}
      {(isReceiverMode || previewModeActive) ? (
        <div className="relative z-30 min-h-screen flex flex-col items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
          
          {/* Top Controls: Sound Toggle & Close Preview */}
          <div className="fixed top-20 right-4 sm:right-8 z-50 flex items-center gap-2">
            <button
              onClick={toggleSound}
              className="p-2.5 rounded-full bg-stone-900/80 backdrop-blur-md border border-amber-500/30 text-amber-300 hover:text-white transition shadow-lg cursor-pointer"
              aria-label={soundEnabled ? 'Mute Festive Audio' : 'Unmute Festive Audio'}
            >
              {soundEnabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
            </button>
            {previewModeActive && (
              <button
                onClick={() => setPreviewModeActive(false)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-stone-900/80 backdrop-blur-md border border-stone-700 text-stone-200 hover:text-white text-xs font-semibold shadow-lg cursor-pointer"
              >
                <X size={14} />
                <span>Exit Preview</span>
              </button>
            )}
          </div>

          {!envelopeOpened ? (
            /* 1. CLOSED 3D CHRISTMAS ENVELOPE WITH WAX SEAL */
            <div className="w-full max-w-md mx-auto text-center space-y-6 animate-fadeIn">
              <div className="space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-500/40 text-red-200 text-xs font-mono uppercase tracking-wider">
                  <ChristmasHollySvg size={16} />
                  <span>Special Holiday Delivery</span>
                  <ChristmasHollySvg size={16} />
                </div>
                <h1 className="text-2xl sm:text-3xl font-serif text-white font-normal drop-shadow-md">
                  A Christmas Wish For You
                </h1>
                <p className="text-xs text-stone-400 font-light">
                  Sent with love from <span className="font-semibold text-amber-300">{activeSender}</span>
                </p>
              </div>

              {/* 3D Envelope Container */}
              <div 
                onClick={handleOpenEnvelope}
                className="group relative w-full aspect-[4/3] rounded-3xl bg-gradient-to-br from-red-900 via-rose-950 to-stone-950 border-2 border-amber-400/60 shadow-[0_20px_50px_rgba(220,38,38,0.3)] hover:shadow-[0_25px_60px_rgba(251,191,36,0.4)] transition-all duration-500 cursor-pointer flex flex-col items-center justify-center p-6 overflow-hidden transform hover:-translate-y-1"
              >
                {/* Envelope Flap Lines */}
                <div className="absolute inset-0 border-t-[3px] border-amber-400/40 pointer-events-none" />
                <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
                  <line x1="0" y1="0" x2="50%" y2="50%" stroke="#fbbf24" strokeWidth="1" />
                  <line x1="100%" y1="0" x2="50%" y2="50%" stroke="#fbbf24" strokeWidth="1" />
                </svg>

                {/* Recipient Name Tag */}
                <div className="relative z-10 px-6 py-2.5 rounded-2xl bg-black/40 backdrop-blur-md border border-amber-400/40 shadow-inner mb-4">
                  <span className="text-sm font-serif italic text-amber-200">
                    To Dearest: <strong className="font-bold text-white not-italic">{activeRecipient}</strong>
                  </span>
                </div>

                {/* Golden Wax Seal Button */}
                <div className="relative z-10 group-hover:scale-110 transition-transform duration-300 flex flex-col items-center gap-2">
                  <div className="h-16 w-16 rounded-full bg-gradient-to-br from-amber-300 via-amber-500 to-amber-700 shadow-[0_0_24px_rgba(251,191,36,0.8)] border-2 border-yellow-200 flex items-center justify-center text-stone-950 p-2.5 overflow-hidden">
                    <img src="/assets/christmas/golden_bells.png" alt="Wax Seal Bells" width={44} height={44} className="w-11 h-11 object-contain drop-shadow-sm select-none" />
                  </div>
                  <span className="text-[11px] font-mono uppercase tracking-widest text-amber-300 font-bold animate-pulse">
                    Tap to Open Card
                  </span>
                </div>
              </div>
            </div>
          ) : (
            /* 2. REVEALED CHRISTMAS CARD UNBOXING VIEW */
            <div ref={cardRef} className="w-full max-w-lg mx-auto text-center space-y-6 animate-fadeIn">
              <div className={`relative w-full rounded-3xl bg-gradient-to-b ${activeTheme.cardBg} border-2 ${activeTheme.borderColor} p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.8)] space-y-6 text-center overflow-hidden`}>
                
                {/* Background Glow Aura */}
                <div className={`absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-64 bg-gradient-to-b ${activeTheme.glowGradient} rounded-full blur-3xl opacity-30 pointer-events-none`} />

                {/* Festive Card Header */}
                <div className="relative z-10 space-y-1 border-b border-white/10 pb-4">
                  <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-300">
                    <Sparkles size={13} />
                    <span>{festivalYear} Christmas Greeting</span>
                    <Sparkles size={13} />
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-serif text-white tracking-tight drop-shadow-md">
                    Merry Christmas, <span style={{ color: activeTheme.accentText }}>{activeRecipient}</span>!
                  </h2>
                </div>

                {/* Handcrafted Vector Illustration */}
                <div className="relative z-10 my-2">
                  {activeTheme.renderIllustration()}
                </div>

                {/* Heartfelt Warm Sentiment Body */}
                <div className="relative z-10 px-4 py-4 rounded-2xl bg-black/40 backdrop-blur-xs border border-white/10 text-stone-200 font-serif text-base sm:text-lg leading-relaxed shadow-inner">
                  "{activeMessage}"
                </div>

                {/* Sender Signature */}
                <div className="relative z-10 pt-2 flex flex-col items-center justify-center space-y-1">
                  <span className="text-xs font-mono uppercase tracking-widest text-stone-400">Warmest Wishes From</span>
                  <span className="text-lg font-serif italic text-amber-200 font-bold">
                    {activeSender}
                  </span>
                </div>

                {/* Holiday Footer Seal */}
                <div className="relative z-10 pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-stone-400 font-mono">
                  <span>PreciousWishes</span>
                  <span className="text-amber-400 font-semibold">{activeTheme.tagline}</span>
                </div>
              </div>

              {/* Action Buttons for Recipient */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Link
                  to="/christmas"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-amber-600 text-white text-xs font-extrabold uppercase tracking-wider shadow-lg hover:shadow-red-500/30 transition transform hover:scale-105 cursor-pointer"
                >
                  <Gift size={15} />
                  <span>Create a Christmas Wish Back</span>
                </Link>
                <Link
                  to="/"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-stone-900 border border-stone-700 text-stone-300 hover:text-white text-xs font-semibold transition cursor-pointer"
                >
                  <span>Explore More Cards</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      ) : (

        /* ========================================================= */
        /* CASE B: CREATOR STUDIO (QUICK, HEARTFELT & LOVELY)        */
        /* ========================================================= */
        <div className="relative z-30 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16 space-y-12">
          
          {/* Header Banner */}
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-red-950 via-stone-900 to-emerald-950 border border-red-500/30 text-amber-300 text-xs font-mono uppercase tracking-wider shadow-lg">
              <GoldenBellClusterSvg size={18} />
              <span>{festivalYear} Holiday Special Event</span>
              <ChristmasHollySvg size={16} />
            </div>
            
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-tight tracking-tight drop-shadow-md">
              Heartfelt Christmas Quick Wish
            </h1>
            
            <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
              Send warm holiday greetings with Santa, reindeer, evergreen pines, and jingle bells. Unwraps as a 3D animated holiday envelope with falling snow and gentle chimes.
            </p>
          </div>

          {/* Main Grid: Form Left, Real-time Preview Right */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Easy 3-Step Customizer */}
            <div className="lg:col-span-7 bg-stone-900/90 backdrop-blur-md border border-stone-800 rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6">
              
              {/* STEP 1: RECIPIENT & SENDER */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider border-b border-stone-800 pb-2">
                  <span className="h-5 w-5 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center text-[10px]">1</span>
                  <span>Who is this Christmas Wish for?</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-left">
                    <label htmlFor="christmas-recipient" className="text-xs font-medium text-stone-300">
                      Recipient Name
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

                  <div className="space-y-1.5 text-left">
                    <label htmlFor="christmas-sender" className="text-xs font-medium text-stone-300">
                      Your Name (Sender)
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
                </div>
              </div>

              {/* STEP 2: CHOOSE HOLIDAY THEME */}
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider border-b border-stone-800 pb-2">
                  <span className="h-5 w-5 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center text-[10px]">2</span>
                  <span>Select a Handcrafted Holiday Atmosphere</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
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
                        className={`p-3 rounded-2xl border text-left transition-all duration-300 cursor-pointer flex items-center gap-3 ${
                          isSelected
                            ? 'bg-red-950/50 border-amber-400 shadow-md ring-1 ring-amber-400/40'
                            : 'bg-stone-950/60 border-stone-800 hover:border-stone-700'
                        }`}
                      >
                        <div className="w-12 h-12 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center shrink-0 p-1">
                          <img
                            src={theme.imageSrc}
                            alt={theme.name}
                            width={40}
                            height={40}
                            className="w-10 h-10 object-contain drop-shadow-sm select-none"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-white truncate">{theme.name}</span>
                            {isSelected && <CheckCircle2 size={14} className="text-amber-400 shrink-0 ml-1" />}
                          </div>
                          <span className="text-[10px] text-stone-400 font-light block truncate">{theme.subtitle}</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 3: HEARTFELT SENTIMENT */}
              <div className="space-y-3">
                <div className="flex items-center justify-between border-b border-stone-800 pb-2">
                  <div className="flex items-center gap-2 text-xs font-mono font-bold text-amber-400 uppercase tracking-wider">
                    <span className="h-5 w-5 rounded-full bg-amber-400/20 text-amber-300 flex items-center justify-center text-[10px]">3</span>
                    <span>Heartfelt Christmas Message</span>
                  </div>
                </div>

                {/* Quick Presets */}
                <div className="flex flex-wrap gap-2">
                  {MESSAGE_PRESETS.map((preset) => (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleApplyPreset(preset)}
                      className="px-3 py-1 rounded-full text-[11px] font-medium bg-stone-800 hover:bg-stone-700 text-stone-200 transition cursor-pointer"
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

              {/* ACTION: GENERATE LINK BUTTON */}
              <div className="pt-2 space-y-3">
                <button
                  type="button"
                  onClick={handleGenerateLink}
                  disabled={isGenerating}
                  className="w-full py-3.5 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white text-xs font-extrabold uppercase tracking-wider shadow-xl hover:shadow-red-500/25 active:scale-98 transition transform cursor-pointer flex items-center justify-center gap-2"
                >
                  <Send size={15} />
                  <span>{isGenerating ? 'Packaging Christmas Wish...' : 'Create 3D Christmas Wish & Copy Link'}</span>
                </button>

                {/* Generated Link Display */}
                {generatedLink && (
                  <div className="p-4 rounded-2xl bg-stone-950 border border-amber-400/50 space-y-3 animate-fadeIn text-left">
                    <div className="flex items-center justify-between text-xs font-semibold text-amber-300">
                      <span className="flex items-center gap-1.5">
                        <CheckCircle2 size={15} className="text-emerald-400" />
                        <span>Christmas Wish Link Ready!</span>
                      </span>
                      <button
                        onClick={() => setShowQrModal(true)}
                        className="text-[11px] font-mono text-stone-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                      >
                        <QrCode size={13} />
                        <span>QR Code</span>
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={generatedLink}
                        className="flex-1 px-3 py-2 rounded-lg bg-stone-900 border border-stone-800 text-[11px] text-stone-300 truncate outline-none select-all font-mono"
                      />
                      <button
                        type="button"
                        onClick={handleCopyLink}
                        className="px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold transition flex items-center gap-1 shrink-0 cursor-pointer"
                      >
                        {isCopied ? <Check size={14} /> : <Copy size={14} />}
                        <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>

                    {/* Quick WhatsApp Share */}
                    <div className="flex items-center gap-2 pt-1">
                      <a
                        href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`Merry Christmas ${activeRecipient}! I made a special interactive holiday card for you with falling snow and 3D envelope: ${generatedLink}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-600 text-white text-xs font-bold text-center transition flex items-center justify-center gap-1.5 shadow-sm"
                      >
                        <Share2 size={13} />
                        <span>Share via WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => setPreviewModeActive(true)}
                        className="px-4 py-2 rounded-xl bg-stone-800 hover:bg-stone-700 text-stone-200 text-xs font-medium transition flex items-center gap-1.5 cursor-pointer"
                      >
                        <Eye size={13} />
                        <span>Preview Unwrap</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Live Interactive Card Preview */}
            <div className="lg:col-span-5 space-y-4 text-center sticky top-24">
              <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-stone-400 px-1">
                <span>Live Card Preview</span>
                <button
                  type="button"
                  onClick={() => setPreviewModeActive(true)}
                  className="text-amber-400 hover:text-amber-300 inline-flex items-center gap-1 font-bold cursor-pointer"
                >
                  <Eye size={13} />
                  <span>Test 3D Envelope</span>
                </button>
              </div>

              {/* Rendered Card */}
              <div className={`relative rounded-3xl bg-gradient-to-b ${activeTheme.cardBg} border-2 ${activeTheme.borderColor} p-6 shadow-2xl space-y-5 text-center overflow-hidden transition-all duration-500`}>
                <div className="relative z-10 space-y-0.5 border-b border-white/10 pb-3">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold">
                    Merry Christmas
                  </span>
                  <h3 className="text-xl sm:text-2xl font-serif text-white tracking-tight drop-shadow-md">
                    {recipientName.trim() || 'Someone Special'}
                  </h3>
                </div>

                <div className="relative z-10 my-1">
                  {activeTheme.renderIllustration()}
                </div>

                <p className="relative z-10 px-3 py-3 rounded-xl bg-black/40 backdrop-blur-xs border border-white/10 text-stone-200 font-serif text-xs leading-relaxed italic shadow-inner">
                  "{customMessage}"
                </p>

                <div className="relative z-10 pt-1 text-center">
                  <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block">From With Love</span>
                  <span className="text-sm font-serif italic text-amber-200 font-bold">
                    {senderName.trim() || 'A Dear Friend'}
                  </span>
                </div>
              </div>

              <div className="text-[11px] text-stone-400 font-light text-center">
                Free forever • 3D envelope physics • Procedural chimes • Zero ads for recipient
              </div>
            </div>
          </div>

          {/* AdSense editorial banner (lazy loaded) */}
          <AdSenseBanner format="auto" />
        </div>
      )}

      {/* QR Code Modal */}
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
