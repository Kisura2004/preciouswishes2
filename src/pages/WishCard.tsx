import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Send, 
  Copy, 
  Check, 
  Share2, 
  Volume2, 
  VolumeX, 
  Heart, 
  Gift, 
  ArrowRight, 
  Music, 
  MessageCircle, 
  ExternalLink,
  RotateCcw,
  Sparkles
} from 'lucide-react';
import { db, doc, getDoc, setDoc } from '../lib/firebase';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { globalSynth } from '../utils/audioSynth';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { useSiteConfig } from '../context/SiteConfigContext';
import { 
  FlyingBatSvg, 
  JackOLanternSvg, 
  FloatingGhostSvg, 
  WitchHatSvg, 
  SpiderWebSvg, 
  FullMoonSilhouetteSvg 
} from '../components/HalloweenAssets';

export type HalloweenStyle = 'haunted_midnight' | 'witch_magic' | 'ghostly_fog' | 'pumpkin_patch';

export interface WishCardProps {
  defaultTheme?: 'christmas' | 'newyear' | 'holiday' | 'halloween';
}

export interface WishCardData {
  id: string;
  senderName: string;
  theme: 'christmas' | 'newyear' | 'holiday' | 'halloween';
  halloweenStyle?: HalloweenStyle;
  customMessage?: string;
  createdAt?: string;
  views?: number;
}

const HALLOWEEN_STYLES_CONFIG: Record<HalloweenStyle, {
  label: string;
  badge: string;
  desc: string;
  accentText: string;
  borderColor: string;
  cardBg: string;
  glowGradient: string;
  defaultMessage: string;
}> = {
  haunted_midnight: {
    label: 'Haunted Midnight',
    badge: 'Moonlit Shadows & Bats',
    desc: 'Deep obsidian skies, glowing jack-o\'-lanterns, and flying bats.',
    accentText: 'text-orange-400',
    borderColor: 'border-orange-500/60',
    cardBg: 'from-[#190a21] via-[#110617] to-[#07020a]',
    glowGradient: 'from-orange-600 via-amber-500 to-purple-800',
    defaultMessage: 'Wishing you an enchanting night filled with thrilling chills, glowing pumpkins, and sweet autumn wonders!'
  },
  witch_magic: {
    label: 'Witch\'s Potion',
    badge: 'Mystic Spells & Cauldrons',
    desc: 'Gothic violet, witch hats, spiderwebs, and bubbling magic.',
    accentText: 'text-purple-300',
    borderColor: 'border-purple-500/60',
    cardBg: 'from-[#2a073d] via-[#1a0426] to-[#0a0112]',
    glowGradient: 'from-purple-600 via-fuchsia-500 to-indigo-900',
    defaultMessage: 'You\'ve cast an eternal spell on my heart! May your cauldron overflow with sweet treats, laughter, and autumn enchantment!'
  },
  ghostly_fog: {
    label: 'Phantom Fog',
    badge: 'Ethereal Apparitions',
    desc: 'Moonlit cemetery fog and friendly glowing phantoms.',
    accentText: 'text-cyan-300',
    borderColor: 'border-cyan-500/50',
    cardBg: 'from-[#0d1627] via-[#080d17] to-[#03060d]',
    glowGradient: 'from-cyan-600 via-indigo-600 to-slate-900',
    defaultMessage: 'Have a fang-tastic, bootiful, and spooktacular Halloween! May friendly phantoms guide unlimited sweet candy to your door!'
  },
  pumpkin_patch: {
    label: 'Pumpkin Harvest',
    badge: 'Warm Autumn Ember',
    desc: 'Cozy rustic harvest amber with glowing carved pumpkins.',
    accentText: 'text-amber-400',
    borderColor: 'border-amber-500/60',
    cardBg: 'from-[#2e1305] via-[#1c0a02] to-[#0c0401]',
    glowGradient: 'from-amber-600 via-orange-500 to-yellow-600',
    defaultMessage: 'Wishing you a cozy, harvest-filled autumn evening with glowing jack-o\'-lanterns, sweet treats, and pumpkin smiles!'
  }
};

const HALLOWEEN_QUICK_MESSAGES = [
  'Wishing you a night filled with sweet treats, spooky giggles, and zero tricks! Happy Halloween! 🍬',
  'May your jack-o\'-lantern burn bright and the autumn winds bring ancient wonder to your doorstep tonight! 🕯️',
  'You\'ve cast an eternal spell on my heart! Happy Halloween to my favorite soulmate and best friend! 🦇',
  'Creep it real, stay spooky, and eat all the candy you can find! Happy All Hallows\' Eve! 🎃'
];

