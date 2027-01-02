import React, { useState, useEffect, useRef } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import { 
  Send, 
  Copy, 
  Check, 
  Volume2, 
  VolumeX, 
  Heart, 
  ArrowRight, 
  MessageCircle, 
  RotateCcw
} from 'lucide-react';
import { db, doc, getDoc } from '../lib/firebase';
import { createShortCard, fetchCardBySlug } from '../lib/cardApi';
import type { StoredCardRecord } from '../types';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { globalSynth } from '../utils/audioSynth';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { useSiteConfig, getResolvedFestivalYear } from '../context/SiteConfigContext';
import {
  HighQualityChristmasTreeSvg,
  SnowfallAnimationLayer,
  GoldenBellClusterSvg,
  ChristmasHollySvg
} from '../components/ChristmasAssets';
import RecipientReturnCard from '../components/RecipientReturnCard';

export interface WishCardProps {
  defaultTheme?: 'christmas' | 'newyear' | 'holiday';
  initialCard?: StoredCardRecord;
}

export interface WishCardData {
  id: string;
  senderName: string;
  recipientName?: string;
  mode?: 'sender' | 'recipient';
  theme: 'christmas' | 'newyear' | 'holiday';
  customMessage?: string;
  createdAt?: string;
  views?: number;
}

