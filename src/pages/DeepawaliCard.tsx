import React, { useState, useEffect } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import { 
  Send, 
  Copy, 
  Check, 
  Volume2, 
  VolumeX, 
  MessageCircle, 
  RotateCcw,
  Sparkles,
  Flame
} from 'lucide-react';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { globalSynth } from '../utils/audioSynth';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { useSiteConfig, getResolvedFestivalYear } from '../context/SiteConfigContext';
import { 
  FlickeringDiyaSvg, 
  SacredRangoliMandalaSvg, 
  SparklerFireworksLayer, 
  MarigoldGarlandSvg 
} from '../components/DeepawaliAssets';
import { db, doc, getDoc } from '../lib/firebase';
import { createShortCard, fetchCardBySlug } from '../lib/cardApi';
import type { StoredCardRecord } from '../types';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';

export interface DeepawaliThemeOption {
  id: string;
  name: string;
  subtitle: string;
  cardBg: string;
  borderColor: string;
  glowGradient: string;
  accentText: string;
  defaultMessage: string;
  renderIllustration: () => React.ReactNode;
}

const DEEPAWALI_THEMES: DeepawaliThemeOption[] = [
  {
    id: 'theme_golden_diya',
    name: 'Golden Diya & Rangoli',
    subtitle: 'Sacred Clay Lamp & Mandala',
    cardBg: 'from-[#2a1303] via-[#1a0a02] to-[#0c0401]',
    borderColor: 'border-amber-400/80',
    glowGradient: 'from-amber-600 via-yellow-500 to-orange-600',
    accentText: '#fde047',
    defaultMessage: 'May the divine light of Deepawali illuminate your life with peace, prosperity, good health, and boundless happiness! Shubh Deepawali!',
    renderIllustration: () => (
      <div className="relative flex flex-col items-center justify-center py-3">
        <SacredRangoliMandalaSvg size={110} className="opacity-90" />
        <div className="flex items-center justify-center gap-3 -mt-10 z-10">
          <FlickeringDiyaSvg size={58} />
          <FlickeringDiyaSvg size={74} />
          <FlickeringDiyaSvg size={58} />
        </div>
      </div>
    )
  },
  {
    id: 'theme_fireworks_sparkle',
    name: 'Midnight Fireworks & Joy',
    subtitle: 'Sparklers & Sky Lanterns',
    cardBg: 'from-[#140b2b] via-[#0d061c] to-[#05020a]',
    borderColor: 'border-purple-400/80',
    glowGradient: 'from-purple-600 via-indigo-500 to-amber-500',
    accentText: '#e879f9',
    defaultMessage: 'May the sparkling fireworks of Diwali banish all darkness and usher in an abundance of joyful moments, success, and laughter! Happy Diwali!',
    renderIllustration: () => (
      <div className="relative flex flex-col items-center justify-center py-3">
        <div className="flex items-center justify-center gap-2 mb-2">
          <Sparkles size={28} className="text-yellow-300 animate-spin" />
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-300">Auspicious Radiance</span>
          <Sparkles size={28} className="text-yellow-300 animate-spin" />
        </div>
        <div className="flex items-end justify-center gap-4">
          <FlickeringDiyaSvg size={62} />
          <SacredRangoliMandalaSvg size={84} />
          <FlickeringDiyaSvg size={62} />
        </div>
      </div>
    )
  },
  {
    id: 'theme_prosperity_laxmi',
    name: 'Maha Laxmi Prosperity',
    subtitle: 'Golden Lotus & Abundance',
    cardBg: 'from-[#300508] via-[#1c0305] to-[#0d0102]',
    borderColor: 'border-rose-400/80',
    glowGradient: 'from-red-600 via-amber-500 to-rose-700',
    accentText: '#fda4af',
    defaultMessage: 'May Goddess Lakshmi bestow her divine blessings of wealth, wisdom, and eternal prosperity upon you and your loved ones this festive season!',
    renderIllustration: () => (
      <div className="relative flex flex-col items-center justify-center py-3">
        <MarigoldGarlandSvg size={36} className="mb-2" />
        <div className="flex items-center justify-center gap-3">
          <FlickeringDiyaSvg size={66} />
          <div className="p-3 rounded-full bg-amber-500/10 border border-amber-400/40">
            <SacredRangoliMandalaSvg size={76} />
          </div>
          <FlickeringDiyaSvg size={66} />
        </div>
      </div>
    )
  },
  {
    id: 'theme_royal_peacock',
    name: 'Royal Peacock Radiance',
    subtitle: 'Emerald, Sapphire & Gold',
    cardBg: 'from-[#031d20] via-[#021114] to-[#01080a]',
    borderColor: 'border-emerald-400/80',
    glowGradient: 'from-teal-500 via-emerald-600 to-amber-500',
    accentText: '#6ee7b7',
    defaultMessage: 'Like the vibrant feathers of a royal peacock, may your Diwali celebration be filled with color, grace, harmony, and cherished togetherness!',
    renderIllustration: () => (
      <div className="relative flex flex-col items-center justify-center py-3">
        <SacredRangoliMandalaSvg size={94} className="opacity-95" />
        <div className="flex items-center justify-center gap-4 -mt-8 z-10">
          <FlickeringDiyaSvg size={64} />
          <FlickeringDiyaSvg size={64} />
        </div>
      </div>
    )
  }
];