export default function WishCard({ defaultTheme }: WishCardProps = {}) {
  const { siteConfig } = useSiteConfig();
  const [searchParams] = useSearchParams();
  const wishIdFromUrl = searchParams.get('id');
  const nameFromUrl = searchParams.get('from');
  const themeFromUrl = searchParams.get('theme') as any;
  const styleFromUrl = searchParams.get('hstyle') as HalloweenStyle;
  const msgFromUrl = searchParams.get('msg');

  const computedInitialTheme: 'christmas' | 'newyear' | 'holiday' | 'halloween' = 
    defaultTheme || 
    (themeFromUrl && ['christmas', 'newyear', 'holiday', 'halloween'].includes(themeFromUrl) ? themeFromUrl : null) ||
    (typeof window !== 'undefined' && (window.location.pathname.includes('halloween') || window.location.pathname.startsWith('/halloween')) ? 'halloween' : 'christmas');

  // Input state for creating own card
  const [senderName, setSenderName] = useState<string>('');
  const [selectedTheme, setSelectedTheme] = useState<'christmas' | 'newyear' | 'holiday' | 'halloween'>(computedInitialTheme);
  const [selectedHalloweenStyle, setSelectedHalloweenStyle] = useState<HalloweenStyle>(styleFromUrl || 'haunted_midnight');
  const [customWishMessage, setCustomWishMessage] = useState<string>('');
  
  // Card Display State
  const [activeWish, setActiveWish] = useState<WishCardData | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  
  // Interaction & UI State
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [justGenerated, setJustGenerated] = useState<boolean>(false);

  const isHalloween = (activeWish?.theme || selectedTheme) === 'halloween';
  const currentHalloweenStyle: HalloweenStyle = activeWish?.halloweenStyle || selectedHalloweenStyle || 'haunted_midnight';
  const currentStyleConfig = HALLOWEEN_STYLES_CONFIG[currentHalloweenStyle] || HALLOWEEN_STYLES_CONFIG.haunted_midnight;

  // Audio helper
  const toggleMusic = () => {
    if (isMusicPlaying) {
      globalSynth.stop();
      setIsMusicPlaying(false);
    } else {
      const melodyKey = isHalloween ? 'halloween' : 'christmas';
      globalSynth.playMelody(melodyKey, 'celeste');
      setIsMusicPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      globalSynth.stop();
    };
  }, []);

  // Fetch or initialize wish
  useEffect(() => {
    const loadWish = async () => {
      setIsLoading(true);

      // 1. If ID parameter is provided, fetch from Firestore or server
      if (wishIdFromUrl) {
        try {
          const docRef = doc(db, 'interactive_wishes', wishIdFromUrl);
          const snap = await getDoc(docRef);
          if (snap.exists()) {
            const data = snap.data() as WishCardData;
            setActiveWish(data);
            setSelectedTheme(data.theme || computedInitialTheme);
            if (data.halloweenStyle) {
              setSelectedHalloweenStyle(data.halloweenStyle);
            }
            if (data.customMessage) {
              setCustomWishMessage(data.customMessage);
            }
            setIsLoading(false);
            return;
          }
        } catch (err) {
          console.warn('Firestore fetch failed, checking server fallback:', err);
        }

        // Try server endpoint fallback
        try {
          const res = await fetch(`/api/interactive-wishes/${wishIdFromUrl}`);
          if (res.ok) {
            const data = await res.json();
            setActiveWish(data);
            setSelectedTheme(data.theme || computedInitialTheme);
            if (data.halloweenStyle) {
              setSelectedHalloweenStyle(data.halloweenStyle);
            }
            if (data.customMessage) {
              setCustomWishMessage(data.customMessage);
            }
            setIsLoading(false);
            return;
          }
        } catch (err) {
          console.warn('Server fetch fallback failed:', err);
        }
      }

      // 2. If query params provided directly (?from=Sarah&hstyle=witch_magic)
      if (nameFromUrl) {
        const decodedName = decodeURIComponent(nameFromUrl);
        const decodedMsg = msgFromUrl ? decodeURIComponent(msgFromUrl) : undefined;
        setActiveWish({
          id: 'preview',
          senderName: decodedName,
          theme: computedInitialTheme,
          halloweenStyle: styleFromUrl || 'haunted_midnight',
          customMessage: decodedMsg
        });
        setSelectedTheme(computedInitialTheme);
        if (styleFromUrl) setSelectedHalloweenStyle(styleFromUrl);
        if (decodedMsg) setCustomWishMessage(decodedMsg);
        setIsLoading(false);
        return;
      }

      // 3. Default state: Offer to create one or show festive default
      setActiveWish({
        id: 'default',
        senderName: computedInitialTheme === 'halloween' ? 'A Spooky Friend' : 'Santa & PreciousWishes',
        theme: computedInitialTheme,
        halloweenStyle: 'haunted_midnight'
      });
      setSelectedTheme(computedInitialTheme);
      setIsLoading(false);
    };

    loadWish();
  }, [wishIdFromUrl, nameFromUrl, themeFromUrl, styleFromUrl, msgFromUrl, computedInitialTheme]);

  // Handle building new wish
  const handleGenerateWish = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    if (!cleanName) return;

    setIsCreating(true);

    const randomCode = Math.random().toString(36).substring(2, 8);
    const newId = `wish_${randomCode}`;

    const wishPayload: WishCardData = {
      id: newId,
      senderName: cleanName,
      theme: selectedTheme,
      halloweenStyle: selectedTheme === 'halloween' ? selectedHalloweenStyle : undefined,
      customMessage: customWishMessage.trim() || undefined,
      createdAt: new Date().toISOString()
    };

    // Save to Firestore
    try {
      await setDoc(doc(db, 'interactive_wishes', newId), wishPayload);
    } catch (err) {
      console.warn('Direct Firestore save failed, syncing to backend server:', err);
    }

    // Persist to server endpoint fallback
    try {
      await fetch('/api/interactive-wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(wishPayload)
      });
    } catch (err) {
      console.warn('Server persist fallback:', err);
    }

    // Set generated URL with direct params for instant cold-start loading
    const basePath = selectedTheme === 'halloween' ? '/halloween-card' : '/wish';
    let fullUrl = `${window.location.origin}${basePath}?id=${newId}&from=${encodeURIComponent(cleanName)}`;
    if (selectedTheme === 'halloween') {
      fullUrl += `&hstyle=${selectedHalloweenStyle}`;
      if (customWishMessage.trim()) {
        fullUrl += `&msg=${encodeURIComponent(customWishMessage.trim())}`;
      }
    }

    setShareUrl(fullUrl);
    setActiveWish(wishPayload);
    setJustGenerated(true);
    setIsOpened(true);
    setIsCreating(false);

    // Auto-start melody
    try {
      const melodyKey = selectedTheme === 'halloween' ? 'halloween' : 'christmas';
      globalSynth.playMelody(melodyKey, 'celeste');
      setIsMusicPlaying(true);
    } catch {
      // Audio autoplay policy fallback
    }

    // Scroll to the card display
    const cardElement = document.getElementById('interactive-card-anchor');
    if (cardElement) {
      cardElement.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const copyToClipboard = () => {
    const url = shareUrl || window.location.href;
    navigator.clipboard.writeText(url).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    });
  };

  const shareViaWhatsApp = () => {
    const url = shareUrl || window.location.href;
    const name = activeWish?.senderName || 'Someone special';
    const text = isHalloween
      ? encodeURIComponent(`${name} sent you an interactive spooky Halloween greeting card! Open your card here: ${url}`)
      : encodeURIComponent(`${name} sent you an interactive holiday greeting card! Open your card here: ${url}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const currentDisplayName = activeWish?.senderName || 'Someone special';

  // Structured Schema for SEO
  const halloweenSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": "PreciousWishes - Free Halloween Greeting Cards & Wishes Maker",
    "description": "Create and share free animated Halloween greeting cards and spooky wishes online with custom themes, gothic audio melodies, and instant WhatsApp links.",
    "url": "https://preciouswishes.com/halloween-card",
    "applicationCategory": "GreetingCardApplication",
    "operatingSystem": "All",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    }
  };

  useDocumentMetadata({
    title: isHalloween
      ? (activeWish && activeWish.id !== 'default' 
          ? `${currentDisplayName} sent you a Halloween Card! | PreciousWishes` 
          : "Free Halloween Cards, Greetings & Spooky E-Cards 2026 | PreciousWishes")
      : `${currentDisplayName} wished you Merry Christmas! | PreciousWishes`,
    description: isHalloween
      ? "Send free animated Halloween greeting cards and spooky wishes instantly online. Choose eerie themes, enter your name, and share via WhatsApp with no app required."
      : `A warm, interactive Christmas greeting wish card from ${currentDisplayName}. Tap to open the envelope and send your own wish!`,
    keywords: isHalloween
      ? "halloween cards, free halloween ecards, halloween greetings, halloween wishes, send halloween card online, spooky greeting cards, trick or treat cards, animated halloween wishes, halloween card messages, free e-card maker"
      : "christmas wish card, merry christmas wish, interactive christmas card, free wish sender, holiday greeting",
    structuredData: isHalloween ? halloweenSchema : undefined
  });

  const isCardDisabled = isHalloween
    ? siteConfig.features?.halloweenWishCardEnabled === false
    : siteConfig.features?.interactiveWishCardEnabled === false;

  if (isCardDisabled) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1a0e14] via-[#0e131d] to-[#070b12] text-white flex items-center justify-center p-4 text-center font-sans">
        <div className="max-w-md bg-stone-900/90 border border-white/10 rounded-3xl p-8 space-y-5 shadow-2xl backdrop-blur-md">
          <div className="w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/20 text-amber-300 flex items-center justify-center mx-auto shadow-inner">
            {isHalloween ? <JackOLanternSvg size={38} /> : <Gift size={32} />}
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-serif font-bold text-white">
              {isHalloween ? 'Halloween Cards Inactive' : 'Interactive Card Inactive'}
            </h1>
            <p className="text-xs text-stone-300 leading-relaxed">
              This seasonal card feature is currently deactivated in site settings by the administrator.
            </p>
          </div>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              to="/"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold transition"
            >
              Back to Home
            </Link>
            <Link
              to="/create"
              className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition border border-white/20"
            >
              Open Card Studio
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Render Theme Centerpiece Graphic using pristine vector artwork
  const renderCenterpieceIllustration = () => {
    if (!isHalloween) {
      return (
        <div className="relative flex flex-col items-center justify-center py-2">
          <div className="text-6xl sm:text-7xl select-none filter drop-shadow-lg" style={{ animation: 'treeSparkle 4s ease-in-out infinite' }}>
            🎄
          </div>
          <div className="flex items-center justify-center gap-3 pt-2 text-amber-300">
            <Sparkles size={20} className="animate-spin" />
            <Gift size={22} className="animate-bounce" />
            <Sparkles size={20} className="animate-spin" />
          </div>
        </div>
      );
    }

    switch (currentHalloweenStyle) {
      case 'witch_magic':
        return (
          <div className="relative flex flex-col items-center justify-center py-3">
            <WitchHatSvg size={76} className="transform hover:scale-105 transition duration-300" />
            <div className="flex items-center justify-center gap-4 pt-2">
              <SpiderWebSvg size={32} color="#c084fc" />
              <JackOLanternSvg size={48} glow={true} />
              <SpiderWebSvg size={32} color="#c084fc" />
            </div>
          </div>
        );
      case 'ghostly_fog':
        return (
          <div className="relative flex flex-col items-center justify-center py-3">
            <FloatingGhostSvg size={82} className="transform hover:scale-105 transition duration-300 animate-pulse" />
            <div className="flex items-center justify-center gap-4 pt-2">
              <FlyingBatSvg size={32} color="#38bdf8" />
              <JackOLanternSvg size={46} glow={true} />
              <FlyingBatSvg size={32} color="#38bdf8" />
            </div>
          </div>
        );
      case 'pumpkin_patch':
        return (
          <div className="relative flex flex-col items-center justify-center py-3">
            <div className="flex items-center justify-center gap-3">
              <JackOLanternSvg size={66} glow={true} className="transform -rotate-6" />
              <JackOLanternSvg size={54} glow={true} className="transform rotate-6" />
            </div>
            <div className="flex items-center justify-center gap-4 pt-2">
              <FlyingBatSvg size={28} color="#f59e0b" />
              <span className="text-xs font-serif text-amber-300 tracking-widest uppercase font-bold">Harvest Glow</span>
              <FlyingBatSvg size={28} color="#f59e0b" />
            </div>
          </div>
        );
      case 'haunted_midnight':
      default:
        return (
          <div className="relative flex flex-col items-center justify-center py-3">
            <FullMoonSilhouetteSvg size={84} className="transform hover:scale-105 transition duration-300" />
            <div className="flex items-center justify-center gap-4 pt-2">
              <FlyingBatSvg size={30} color="#fb923c" />
              <JackOLanternSvg size={52} glow={true} />
              <FlyingBatSvg size={30} color="#fb923c" />
            </div>
          </div>
        );
    }
  };

  return (
    <div className={`min-h-screen ${isHalloween ? 'bg-radial from-[#240a2b] via-[#100714] to-[#050308]' : 'bg-radial from-[#1e0a12] via-[#0d141e] to-[#05090f]'} text-white font-sans relative overflow-x-hidden selection:bg-amber-400 selection:text-stone-900 pb-20`}>
      
      {/* Dynamic Falling High-Quality Vector Assets Layer (Zero Emojis) */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {Array.from({ length: 30 }).map((_, i) => (
          <span
            key={i}
            className="absolute select-none pointer-events-none opacity-60"
            style={{
              top: '-40px',
              left: `${(i * 100) / 30}%`,
              animation: `snowFall ${5 + (i % 5) * 1.8}s linear infinite`,
              animationDelay: `${(i * 0.35) % 4}s`
            }}
          >
            {isHalloween ? (
              i % 5 === 0 ? (
                <FlyingBatSvg size={18 + (i % 3) * 6} color="#fb923c" />
              ) : i % 5 === 1 ? (
                <JackOLanternSvg size={20 + (i % 3) * 6} glow={true} />
              ) : i % 5 === 2 ? (
                <FloatingGhostSvg size={18 + (i % 3) * 6} />
              ) : i % 5 === 3 ? (
                <WitchHatSvg size={18 + (i % 3) * 5} />
              ) : (
                <SpiderWebSvg size={18 + (i % 3) * 6} color="#e4e4e7" />
              )
            ) : (
              <span
                className="block rounded-full bg-white opacity-80"
                style={{
                  width: `${(i % 3) * 2 + 3}px`,
                  height: `${(i % 3) * 2 + 3}px`,
                  filter: 'blur(0.5px)'
                }}
              />
            )}
          </span>
        ))}
      </div>

      <style>{`
        @keyframes snowFall {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0.8;
          }
          50% {
            transform: translateY(50vh) translateX(${Math.sin(1) * 22}px) rotate(180deg);
            opacity: 0.6;
          }
          100% {
            transform: translateY(105vh) translateX(${Math.sin(2) * 35}px) rotate(360deg);
            opacity: 0.15;
          }
        }
        @keyframes treeSparkle {
          0%, 100% { filter: drop-shadow(0 0 12px rgba(251, 191, 36, 0.4)); }
          50% { filter: drop-shadow(0 0 25px rgba(239, 68, 68, 0.8)); }
        }
        @keyframes pumpkinPulse {
          0%, 100% { filter: drop-shadow(0 0 14px rgba(249, 115, 22, 0.5)); transform: scale(1); }
          50% { filter: drop-shadow(0 0 28px rgba(234, 88, 12, 0.9)); transform: scale(1.03); }
        }
      `}</style>

      {/* Top Floating Mini Header */}
      <header className="sticky top-0 z-30 bg-stone-950/80 backdrop-blur-md border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group cursor-pointer">
          <CatHeartLogo size={32} />
          <span className="font-serif font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-amber-400 transition">
            PreciousWishes
          </span>
          <span className={`ml-1 text-[10px] ${isHalloween ? 'bg-gradient-to-r from-orange-600 to-purple-600 border-orange-400/50' : 'bg-red-600/80 border-red-400/40'} text-white font-extrabold px-2.5 py-0.5 rounded-full border uppercase tracking-widest`}>
            {isHalloween ? 'Halloween Greetings' : 'Holiday Greetings'}
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {/* Music toggle button */}
          <button
            type="button"
            onClick={toggleMusic}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
              isMusicPlaying
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 border-amber-300 shadow-md animate-pulse'
                : 'bg-white/10 text-stone-300 border-white/20 hover:bg-white/20'
            }`}
            title={isMusicPlaying ? 'Pause background melody' : 'Play background melody'}
          >
            {isMusicPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span className="hidden sm:inline">{isMusicPlaying ? (isHalloween ? 'Gothic Chimes' : 'Holiday Chimes') : 'Play Music'}</span>
          </button>

          {/* Quick link to main card editor */}
          <Link
            to="/create"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 text-stone-300 transition border border-white/15"
          >
            <span>Full Designer Studio</span>
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 pt-6 sm:pt-10 space-y-12">

        {/* SECTION 1: THE INTERACTIVE WISH CARD VIEW */}
        <section id="interactive-card-anchor" className="flex flex-col items-center text-center space-y-6">
          
          {/* Greeting Header */}
          <div className="space-y-2 max-w-xl mx-auto animate-fadeIn">
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight drop-shadow-md">
              <span className="text-amber-300">{currentDisplayName}</span>
              <br />
              <span className={`bg-gradient-to-r ${isHalloween ? 'from-orange-400 via-amber-200 to-purple-400' : 'from-red-400 via-amber-200 to-green-300'} bg-clip-text text-transparent`}>
                {isHalloween ? 'Wished You Happy Halloween!' : 'Wished You Merry Christmas!'}
              </span>
            </h1>
            
            <p className="text-xs sm:text-sm text-stone-300 font-light max-w-md mx-auto">
              {!isOpened 
                ? (isHalloween 
                    ? 'A personalized Halloween greeting card is waiting inside this sealed envelope. Tap the wax seal to open your card!'
                    : 'A personalized seasonal greeting is waiting inside this festive card. Tap the envelope to unwrap your wish!') 
                : (isHalloween
                    ? 'Delivered with autumn wonders, spooky fun, and heartfelt wishes!'
                    : 'Warm blessings, holiday peace, and festive cheer sent specially to you!')}
            </p>
          </div>

          {/* THE FIXED INTERACTIVE CARD CONTAINER */}
          <div className="w-full max-w-lg mx-auto">
            {!isOpened ? (
              /* ENVELOPE / SEALED CARD VIEW WITH HIGH-QUALITY VECTOR ASSETS */
              <div 
                onClick={() => {
                  setIsOpened(true);
                  if (!isMusicPlaying) {
                    try {
                      const melodyKey = isHalloween ? 'halloween' : 'christmas';
                      globalSynth.playMelody(melodyKey, 'celeste');
                      setIsMusicPlaying(true);
                    } catch {}
                  }
                }}
                className="relative group cursor-pointer transform hover:-translate-y-1 transition-all duration-300"
              >
                {/* Outer Glow */}
                <div className={`absolute -inset-2 bg-gradient-to-r ${isHalloween ? currentStyleConfig.glowGradient : 'from-red-600 via-amber-500 to-emerald-600'} rounded-3xl opacity-50 blur-xl group-hover:opacity-85 transition duration-500`} />
                
                {/* Envelope Body */}
                <div className={`relative bg-gradient-to-b ${isHalloween ? 'from-[#3b124d] via-[#240a33] to-[#0f0417]' : 'from-[#851818] via-[#630f14] to-[#40080c]'} ${isHalloween ? currentStyleConfig.borderColor : 'border-amber-400/50'} border-2 rounded-3xl p-8 sm:p-12 shadow-2xl overflow-hidden flex flex-col items-center justify-center min-h-[350px] text-center`}>
                  
                  {/* Decorative High-Quality Corner Assets (No Text Emojis) */}
                  <div className="absolute top-4 left-4 select-none opacity-85">
                    {isHalloween ? <FlyingBatSvg size={26} color="#fb923c" /> : <span>🎄</span>}
                  </div>
                  <div className="absolute top-4 right-4 select-none opacity-85">
                    {isHalloween ? <SpiderWebSvg size={28} color="#e4e4e7" /> : <span>✨</span>}
                  </div>
                  <div className="absolute bottom-4 left-4 select-none opacity-85">
                    {isHalloween ? <FloatingGhostSvg size={24} /> : <span>❄️</span>}
                  </div>
                  <div className="absolute bottom-4 right-4 select-none opacity-85">
                    {isHalloween ? <JackOLanternSvg size={28} glow={false} /> : <span>🎁</span>}
                  </div>

                  {/* Golden Ribbon Line */}
                  <div className="absolute top-0 bottom-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-600 opacity-20 pointer-events-none" />

                  {/* Envelope Seal Wax Stamp Button with Vector JackOLantern */}
                  <div className="relative z-10 space-y-4 flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-300 p-1 shadow-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition duration-300 border-2 border-amber-100">
                      <div className={`w-full h-full rounded-full ${isHalloween ? 'bg-[#1e072b]' : 'bg-red-900'} border border-amber-300/50 flex flex-col items-center justify-center shadow-inner`}>
                        {isHalloween ? (
                          <JackOLanternSvg size={36} glow={true} className="animate-pulse" />
                        ) : (
                          <Gift size={28} className="text-amber-300 animate-bounce" />
                        )}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-[11px] uppercase tracking-widest text-amber-300 font-bold block">
                        Special Delivery For You
                      </span>
                      <h2 className="text-xl sm:text-2xl font-serif text-white font-semibold">
                        From: <span className="underline decoration-amber-400 decoration-2">{currentDisplayName}</span>
                      </h2>
                    </div>

                    <div className="pt-3">
                      <span className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-stone-950 font-extrabold text-xs uppercase tracking-wider shadow-lg group-hover:shadow-amber-400/50 group-hover:scale-105 transition">
                        <span>Tap to Open Card</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* OPENED FIXED INTERACTIVE CARD VIEW */
              <div className="relative animate-fadeIn">
                {/* Glow */}
                <div className={`absolute -inset-2 bg-gradient-to-r ${isHalloween ? currentStyleConfig.glowGradient : 'from-red-600 via-amber-400 to-emerald-600'} rounded-3xl opacity-60 blur-xl`} />

                {/* Card Board */}
                <div className={`relative bg-gradient-to-b ${isHalloween ? currentStyleConfig.cardBg : 'from-[#1c080e] via-[#141d1a] to-[#0c131d]'} ${isHalloween ? currentStyleConfig.borderColor : 'border-amber-400/60'} border-2 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden text-center space-y-6`}>
                  
                  {/* Decorative Header with Real Vector SVGs */}
                  <div className={`flex items-center justify-between border-b ${isHalloween ? 'border-orange-500/30' : 'border-amber-400/20'} pb-4`}>
                    <div className="flex items-center gap-2">
                      {isHalloween ? <FlyingBatSvg size={24} color="#ea580c" /> : <span>🔔</span>}
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className={`text-[11px] font-mono tracking-widest ${isHalloween ? currentStyleConfig.accentText : 'text-amber-300'} uppercase font-bold`}>
                        {isHalloween ? currentStyleConfig.badge : 'Holiday Blessing 2026'}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      {isHalloween ? <SpiderWebSvg size={24} color="#e4e4e7" /> : <span>⭐</span>}
                    </div>
                  </div>

                  {/* Main Fixed Art Illustration (Zero text emojis) */}
                  {renderCenterpieceIllustration()}

                  {/* FIXED WISH MESSAGE */}
                  <div className="space-y-3 px-2 sm:px-6">
                    <p className={`text-xs uppercase font-mono tracking-widest ${isHalloween ? currentStyleConfig.accentText : 'text-amber-300/90'} font-bold`}>
                      A Heartfelt Message
                    </p>
                    
                    <h3 className="text-2xl sm:text-3xl font-serif text-white font-bold leading-snug">
                      {isHalloween
                        ? `"${currentDisplayName} wished you a Happy Halloween!"`
                        : `"${currentDisplayName} wished you a warm, joyful & blessed Merry Christmas!"`}
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed max-w-md mx-auto pt-1">
                      {activeWish?.customMessage || (isHalloween
                        ? currentStyleConfig.defaultMessage
                        : 'May your holidays sparkle with moments of love, laughter, and goodwill. Wishing you warmth in your home, joy in your heart, and peace throughout the coming New Year.')}
                    </p>
                  </div>

                  {/* Card Signature & Seal */}
                  <div className={`pt-4 border-t ${isHalloween ? 'border-orange-500/30' : 'border-amber-400/20'} flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400`}>
                    <div className="flex items-center gap-2">
                      <Heart size={14} className="text-rose-400 fill-rose-400" />
                      <span>Sent with affection from <strong className="text-white">{currentDisplayName}</strong></span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setIsOpened(false)}
                      className="text-[11px] text-amber-300 hover:text-amber-200 flex items-center gap-1 cursor-pointer transition"
                    >
                      <RotateCcw size={12} />
                      <span>Close Envelope</span>
                    </button>
                  </div>

                  {/* Quick Share Links if viewing own generated card */}
                  {justGenerated && (
                    <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-400/40 space-y-3 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                          <Check size={14} className="text-emerald-400" />
                          <span>Your Halloween Wish Card Link is Ready!</span>
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <input
                          type="text"
                          readOnly
                          value={shareUrl}
                          className="w-full bg-stone-900/90 border border-amber-400/30 rounded-xl px-3 py-2 text-xs text-stone-200 select-all font-mono"
                        />
                        <button
                          type="button"
                          onClick={copyToClipboard}
                          className="px-4 py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 font-bold text-xs rounded-xl flex items-center gap-1.5 transition cursor-pointer shrink-0"
                        >
                          {isCopied ? <Check size={13} /> : <Copy size={13} />}
                          <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                        </button>
                      </div>

                      <div className="flex items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={shareViaWhatsApp}
                          className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer shadow-md"
                        >
                          <MessageCircle size={15} />
                          <span>Send via WhatsApp</span>
                        </button>
                      </div>
                    </div>
                  )}

                </div>
              </div>
            )}
          </div>

          {/* Social Share / Copy actions bar */}
          {activeWish && (
            <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
              <button
                type="button"
                onClick={copyToClipboard}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-white font-semibold transition cursor-pointer active:scale-95 shadow-md"
              >
                {isCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{isCopied ? 'Link Copied!' : 'Copy Card Link'}</span>
              </button>

              <button
                type="button"
                onClick={shareViaWhatsApp}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-stone-950 font-bold text-xs transition cursor-pointer active:scale-95 shadow-md"
              >
                <MessageCircle size={15} className="text-stone-950" />
                <span>Share on WhatsApp</span>
              </button>
            </div>
          )}

        </section>


        {/* SECTION 2: "MAKE YOUR OWN HALLOWEEN WISH" (Straightforward, In-Page Creation for Anyone Receiving It) */}
        <section id="make-your-own" className="relative">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#1b172b] via-[#141221] to-[#0d0a14] border-2 border-orange-500/40 p-6 sm:p-10 shadow-2xl space-y-6">
            
            <div className="text-center space-y-2 max-w-xl mx-auto">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs font-semibold">
                <Sparkles size={12} className="text-orange-400" />
                <span>Instant Free Card Creator</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                {isHalloween ? 'Make Your Own Halloween Wish' : 'Make Your Own Wish'}
              </h2>
              
              <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                Enjoyed this greeting? Simply enter your name and choose your favorite theme below to generate your own personalized wish card to send to friends and family!
              </p>
            </div>

            {/* Quick Streamlined Generator Form */}
            <form onSubmit={handleGenerateWish} className="max-w-xl mx-auto space-y-5">
              
              {/* Sender Name */}
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-semibold text-stone-200 block">
                  Your Name (Sender)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex, Maya, The Miller Family..."
                    maxLength={40}
                    className="w-full px-4 py-3 rounded-2xl bg-stone-900/95 border border-white/20 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/40 transition"
                  />
                  {senderName && (
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-orange-400 font-bold">
                      ✓ Ready
                    </span>
                  )}
                </div>
              </div>

              {/* Theme Selector for Halloween */}
              {isHalloween ? (
                <div className="space-y-2 text-left">
                  <label className="text-xs font-semibold text-stone-200 block">
                    Choose Your Halloween Theme
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {(Object.keys(HALLOWEEN_STYLES_CONFIG) as HalloweenStyle[]).map((styleKey) => {
                      const cfg = HALLOWEEN_STYLES_CONFIG[styleKey];
                      const isSelected = selectedHalloweenStyle === styleKey;
                      return (
                        <button
                          key={styleKey}
                          type="button"
                          onClick={() => setSelectedHalloweenStyle(styleKey)}
                          className={`p-3 rounded-2xl border text-left transition cursor-pointer flex items-start gap-3 ${
                            isSelected
                              ? 'border-orange-400 bg-orange-500/20 text-white shadow-md shadow-orange-500/20'
                              : 'border-white/10 bg-white/5 text-stone-300 hover:bg-white/10'
                          }`}
                        >
                          <div className="mt-0.5 shrink-0">
                            {styleKey === 'haunted_midnight' && <FullMoonSilhouetteSvg size={30} />}
                            {styleKey === 'witch_magic' && <WitchHatSvg size={28} />}
                            {styleKey === 'ghostly_fog' && <FloatingGhostSvg size={28} />}
                            {styleKey === 'pumpkin_patch' && <JackOLanternSvg size={28} glow={false} />}
                          </div>
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-white flex items-center gap-1.5">
                              <span>{cfg.label}</span>
                              {isSelected && <span className="text-[10px] text-orange-300 font-normal">● Active</span>}
                            </div>
                            <div className="text-[11px] text-stone-400 leading-tight mt-0.5">{cfg.desc}</div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                /* Standard Occasion Selector for Christmas/Holidays */
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-semibold text-stone-300 block">
                    Select Theme
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {[
                      { id: 'halloween', label: 'Halloween', desc: 'Spooky Wishes' },
                      { id: 'christmas', label: 'Christmas', desc: 'Merry Christmas' },
                      { id: 'newyear', label: 'New Year', desc: 'Happy 2026' },
                      { id: 'holiday', label: 'Winter Joy', desc: 'Warm Holidays' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setSelectedTheme(t.id as any)}
                        className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                          selectedTheme === t.id
                            ? 'border-amber-400 bg-amber-400/20 text-white font-bold'
                            : 'border-white/10 bg-white/5 text-stone-400 hover:bg-white/10'
                        }`}
                      >
                        <div className="text-xs">{t.label}</div>
                        <div className="text-[10px] text-stone-400 font-light truncate">{t.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Message Suggestions */}
              {isHalloween && (
                <div className="space-y-1.5 text-left">
                  <label className="text-xs font-semibold text-stone-200 block">
                    Pick a Wish Message (or write your own)
                  </label>
                  <div className="flex flex-col gap-1.5">
                    {HALLOWEEN_QUICK_MESSAGES.map((msg, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setCustomWishMessage(msg)}
                        className={`text-left text-xs p-2 rounded-xl border transition cursor-pointer ${
                          customWishMessage === msg
                            ? 'bg-orange-500/20 border-orange-400 text-white font-medium'
                            : 'bg-stone-900/60 border-white/10 text-stone-300 hover:bg-white/5'
                        }`}
                      >
                        "{msg}"
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={2}
                    value={customWishMessage}
                    onChange={(e) => setCustomWishMessage(e.target.value)}
                    placeholder="Custom greeting message (optional)..."
                    className="w-full px-4 py-2 mt-2 rounded-xl bg-stone-900/90 border border-white/15 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-orange-400"
                  />
                </div>
              )}

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={isCreating || !senderName.trim()}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-stone-950 font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-orange-500/30 transition transform active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
              >
                {isCreating ? (
                  <span>Generating Your Card...</span>
                ) : (
                  <>
                    <Send size={15} />
                    <span>Create & Get My Share Link</span>
                  </>
                )}
              </button>

              <p className="text-[11px] text-center text-stone-400">
                100% Free • No Sign-Up or App Required • Opens instantly on any phone or browser
              </p>
            </form>

            {/* Non-intrusive alternative link for users who explicitly want the full design studio */}
            <div className="pt-4 border-t border-white/10 text-center">
              <p className="text-xs text-stone-400">
                Looking for multi-layer canvas editing with custom photos and fonts?{' '}
                <Link to="/create" className="text-amber-400 hover:underline font-semibold inline-flex items-center gap-1">
                  <span>Open Full Card Studio on Web</span>
                  <ArrowRight size={12} />
                </Link>
              </p>
            </div>

          </div>
        </section>

      </main>

    </div>
  );
}