export default function WishCard({ defaultTheme, initialCard }: WishCardProps = {}) {
  const { siteConfig } = useSiteConfig();
  const [searchParams] = useSearchParams();
  const { wishId: paramWishId } = useParams<{ wishId?: string }>();
  const wishIdFromUrl = paramWishId || searchParams.get('id') || searchParams.get('w');
  const nameFromUrl = searchParams.get('from') || searchParams.get('sender') || searchParams.get('name');
  const recipientFromUrl = searchParams.get('to') || searchParams.get('recipient');
  const modeFromUrl = (searchParams.get('mode') as 'sender' | 'recipient') || (nameFromUrl && !recipientFromUrl ? 'sender' : recipientFromUrl ? 'recipient' : 'sender');
  const themeFromUrl = searchParams.get('theme') as any;
  const msgFromUrl = searchParams.get('msg');

  const computedInitialTheme: 'christmas' | 'newyear' | 'holiday' =
    defaultTheme ||
    (themeFromUrl && ['christmas', 'newyear', 'holiday'].includes(themeFromUrl) ? themeFromUrl : null) ||
    'newyear';

  // Input state for creating own card
  const [senderName, setSenderName] = useState<string>('');
  const [selectedTheme, setSelectedTheme] = useState<'christmas' | 'newyear' | 'holiday'>(computedInitialTheme);
  const [customWishMessage, setCustomWishMessage] = useState<string>('');
  
  // Card Display State
  const [activeWish, setActiveWish] = useState<WishCardData | null>(null);
  const [, setIsLoading] = useState<boolean>(true);
  
  // Interaction & UI State
  const [isCopied, setIsCopied] = useState<boolean>(false);
  const [shareUrl, setShareUrl] = useState<string>('');
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const [isOpened, setIsOpened] = useState<boolean>(false);
  const [isCreating, setIsCreating] = useState<boolean>(false);
  const [justGenerated, setJustGenerated] = useState<boolean>(false);
  
  const generatorRef = useRef<HTMLDivElement>(null);

  const festivalYear = getResolvedFestivalYear(siteConfig.features?.festivalYear);

  // Names
  const currentRecipient = activeWish?.recipientName || (recipientFromUrl ? decodeURIComponent(recipientFromUrl) : '');

  // Audio helper (legacy saved Christmas cards still play their saved melody; default is festive chime)
  const toggleMusic = () => {
    if (isMusicPlaying) {
      globalSynth.stop();
      setIsMusicPlaying(false);
    } else {
      const track = selectedTheme === 'christmas' ? 'christmas' : 'festive';
      const inst = selectedTheme === 'christmas' ? 'celeste' : 'chime';
      globalSynth.playMelody(track, inst);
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
      if (initialCard) {
        const p = initialCard.payload || {};
        const wishObj: WishCardData = {
          id: initialCard.slug,
          senderName: initialCard.senderName || p.senderName || 'Someone special',
          recipientName: initialCard.recipientName || p.recipientName,
          mode: p.mode || (initialCard.recipientName ? 'recipient' : 'sender'),
          theme: (['christmas', 'newyear', 'holiday'].includes(p.theme) ? p.theme : computedInitialTheme) as WishCardData['theme'],
          customMessage: initialCard.message || p.customMessage,
          createdAt: initialCard.createdAt,
        };
        setActiveWish(wishObj);
        setSelectedTheme(wishObj.theme);
        if (wishObj.customMessage) setCustomWishMessage(wishObj.customMessage);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);

      // 1. If ID parameter is provided, check unified card API first, then Firestore / server fallback
      if (wishIdFromUrl) {
        try {
          const card = await fetchCardBySlug(wishIdFromUrl);
          if (card) {
            const p = card.payload || {};
            const data: WishCardData = {
              id: card.slug,
              senderName: card.senderName || p.senderName || 'Someone special',
              recipientName: card.recipientName || p.recipientName,
              mode: p.mode || (card.recipientName ? 'recipient' : 'sender'),
              theme: (['christmas', 'newyear', 'holiday'].includes(p.theme) ? p.theme : computedInitialTheme) as WishCardData['theme'],
              customMessage: card.message || p.customMessage,
              createdAt: card.createdAt,
            };
            setActiveWish(data);
            setSelectedTheme(data.theme || computedInitialTheme);
            if (data.customMessage) setCustomWishMessage(data.customMessage);
            setIsLoading(false);
            return;
          }
        } catch {}

        try {
          const docRef = doc(db, 'interactive_wishes', wishIdFromUrl);
          const snap = await getDoc(docRef);
          if (snap.exists()) {
            const data = snap.data() as WishCardData;
            const safeTheme = ['christmas', 'newyear', 'holiday'].includes(data.theme) ? data.theme : computedInitialTheme;
            setActiveWish({ ...data, theme: safeTheme });
            setSelectedTheme(safeTheme);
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
            const safeTheme = ['christmas', 'newyear', 'holiday'].includes(data.theme) ? data.theme : computedInitialTheme;
            setActiveWish({ ...data, theme: safeTheme });
            setSelectedTheme(safeTheme);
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

      // 2. If query params provided directly (?from=Alex&to=Sarah&theme=...)
      if (nameFromUrl || recipientFromUrl) {
        const decodedSender = nameFromUrl ? decodeURIComponent(nameFromUrl) : '';
        const decodedRecipient = recipientFromUrl ? decodeURIComponent(recipientFromUrl) : '';
        const decodedMsg = msgFromUrl ? decodeURIComponent(msgFromUrl) : undefined;
        setActiveWish({
          id: 'shared',
          senderName: decodedSender,
          recipientName: decodedRecipient,
          mode: modeFromUrl,
          theme: computedInitialTheme,
          customMessage: decodedMsg
        });
        setSelectedTheme(computedInitialTheme);
        if (decodedMsg) setCustomWishMessage(decodedMsg);
        setIsLoading(false);
        return;
      }

      // 3. Default state (neutral warm / New Year 2027, no Santa or Christmas default)
      setActiveWish({
        id: 'default',
        senderName: 'PreciousWishes',
        theme: computedInitialTheme
      });
      setSelectedTheme(computedInitialTheme);
      setIsLoading(false);
    };

    loadWish();
  }, [wishIdFromUrl, nameFromUrl, recipientFromUrl, modeFromUrl, themeFromUrl, msgFromUrl, computedInitialTheme]);

  // Handle building new wish
  const handleGenerateWish = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    if (!cleanName) return;

    setIsCreating(true);

    const wishPayload: WishCardData = {
      id: 'pending',
      senderName: cleanName,
      theme: selectedTheme,
      customMessage: customWishMessage.trim() || undefined,
      createdAt: new Date().toISOString()
    };

    const result = await createShortCard({
      cardType: selectedTheme === 'christmas' ? 'christmas' : 'new-year',
      senderName: cleanName,
      message: customWishMessage.trim() || undefined,
      occasion: selectedTheme,
      themeId: selectedTheme,
      payload: wishPayload as any,
    });

    wishPayload.id = result.slug;
    const shortUrl = result.url;
    setShareUrl(shortUrl);
    setActiveWish(wishPayload);
    setJustGenerated(true);
    setIsOpened(true);
    setIsCreating(false);

    // Auto-start melody
    try {
      const track = selectedTheme === 'christmas' ? 'christmas' : 'festive';
      const inst = selectedTheme === 'christmas' ? 'celeste' : 'chime';
      globalSynth.playMelody(track, inst);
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
    const text = encodeURIComponent(`${name} sent you an interactive greeting card on PreciousWishes! Open your card here: ${url}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const currentDisplayName =
    activeWish?.senderName && activeWish.senderName !== 'Santa & PreciousWishes'
      ? activeWish.senderName
      : 'Someone special';

  const isSharedRecipientCard = Boolean(activeWish && activeWish.id !== 'default');

  useDocumentMetadata({
    title: isSharedRecipientCard
      ? (selectedTheme === 'newyear'
          ? `Happy New Year 2027${currentRecipient ? ` for ${currentRecipient}` : ''}${currentDisplayName && currentDisplayName !== 'Someone special' ? ` from ${currentDisplayName}` : ''}`
          : currentRecipient
            ? `A special card for ${currentRecipient}${currentDisplayName && currentDisplayName !== 'Someone special' ? ` from ${currentDisplayName}` : ''}`
            : currentDisplayName && currentDisplayName !== 'A Caring Friend'
              ? `You received a 3D musical card from ${currentDisplayName}`
              : `A special card just for you`)
      : (selectedTheme === 'newyear' ? "Happy New Year 2027 Wishes & Cards" : "Send a Warm Seasonal Wish Card"),
    description: isSharedRecipientCard
      ? (selectedTheme === 'newyear'
          ? `Tap to open this Happy New Year 2027 wish from ${currentDisplayName}.`
          : "Tap to break the wax seal and open your animated greeting card.")
      : (selectedTheme === 'newyear'
          ? "Create and send Happy New Year 2027 digital greeting cards with instant share links."
          : "Create and send warm, interactive seasonal greeting wish cards. Tap to open the envelope and share your own wish."),
    keywords: "new year 2027 card, seasonal wish card, interactive greeting card, free wish sender",
    ogImage: initialCard
      ? `https://preciouswishes.com/api/og?slug=${encodeURIComponent(initialCard.slug)}&r=${encodeURIComponent(currentRecipient || '')}&s=${encodeURIComponent(currentDisplayName || '')}&theme=${selectedTheme === 'christmas' ? 'christmas' : 'newyear'}&occ=${selectedTheme === 'christmas' ? 'christmas' : 'new-year'}`
      : 'https://preciouswishes.com/og-envelope.png',
    noindex: isSharedRecipientCard
  });

  // Render Theme Centerpiece Graphic using pristine vector artwork
  const renderCenterpieceIllustration = () => {
    if (selectedTheme === 'newyear') {
      return (
        <div className="relative flex flex-col items-center justify-center py-2 animate-fadeIn">
          {/* Champagne Coupes & Fireworks New Year 2027 SVG */}
          <svg
            width="160"
            height="140"
            viewBox="0 0 160 140"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-label="New Year 2027 fireworks and champagne toast"
          >
            {/* Fireworks bursts */}
            <g stroke="#FBBF24" strokeWidth="1.8" strokeLinecap="round" opacity="0.9">
              <line x1="34" y1="22" x2="34" y2="10" />
              <line x1="34" y1="46" x2="34" y2="58" />
              <line x1="16" y1="34" x2="8" y2="34" />
              <line x1="52" y1="34" x2="60" y2="34" />
              <line x1="21" y1="21" x2="14" y2="14" />
              <line x1="47" y1="21" x2="54" y2="14" />
              <line x1="21" y1="47" x2="14" y2="54" />
              <line x1="47" y1="47" x2="54" y2="54" />
            </g>
            <g stroke="#FDE68A" strokeWidth="1.6" strokeLinecap="round" opacity="0.85">
              <line x1="126" y1="20" x2="126" y2="10" />
              <line x1="126" y1="42" x2="126" y2="52" />
              <line x1="110" y1="31" x2="102" y2="31" />
              <line x1="142" y1="31" x2="150" y2="31" />
              <line x1="115" y1="20" x2="109" y2="14" />
              <line x1="137" y1="20" x2="143" y2="14" />
              <line x1="115" y1="42" x2="109" y2="48" />
              <line x1="137" y1="42" x2="143" y2="48" />
            </g>
            <circle cx="80" cy="22" r="2.5" fill="#FDE68A" />
            <circle cx="68" cy="36" r="1.8" fill="#F59E0B" />
            <circle cx="92" cy="34" r="1.8" fill="#F59E0B" />
            {/* Left champagne flute */}
            <g transform="rotate(-12 66 96)">
              <path d="M56 54 H76 L72 86 C71.5 91 60.5 91 60 86 Z" fill="#FDE68A" fillOpacity="0.22" stroke="#FBBF24" strokeWidth="2" />
              <path d="M58 68 H74 L72 84 C71.5 89 60.5 89 60 84 Z" fill="#F59E0B" fillOpacity="0.72" />
              <line x1="66" y1="90" x2="66" y2="120" stroke="#FBBF24" strokeWidth="2.2" />
              <line x1="54" y1="120" x2="78" y2="120" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
            </g>
            {/* Right champagne flute */}
            <g transform="rotate(12 94 96)">
              <path d="M84 54 H104 L100 86 C99.5 91 88.5 91 88 86 Z" fill="#FDE68A" fillOpacity="0.22" stroke="#FBBF24" strokeWidth="2" />
              <path d="M86 68 H102 L100 84 C99.5 89 88.5 89 88 84 Z" fill="#F59E0B" fillOpacity="0.72" />
              <line x1="94" y1="90" x2="94" y2="120" stroke="#FBBF24" strokeWidth="2.2" />
              <line x1="82" y1="120" x2="106" y2="120" stroke="#FBBF24" strokeWidth="2.4" strokeLinecap="round" />
            </g>
            {/* Sparkles & bubbles */}
            <circle cx="80" cy="48" r="2.2" fill="#FEF3C7" />
            <circle cx="74" cy="40" r="1.5" fill="#FDE68A" />
            <circle cx="86" cy="41" r="1.5" fill="#FDE68A" />
          </svg>
          <div className="flex items-center justify-center gap-3 pt-2">
            <span className="w-6 h-px bg-amber-300/60" />
            <span className="text-[11px] font-mono tracking-widest text-amber-300 uppercase font-bold">
              Happy New Year 2027
            </span>
            <span className="w-6 h-px bg-amber-300/60" />
          </div>
        </div>
      );
    }

    if (selectedTheme === 'christmas') {
      return (
        <div className="relative flex flex-col items-center justify-center py-2 animate-fadeIn">
          {/* Legacy saved Christmas wish centerpiece */}
          <HighQualityChristmasTreeSvg size={156} twinkle={true} />
          <div className="flex items-center justify-center gap-3 pt-3">
            <ChristmasHollySvg size={24} />
            <span className="text-[11px] font-mono tracking-widest text-amber-300 uppercase font-bold">
              Warm Season's Blessings {festivalYear}
            </span>
            <ChristmasHollySvg size={24} />
          </div>
        </div>
      );
    }

    return (
      <div className="relative flex flex-col items-center justify-center py-4 animate-fadeIn">
        <svg width="140" height="110" viewBox="0 0 140 110" fill="none" aria-label="Fine line botanical wish illustration">
          <path d="M70 98 C70 76 70 58 70 36" stroke="#C8A96A" strokeWidth="1.2" strokeLinecap="round" />
          <path d="M70 74 C56 70 46 62 40 54 C52 54 62 60 70 68" stroke="#C8A96A" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M70 68 C84 64 94 56 100 48 C88 48 78 54 70 62" stroke="#C8A96A" strokeWidth="1.1" strokeLinejoin="round" />
          <path d="M70 38 C60 28 60 16 70 8 C80 16 80 28 70 38 Z" stroke="#F2E8D5" strokeWidth="1.2" fill="rgba(200,169,106,0.12)" />
          <path d="M70 38 C54 34 44 26 42 16 C54 18 64 26 70 38 Z" stroke="#C8A96A" strokeWidth="1.1" fill="rgba(200,169,106,0.08)" />
          <path d="M70 38 C86 34 96 26 98 16 C86 18 76 26 70 38 Z" stroke="#C8A96A" strokeWidth="1.1" fill="rgba(200,169,106,0.08)" />
        </svg>
        <div className="flex items-center justify-center gap-3 pt-2">
          <span className="w-6 h-px bg-amber-300/60" />
          <span className="text-[11px] font-mono tracking-widest text-amber-300 uppercase font-bold">
            Warm Seasonal Wishes {festivalYear}
          </span>
          <span className="w-6 h-px bg-amber-300/60" />
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#0c121c] text-stone-100 font-sans selection:bg-orange-500 selection:text-white relative overflow-x-hidden">
      
      {/* Dynamic Background Atmosphere */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-red-950/20 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-0 right-1/4 w-[700px] h-[700px] bg-emerald-950/20 rounded-full blur-[160px]" />
      </div>

      {/* Atmospheric Falling Particle System across Full Screen Width */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {Array.from({ length: 24 }).map((_, i) => (
          <span
            key={i}
            className="absolute select-none pointer-events-none"
            style={{
              left: `${(i * 4.2) % 98}%`,
              top: `-8%`,
              animation: `snowFall ${8 + (i % 8) * 1.8}s linear infinite`,
              animationDelay: `${(i * 0.45)}s`,
              opacity: (i % 4 === 0) ? 0.75 : 0.45
            }}
          >
            <span
              className="block rounded-full bg-white/70"
              style={{
                width: `${(i % 3) * 2 + 3}px`,
                height: `${(i % 3) * 2 + 3}px`,
                filter: 'blur(0.5px)'
              }}
            />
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
      `}</style>

      {/* Top Floating Full-Width Sub-Header */}
      <header className="sticky top-0 z-30 bg-stone-950/85 backdrop-blur-md border-b border-white/10 px-4 sm:px-8 lg:px-12 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2.5 group cursor-pointer">
          <CatHeartLogo size={32} />
          <span className="font-serif font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-amber-400 transition">
            PreciousWishes
          </span>
          <span className="ml-1 text-[10px] bg-red-600/80 border-red-400/40 text-white font-extrabold px-2.5 py-0.5 rounded-full border uppercase tracking-widest">
            {selectedTheme === 'newyear' ? 'New Year 2027' : 'Holiday Greetings'}
          </span>
        </Link>

        <div className="flex items-center gap-3">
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
            <span className="hidden sm:inline">{isMusicPlaying ? (selectedTheme === 'newyear' ? 'New Year Chimes Playing' : 'Holiday Chimes Playing') : 'Play Ambient Music'}</span>
          </button>

          {/* Quick link to main card editor */}
          <Link
            to="/create"
            className="hidden sm:inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 text-stone-200 transition border border-white/15"
          >
            <span>Design Studio</span>
          </Link>
        </div>
      </header>

      {/* EXPANSIVE FULL-WIDTH CONTAINER */}
      <main className="relative z-10 w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-6 sm:py-10 space-y-16">

        {/* INTERACTIVE CARD VIEW */}
        <section id="interactive-card-anchor" className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-start">
          
          {/* THE INTERACTIVE WISH CARD & ENVELOPE */}
          <div className="lg:col-span-7 flex flex-col items-center text-center space-y-6">
            
            {/* Headline Banner */}
            <div className="space-y-2 max-w-2xl mx-auto animate-fadeIn">
              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-bold text-white tracking-tight drop-shadow-md">
                <span className="text-amber-300">{currentDisplayName}</span>
                <br />
                <span className="bg-gradient-to-r from-amber-200 via-stone-100 to-amber-300 bg-clip-text text-transparent">
                  {selectedTheme === 'newyear'
                    ? 'Wished You a Happy New Year 2027'
                    : selectedTheme === 'christmas'
                      ? 'Wished You Merry Christmas'
                      : 'Someone wished you something special'}
                </span>
              </h1>
              
              <p className="text-xs sm:text-sm text-stone-300 font-light max-w-lg mx-auto">
                {!isOpened 
                  ? (selectedTheme === 'newyear'
                      ? 'A personalized New Year 2027 greeting is waiting inside this card. Tap the envelope to unwrap your wish!'
                      : 'A personalized seasonal greeting is waiting inside this festive card. Tap the envelope to unwrap your wish!')
                  : (selectedTheme === 'newyear'
                      ? 'Warm wishes for fresh beginnings and bright days in 2027!'
                      : 'Warm blessings, holiday peace, and festive cheer sent specially to you!')}
              </p>
            </div>

            {/* THE INTERACTIVE CARD DISPLAY CONTAINER */}
            <div className="w-full max-w-xl mx-auto">
              {!isOpened ? (
                /* SEALED ENVELOPE VIEW */
                <div 
                  onClick={() => {
                    setIsOpened(true);
                    if (!isMusicPlaying) {
                      try {
                        const track = selectedTheme === 'christmas' ? 'christmas' : 'festive';
                        const inst = selectedTheme === 'christmas' ? 'celeste' : 'chime';
                        globalSynth.playMelody(track, inst);
                        setIsMusicPlaying(true);
                      } catch {}
                    }
                  }}
                  className="relative group cursor-pointer transform hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Outer Glow */}
                  <div className="absolute -inset-2 bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 rounded-3xl opacity-50 blur-xl group-hover:opacity-85 transition duration-500" />
                  
                  {/* Envelope Body */}
                  <div className="relative bg-gradient-to-b from-[#851818] via-[#630f14] to-[#40080c] border-amber-400/50 border-2 rounded-3xl p-8 sm:p-12 shadow-2xl overflow-hidden flex flex-col items-center justify-center min-h-[380px] text-center">
                    
                    {selectedTheme === 'christmas' ? (
                      <>
                        <div className="absolute top-4 left-4 select-none opacity-90"><GoldenBellClusterSvg size={28} /></div>
                        <div className="absolute top-4 right-4 select-none opacity-90"><ChristmasHollySvg size={26} /></div>
                        <div className="absolute bottom-4 left-6 select-none opacity-90"><HighQualityChristmasTreeSvg size={44} twinkle={false} /></div>
                        <div className="absolute bottom-4 right-6 select-none opacity-90"><GoldenBellClusterSvg size={28} /></div>
                      </>
                    ) : (
                      <>
                        <div className="absolute top-5 left-5 w-1.5 h-1.5 rounded-full bg-amber-300/70" />
                        <div className="absolute top-5 right-5 w-1.5 h-1.5 rounded-full bg-amber-300/70" />
                        <div className="absolute bottom-5 left-6 w-1.5 h-1.5 rounded-full bg-amber-300/50" />
                        <div className="absolute bottom-5 right-6 w-1.5 h-1.5 rounded-full bg-amber-300/50" />
                      </>
                    )}

                    {/* Ribbon Stripe */}
                    <div className="absolute top-0 bottom-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-600 opacity-20 pointer-events-none" />

                    {/* Envelope Seal Wax Stamp Button */}
                    <div className="relative z-10 space-y-4 flex flex-col items-center">
                      <div className="w-22 h-22 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-300 p-1 shadow-2xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition duration-300 border-2 border-amber-100">
                        <div className="w-full h-full rounded-full bg-red-900 border border-amber-300/50 flex flex-col items-center justify-center shadow-inner">
                          <GoldenBellClusterSvg size={36} className="animate-pulse" />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[11px] uppercase tracking-widest text-amber-300 font-bold block">
                          {selectedTheme === 'newyear'
                            ? 'Special New Year Delivery 2027'
                            : `Special Holiday Delivery ${festivalYear}`}
                        </span>
                        <h2 className="text-xl sm:text-2xl font-serif text-white font-semibold">
                          From: <span className="underline decoration-amber-400 decoration-2">{currentDisplayName}</span>
                        </h2>
                      </div>

                      <div className="pt-2">
                        <span className="inline-flex items-center justify-center px-7 py-3 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-stone-950 font-extrabold text-xs uppercase tracking-wider shadow-lg group-hover:shadow-amber-400/50 group-hover:scale-105 transition">
                          <span>Tap Wax Seal to Open</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                /* OPENED INTERACTIVE CARD VIEW */
                <div className="relative animate-fadeIn">
                  {/* Glow */}
                  <div className="absolute -inset-2 bg-gradient-to-r from-red-600 via-amber-400 to-emerald-600 rounded-3xl opacity-60 blur-xl" />

                  {/* Card Board */}
                  <div className="relative bg-gradient-to-b from-[#1c080e] via-[#141d1a] to-[#0c131d] border-amber-400/60 border-2 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden text-center space-y-6">
                    
                    {/* Gentle Winter Snowfall Layer across Christmas Card */}
                    <SnowfallAnimationLayer intensity="medium" />

                    {/* Decorative Header */}
                    <div className="relative z-10 flex items-center justify-between border-b border-amber-400/20 pb-4">
                      <div className="flex items-center gap-2 cursor-pointer hover:scale-110 transition">
                        {selectedTheme === 'newyear' ? <span className="text-amber-300 font-serif text-lg">✦</span> : <GoldenBellClusterSvg size={24} />}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <span className="text-[11px] font-mono tracking-widest text-amber-300 uppercase font-bold flex items-center gap-1.5">
                          <span>{selectedTheme === 'newyear' ? 'New Year Blessing 2027' : `Holiday Blessing ${festivalYear}`}</span>
                        </span>
                      </div>
                      <div className="flex items-center gap-2 cursor-pointer hover:scale-110 transition">
                        {selectedTheme === 'newyear' ? <span className="text-amber-300 font-serif text-lg">✦</span> : <ChristmasHollySvg size={22} />}
                      </div>
                    </div>

                    {/* Main Vector Art Illustration */}
                    <div className="relative z-10">
                      {renderCenterpieceIllustration()}
                    </div>

                    {/* WISH MESSAGE */}
                    <div className="relative z-10 space-y-3 px-2 sm:px-6">
                      <p className="text-xs uppercase font-mono tracking-widest text-amber-300/90 font-bold">
                        A Heartfelt Message
                      </p>
                      
                      <h3 className="text-2xl sm:text-3xl font-serif text-white font-bold leading-snug">
                        {selectedTheme === 'newyear'
                          ? `"${currentDisplayName} wished you a joyful, bright and blessed Happy New Year 2027."`
                          : selectedTheme === 'christmas'
                            ? `"${currentDisplayName} wished you a warm, joyful and blessed Merry Christmas."`
                            : `"Someone wished you something special."`}
                      </h3>

                      <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed max-w-md mx-auto pt-1">
                        {activeWish?.customMessage || (selectedTheme === 'newyear'
                          ? 'Here’s to fresh beginnings, good health, and joyful days worth remembering throughout 2027.'
                          : 'May your holidays sparkle with moments of love, laughter, and goodwill. Wishing you warmth in your home, joy in your heart, and peace throughout the coming New Year.')}
                      </p>
                    </div>

                    {/* Card Signature & Replay Seal */}
                    <div className="relative z-10 pt-4 border-t border-amber-400/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
                      <div className="flex items-center gap-2">
                        <Heart size={14} className="text-rose-400 fill-rose-400" />
                        <span>
                          Sent with affection from <strong className="text-white">{currentDisplayName}</strong>
                        </span>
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

                    {/* Ready link box when generated */}
                    {justGenerated && (
                      <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-400/40 space-y-3 text-left">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-amber-300 flex items-center gap-1.5">
                            <Check size={14} className="text-emerald-400" />
                            <span>Your Holiday Wish Card Link is Ready!</span>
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

            {/* Quick Share Buttons */}
            {activeWish && (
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

            {/* Recipient Return Card */}
            <div className="w-full max-w-xl mx-auto pt-2">
              <RecipientReturnCard 
                senderName={currentDisplayName}
                recipientName={currentRecipient}
                defaultOccasion={selectedTheme === 'christmas' ? 'new-year' : selectedTheme}
              />
            </div>

          </div>

          {/* RIGHT COLUMN: IN-PAGE INSTANT WISH CARD CREATOR */}
          <div ref={generatorRef} className="lg:col-span-5">
                <div className="rounded-3xl bg-gradient-to-br from-[#1b172b] via-[#141221] to-[#0d0a14] border-2 border-orange-500/40 p-6 sm:p-8 shadow-2xl space-y-6">
                  
                  <div className="space-y-1.5 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-500/10 border border-orange-500/30 text-orange-300 text-xs font-semibold">
                      <Heart size={12} className="text-orange-400" />
                      <span>Instant Wish Creator</span>
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-white tracking-tight">
                      {selectedTheme === 'newyear' ? 'Make Your Own New Year Wish' : 'Make Your Own Holiday Wish'}
                    </h2>
                    <p className="text-xs text-stone-300 font-light leading-relaxed">
                      Enter your name, pick a theme, and generate your own link to share with loved ones immediately!
                    </p>
                  </div>

                  {/* Creator Form */}
                  <form onSubmit={handleGenerateWish} className="space-y-5 text-left">
                    
                    {/* Sender Name */}
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-stone-200 block">
                        Your Name (Sender)
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          required
                          value={senderName}
                          onChange={(e) => setSenderName(e.target.value)}
                          placeholder="e.g. Maya, Lucas, The Smith Family..."
                          maxLength={40}
                          className="w-full px-4 py-3 rounded-2xl bg-stone-900/95 border border-white/20 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/40 transition"
                        />
                        {senderName && (
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-orange-400 font-bold flex items-center gap-1">
                            <Check size={13} />
                            <span>Ready</span>
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold text-stone-300 block">
                        Select Theme
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: 'newyear', label: 'New Year', desc: 'Happy 2027' },
                          { id: 'holiday', label: 'Seasonal', desc: 'Warm wishes' },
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

                    {/* Submit CTA */}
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
                      No App Download Required • Permanent Private Link • Optimized for Every Mobile Device
                    </p>
                  </form>

                  {/* Link to Full Studio */}
                  <div className="pt-3 border-t border-white/10 text-center">
                    <p className="text-xs text-stone-400">
                      Want advanced multi-layer canvas editing with custom photos and fonts?{' '}
                      <Link to="/create" className="text-amber-400 hover:underline font-semibold inline-flex items-center gap-1">
                        <span>Open Full Card Studio</span>
                        <ArrowRight size={12} />
                      </Link>
                    </p>
                  </div>

                </div>
              </div>
        </section>

        {/* RELATED GREETING OCCASIONS & WISHES DIRECTORY */}
        <PopularWishesDirectory
          title="Explore More Greeting Occasions & Digital Keepsakes"
          subtitle="Looking for other celebrations? Browse our free interactive cards for birthdays, weddings, anniversaries, and cheer-ups."
          limit={8}
        />

      </main>

    </div>
  );
}