export default function DeepawaliCard({ initialCard }: { initialCard?: StoredCardRecord } = {}) {
  const [searchParams] = useSearchParams();
  const { siteConfig } = useSiteConfig();
  const festivalYear = getResolvedFestivalYear(siteConfig.features?.festivalYear);

  const { wishId: paramWishId } = useParams<{ wishId?: string }>();
  const wishIdFromUrl = paramWishId || searchParams.get('id');
  const nameFromUrl = searchParams.get('from');
  const recipientFromUrl = searchParams.get('to');
  const msgFromUrl = searchParams.get('msg');
  const themeFromUrl = searchParams.get('dtheme');

  const [senderName, setSenderName] = useState<string>(
    () => initialCard?.senderName || initialCard?.payload?.senderName || ''
  );
  const [recipientName, setRecipientName] = useState<string>(
    () => initialCard?.recipientName || initialCard?.payload?.recipientName || ''
  );
  const [selectedThemeId, setSelectedThemeId] = useState<string>(
    () => initialCard?.themeId || initialCard?.payload?.deepawaliThemeId || themeFromUrl || DEEPAWALI_THEMES[0].id
  );
  const [customMessage, setCustomMessage] = useState<string>(
    () => initialCard?.message || initialCard?.payload?.customMessage || (msgFromUrl ? decodeURIComponent(msgFromUrl) : DEEPAWALI_THEMES[0].defaultMessage)
  );

  useEffect(() => {
    if (!wishIdFromUrl || initialCard) return;

    let isMounted = true;
    async function loadWishData() {
      const card = await fetchCardBySlug(wishIdFromUrl!);
      if (card && isMounted) {
        if (card.senderName || card.payload?.senderName) setSenderName(card.senderName || card.payload?.senderName);
        if (card.recipientName || card.payload?.recipientName) setRecipientName(card.recipientName || card.payload?.recipientName);
        if (card.message || card.payload?.customMessage) setCustomMessage(card.message || card.payload?.customMessage);
        if (card.themeId || card.payload?.deepawaliThemeId) setSelectedThemeId(card.themeId || card.payload?.deepawaliThemeId);
        return;
      }

      try {
        const snap = await getDoc(doc(db, 'interactive_wishes', wishIdFromUrl!));
        if (snap.exists() && isMounted) {
          const data = snap.data();
          if (data.senderName) setSenderName(data.senderName);
          if (data.recipientName) setRecipientName(data.recipientName);
          if (data.customMessage) setCustomMessage(data.customMessage);
          if (data.deepawaliThemeId) setSelectedThemeId(data.deepawaliThemeId);
          return;
        }
      } catch (err) {
        console.warn('Firestore Deepawali load fallback:', err);
      }

      try {
        const res = await fetch(`/api/interactive-wishes/${wishIdFromUrl}`);
        if (res.ok && isMounted) {
          const data = await res.json();
          if (data.senderName) setSenderName(data.senderName);
          if (data.recipientName) setRecipientName(data.recipientName);
          if (data.customMessage) setCustomMessage(data.customMessage);
          if (data.deepawaliThemeId) setSelectedThemeId(data.deepawaliThemeId);
        }
      } catch (err) {
        console.warn('Server Deepawali load fallback:', err);
      }
    }

    loadWishData();

    return () => {
      isMounted = false;
    };
  }, [wishIdFromUrl]);

  const [isOpened, setIsOpened] = useState<boolean>(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [justGenerated, setJustGenerated] = useState<boolean>(false);

  const activeTheme = DEEPAWALI_THEMES.find(t => t.id === selectedThemeId) || DEEPAWALI_THEMES[0];

  const currentSender = nameFromUrl ? decodeURIComponent(nameFromUrl) : (senderName.trim() || 'Someone special');
  const currentRecipient = recipientFromUrl ? decodeURIComponent(recipientFromUrl) : recipientName.trim();
  const hasSpecificReceivedWish = Boolean(initialCard || wishIdFromUrl || nameFromUrl);

  // SEO Schema
  const currentPath = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') : '/diwali';
  const canonicalPath = currentPath && (currentPath.includes('diwali') || currentPath.includes('deepawali'))
    ? currentPath
    : '/diwali';
  const canonicalUrl = `https://preciouswishes.com${canonicalPath}`;

  const diwaliSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": `PreciousWishes - Deepawali Festival of Lights Wishes & E-Cards ${festivalYear}`,
    "description": `Send authentic Deepawali (Diwali) greeting cards online with glowing clay diyas, rangoli designs, sparkler fireworks, and spiritual blessings.`,
    "url": canonicalUrl,
    "applicationCategory": "GreetingCardApplication",
    "operatingSystem": "All"
  };

  useDocumentMetadata({
    title: hasSpecificReceivedWish
      ? (currentRecipient
          ? `A special card for ${currentRecipient}${currentSender && currentSender !== 'Someone special' ? ` from ${currentSender}` : ''}`
          : currentSender && currentSender !== 'A Caring Friend'
            ? `You received a 3D musical card from ${currentSender}`
            : `A special card just for you`)
      : `Free Deepawali (Diwali) Cards & Wishes ${festivalYear}`,
    description: hasSpecificReceivedWish
      ? 'Tap to break the wax seal and open your animated greeting card.'
      : `Send beautiful Deepawali greeting cards online. Choose luminous diya themes, customize personal blessings, and share via WhatsApp.`,
    keywords: `diwali cards, deepawali greeting cards, shubh deepawali wishes ${festivalYear}, diwali greetings online, send diwali card whatsapp, rangoli ecard`,
    canonicalUrl: initialCard ? `https://preciouswishes.com/c/${initialCard.slug}` : canonicalUrl,
    ogImage: initialCard
      ? `https://preciouswishes.com/api/og?slug=${encodeURIComponent(initialCard.slug)}&r=${encodeURIComponent(currentRecipient)}&s=${encodeURIComponent(currentSender)}&occ=deepawali`
      : 'https://preciouswishes.com/og-envelope.png',
    noindex: hasSpecificReceivedWish,
    structuredData: diwaliSchema
  });

  const toggleMusic = () => {
    if (isMusicPlaying) {
      globalSynth.stop();
      setIsMusicPlaying(false);
    } else {
      globalSynth.playMelody('deepawali', 'celeste');
      setIsMusicPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      globalSynth.stop();
    };
  }, []);

  const handleGenerateWish = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanSender = senderName.trim();
    if (!cleanSender && !recipientName.trim()) return;

    const payload = {
      senderName: cleanSender,
      recipientName: recipientName.trim(),
      customMessage: customMessage.trim() || activeTheme.defaultMessage,
      theme: 'deepawali',
      deepawaliThemeId: selectedThemeId,
      year: festivalYear,
      createdAt: new Date().toISOString()
    };

    const result = await createShortCard({
      cardType: 'deepawali',
      recipientName: recipientName.trim(),
      senderName: cleanSender,
      title: activeTheme.name,
      message: payload.customMessage,
      occasion: 'deepawali',
      themeId: selectedThemeId,
      payload,
    });

    setShareUrl(result.url);
    setJustGenerated(true);
    setIsOpened(true);

    try {
      globalSynth.playMelody('deepawali', 'celeste');
      setIsMusicPlaying(true);
    } catch {}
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
    const sName = currentSender;
    const rName = currentRecipient;
    const msg = rName
      ? `Shubh Deepawali ${rName}! ${sName} sent you an auspicious Deepawali greeting card on PreciousWishes. Open your card here: ${url}`
      : `Shubh Deepawali! ${sName} sent you an interactive festival greeting card on PreciousWishes. Open your card here: ${url}`;
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#180902] via-[#0d0401] to-[#040100] text-stone-100 font-sans relative overflow-x-hidden">
      
      {/* Background Sparkler Fireworks Canvas */}
      <SparklerFireworksLayer />

      {/* Floating Header */}
      <header className="sticky top-0 z-30 bg-stone-950/85 backdrop-blur-md border-b border-amber-500/20 px-4 sm:px-8 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group cursor-pointer">
          <CatHeartLogo size={32} />
          <span className="font-serif font-bold text-sm sm:text-base text-white group-hover:text-amber-400 transition">
            PreciousWishes
          </span>
          <span className="ml-1 text-[10px] bg-gradient-to-r from-amber-600 to-orange-600 text-white font-extrabold px-2.5 py-0.5 rounded-full border border-amber-400/40 uppercase tracking-widest">
            Deepawali {festivalYear}
          </span>
        </Link>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={toggleMusic}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
              isMusicPlaying
                ? 'bg-gradient-to-r from-amber-400 to-orange-400 text-stone-950 border-amber-300 shadow-md animate-pulse'
                : 'bg-white/10 text-stone-300 border-white/20 hover:bg-white/20'
            }`}
          >
            {isMusicPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span className="hidden sm:inline">{isMusicPlaying ? 'Diwali Raag Playing' : 'Play Festive Music'}</span>
          </button>

          <Link
            to="/create"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 text-stone-200 transition border border-white/15"
          >
            <span>Design Studio</span>
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 w-full max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
        
        {/* Banner Headline */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-semibold">
            <Flame size={13} className="text-amber-400" />
            <span>Festival of Lights {festivalYear}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight drop-shadow-md">
            {hasSpecificReceivedWish ? (
              <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400 bg-clip-text text-transparent">
                {currentRecipient
                  ? `Shubh Deepawali, ${currentRecipient}!`
                  : `"${currentSender} wished you a Happy Deepawali!"`}
              </span>
            ) : (
              <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-orange-400 bg-clip-text text-transparent">
                Shubh Deepawali Wishes & Greeting Cards
              </span>
            )}
          </h1>

          <p className="text-xs sm:text-sm text-stone-300 font-light max-w-lg mx-auto">
            {hasSpecificReceivedWish
              ? 'A personalized Deepawali blessing is waiting inside this sealed envelope. Tap the diya wax seal to open your card!'
              : 'Create and send luminous Deepawali greeting cards to family and friends in seconds!'}
          </p>
        </div>

        {/* ========================================================================= */}
        {/* THE INTERACTIVE CARD DISPLAY CONTAINER (SEALED OR OPENED)                 */}
        {/* ========================================================================= */}
        <div className="w-full max-w-xl mx-auto">
          {!isOpened ? (
            /* SEALED ENVELOPE VIEW */
            <div
              onClick={() => {
                setIsOpened(true);
                if (!isMusicPlaying) {
                  try {
                    globalSynth.playMelody('deepawali', 'celeste');
                    setIsMusicPlaying(true);
                  } catch {}
                }
              }}
              className="relative group cursor-pointer transform hover:-translate-y-1 transition duration-300"
            >
              {/* Outer Glow */}
              <div className="absolute -inset-2 bg-gradient-to-r from-amber-500 via-orange-500 to-yellow-600 rounded-3xl opacity-50 blur-xl group-hover:opacity-85 transition duration-500" />

              {/* Envelope Body */}
              <div className="relative bg-gradient-to-b from-[#3a1505] via-[#240a02] to-[#120300] border-2 border-amber-400/80 rounded-3xl p-8 sm:p-12 shadow-2xl overflow-hidden flex flex-col items-center justify-center min-h-[380px] text-center">
                
                {/* Decorative Corners */}
                <div className="absolute top-4 left-4 select-none opacity-80"><FlickeringDiyaSvg size={30} /></div>
                <div className="absolute top-4 right-4 select-none opacity-80"><FlickeringDiyaSvg size={30} /></div>
                <div className="absolute bottom-4 left-6 select-none opacity-80"><MarigoldGarlandSvg size={28} /></div>
                <div className="absolute bottom-4 right-6 select-none opacity-80"><MarigoldGarlandSvg size={28} /></div>

                {/* Wax Stamp */}
                <div className="relative z-10 space-y-4 flex flex-col items-center">
                  <div className="w-22 h-22 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-300 p-1 shadow-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition duration-300 border-2 border-amber-100">
                    <div className="w-full h-full rounded-full bg-[#200801] border border-amber-300/50 flex flex-col items-center justify-center shadow-inner">
                      <FlickeringDiyaSvg size={44} />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] uppercase tracking-widest text-amber-300 font-bold block">
                      Auspicious Deepawali Delivery {festivalYear}
                    </span>
                    <h2 className="text-xl sm:text-2xl font-serif text-white font-semibold">
                      From: <span className="underline decoration-amber-400 decoration-2">{currentSender}</span>
                    </h2>
                  </div>

                  <div className="pt-2">
                    <span className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-stone-950 font-extrabold text-xs uppercase tracking-wider shadow-lg group-hover:shadow-amber-400/50 group-hover:scale-105 transition">
                      <span>Tap Diya Seal to Open</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            /* OPENED INTERACTIVE CARD VIEW */
            <div className="relative animate-fadeIn">
              <div className={`absolute -inset-2 bg-gradient-to-r ${activeTheme.glowGradient} rounded-3xl opacity-60 blur-xl`} />

              <div className={`relative bg-gradient-to-b ${activeTheme.cardBg} ${activeTheme.borderColor} border-2 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden text-center space-y-6`}>
                
                {/* Header */}
                <div className="relative z-10 flex items-center justify-between border-b border-amber-400/20 pb-4">
                  <FlickeringDiyaSvg size={28} />
                  <span className="text-[11px] font-mono tracking-widest text-amber-300 uppercase font-bold flex items-center gap-1.5">
                    <Flame size={12} className="text-amber-400" />
                    <span>{activeTheme.name} • {festivalYear}</span>
                  </span>
                  <FlickeringDiyaSvg size={28} />
                </div>

                {/* Centerpiece Vector Illustration */}
                <div className="relative z-10">
                  {activeTheme.renderIllustration()}
                </div>

                {/* Message */}
                <div className="relative z-10 space-y-3 px-2 sm:px-6">
                  <p className="text-xs uppercase font-mono tracking-widest text-amber-300/90 font-bold">
                    Divine Festival Blessings
                  </p>
                  
                  <h3 className="text-2xl sm:text-3xl font-serif text-white font-bold leading-snug">
                    {currentRecipient
                      ? `"${currentSender} wished you a Happy Deepawali, ${currentRecipient}!"`
                      : `"${currentSender} wished you a joyful Shubh Deepawali!"`}
                  </h3>

                  <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed max-w-md mx-auto pt-1 font-serif italic">
                    "{customMessage || activeTheme.defaultMessage}"
                  </p>
                </div>

                {/* Footer and Close Button */}
                <div className="relative z-10 pt-4 border-t border-amber-400/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
                  <span className="text-stone-300">
                    Sent with love & blessings from <strong className="text-amber-300">{currentSender}</strong>
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsOpened(false)}
                    className="text-[11px] text-amber-300 hover:text-amber-200 flex items-center gap-1 cursor-pointer transition"
                  >
                    <RotateCcw size={12} />
                    <span>Close Envelope</span>
                  </button>
                </div>

                {/* Share Link when generated */}
                {justGenerated && (
                  <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-400/40 space-y-3 text-left">
                    <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                      <Check size={14} className="text-emerald-400" />
                      <span>Your Deepawali Card Link is Ready!</span>
                    </span>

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

                    <button
                      type="button"
                      onClick={shareViaWhatsApp}
                      className="w-full py-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer shadow-md"
                    >
                      <MessageCircle size={15} />
                      <span>Send via WhatsApp</span>
                    </button>
                  </div>
                )}

              </div>
            </div>
          )}
        </div>

        {/* Quick Share Buttons */}
        {hasSpecificReceivedWish && (
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={copyToClipboard}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-white font-semibold transition cursor-pointer active:scale-95 shadow-md"
            >
              {isCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
              <span>{isCopied ? 'Link Copied!' : 'Copy Card Link'}</span>
            </button>

            <button
              type="button"
              onClick={shareViaWhatsApp}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba5a] text-stone-950 font-bold text-xs transition cursor-pointer active:scale-95 shadow-md"
            >
              <MessageCircle size={15} className="text-stone-950" />
              <span>Share on WhatsApp</span>
            </button>
          </div>
        )}

        {/* ========================================================================= */}
        {/* CARD CREATOR SECTION (Create Your Own Deepawali Card)                     */}
        {/* ========================================================================= */}
        <section className="w-full max-w-4xl mx-auto rounded-3xl bg-stone-900/90 border border-amber-500/30 p-6 sm:p-8 backdrop-blur-md shadow-2xl space-y-8">
          <div className="text-center space-y-1">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-amber-400">
              Personalized Festival Greetings
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Send Your Deepawali Wish Card
            </h2>
            <p className="text-xs text-stone-400 max-w-md mx-auto">
              Pick a sacred theme, enter names, write your blessing, and send an interactive greeting card to friends and family!
            </p>
          </div>

          <form onSubmit={handleGenerateWish} className="space-y-6">
            {/* Theme Selector */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-amber-300 uppercase tracking-wider block">
                Choose a Deepawali Theme:
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {DEEPAWALI_THEMES.map(theme => {
                  const isSelected = selectedThemeId === theme.id;
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => {
                        setSelectedThemeId(theme.id);
                        if (!customMessage || DEEPAWALI_THEMES.some(t => t.defaultMessage === customMessage)) {
                          setCustomMessage(theme.defaultMessage);
                        }
                      }}
                      className={`p-4 rounded-2xl border text-left transition cursor-pointer flex flex-col justify-between h-36 ${
                        isSelected
                          ? 'bg-amber-950/60 border-amber-400 ring-2 ring-amber-400/50 shadow-lg'
                          : 'bg-stone-950/40 border-stone-800 hover:border-amber-500/40'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-serif font-bold text-white">{theme.name}</span>
                        {isSelected && <Check size={14} className="text-amber-400" />}
                      </div>
                      <p className="text-[11px] text-stone-400 leading-snug">{theme.subtitle}</p>
                      <span className="text-[10px] font-mono text-amber-300 font-semibold">Select Theme</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Name Inputs */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-300">Your Name (Sender):</label>
                <input
                  type="text"
                  placeholder="e.g. Rahul, Priya & Family"
                  value={senderName}
                  onChange={e => setSenderName(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-700 focus:border-amber-400 rounded-xl px-4 py-2.5 text-xs text-white placeholder-stone-500 focus:outline-none"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-stone-300">Recipient's Name (Optional):</label>
                <input
                  type="text"
                  placeholder="e.g. Grandma, Uncle Dave, Dear Friends"
                  value={recipientName}
                  onChange={e => setRecipientName(e.target.value)}
                  className="w-full bg-stone-950 border border-stone-700 focus:border-amber-400 rounded-xl px-4 py-2.5 text-xs text-white placeholder-stone-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Custom Message */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-stone-300">Custom Blessing / Message:</label>
              <textarea
                rows={3}
                value={customMessage}
                onChange={e => setCustomMessage(e.target.value)}
                className="w-full bg-stone-950 border border-stone-700 focus:border-amber-400 rounded-xl p-3.5 text-xs text-white placeholder-stone-500 focus:outline-none leading-relaxed"
                placeholder="Write your heartfelt festive wish..."
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 text-stone-950 font-extrabold text-sm uppercase tracking-wider shadow-xl hover:shadow-amber-400/30 transition transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer flex items-center justify-center gap-2"
            >
              <Send size={16} />
              <span>Create Deepawali Card Link</span>
            </button>
          </form>
        </section>

        {/* RELATED CELEBRATION OCCASIONS & WISHES DIRECTORY */}
        <PopularWishesDirectory
          currentCategory="diwali"
          title="Explore More Festive Keepsakes & Occasion Cards"
          subtitle="Discover digital greeting cards for birthdays, congratulations, Christmas, and everyday sunshine with 3D envelope physics."
          limit={8}
        />

      </main>
    </div>
  );
}
