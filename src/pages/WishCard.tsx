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
  Snowflake, 
  Music, 
  MessageCircle, 
  ExternalLink,
  RotateCcw,
  TreePine,
  PartyPopper
} from 'lucide-react';
import { db, doc, getDoc, setDoc } from '../lib/firebase';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { globalSynth } from '../utils/audioSynth';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { useSiteConfig } from '../context/SiteConfigContext';

interface WishCardData {
  id: string;
  senderName: string;
  theme: 'christmas' | 'newyear' | 'holiday';
  createdAt?: string;
  views?: number;
}

export default function WishCard() {
  const { siteConfig } = useSiteConfig();
  const [searchParams] = useSearchParams();
  const wishIdFromUrl = searchParams.get('id');
  const nameFromUrl = searchParams.get('from');

  // Input state for creating own card
  const [senderName, setSenderName] = useState<string>('');
  const [selectedTheme, setSelectedTheme] = useState<'christmas' | 'newyear' | 'holiday'>('christmas');
  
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
  const [snowIntensity, setSnowIntensity] = useState<number>(35);

  // Audio helper
  const toggleMusic = () => {
    if (isMusicPlaying) {
      globalSynth.stop();
      setIsMusicPlaying(false);
    } else {
      globalSynth.playMelody('christmas', 'celeste');
      setIsMusicPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      // Clean up sound on unmount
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
          // Try Firestore first
          const docRef = doc(db, 'interactive_wishes', wishIdFromUrl);
          const snap = await getDoc(docRef);
          if (snap.exists()) {
            const data = snap.data() as WishCardData;
            setActiveWish(data);
            setSelectedTheme(data.theme || 'christmas');
            setIsLoading(false);
            return;
          }
        } catch (err) {
          console.warn('Firestore fetch failed, checking fallback:', err);
        }

        // Try server endpoint fallback
        try {
          const res = await fetch(`/api/interactive-wishes/${wishIdFromUrl}`);
          if (res.ok) {
            const data = await res.json();
            setActiveWish(data);
            setSelectedTheme(data.theme || 'christmas');
            setIsLoading(false);
            return;
          }
        } catch (err) {
          console.warn('Server fetch fallback failed:', err);
        }
      }

      // 2. If 'from' query param is provided directly (e.g. ?from=Sarah)
      if (nameFromUrl) {
        setActiveWish({
          id: 'preview',
          senderName: decodeURIComponent(nameFromUrl),
          theme: 'christmas'
        });
        setIsLoading(false);
        return;
      }

      // 3. Default demo state: No wish id specified, offer to create one or show festive default
      setActiveWish({
        id: 'default',
        senderName: 'Santa & PreciousWishes',
        theme: 'christmas'
      });
      setIsLoading(false);
    };

    loadWish();
  }, [wishIdFromUrl, nameFromUrl]);

  // Handle building new wish
  const handleGenerateWish = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = senderName.trim();
    if (!cleanName) return;

    setIsCreating(true);

    // Create unique ID
    const randomCode = Math.random().toString(36).substring(2, 8);
    const newId = `wish_${randomCode}`;

    const wishPayload: WishCardData = {
      id: newId,
      senderName: cleanName,
      theme: selectedTheme,
      createdAt: new Date().toISOString()
    };

    // Save to Firestore
    try {
      await setDoc(doc(db, 'interactive_wishes', newId), wishPayload);
    } catch (err) {
      console.warn('Direct Firestore save failed, syncing to backend server:', err);
    }

    // Also persist to server endpoint for guarantee
    try {
      await fetch('/api/interactive-wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(wishPayload)
      });
    } catch (err) {
      console.warn('Server persist fallback:', err);
    }

    // Set generated URL
    const fullUrl = `${window.location.origin}/wish?id=${newId}`;
    setShareUrl(fullUrl);
    setActiveWish(wishPayload);
    setJustGenerated(true);
    setIsOpened(true);
    setIsCreating(false);

    // Auto-start cheerful melody for celebration
    try {
      globalSynth.playMelody('christmas', 'celeste');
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
    const url = shareUrl || `${window.location.origin}/wish?id=${activeWish?.id || ''}`;
    navigator.clipboard.writeText(url).then(() => {
      setIsCopied(true);
      setTimeout(() => setIsCopied(false), 2500);
    });
  };

  const shareViaWhatsApp = () => {
    const url = shareUrl || `${window.location.origin}/wish?id=${activeWish?.id || ''}`;
    const name = activeWish?.senderName || 'Someone special';
    const text = encodeURIComponent(`🎄 ${name} sent you an interactive Christmas wish card! Open your card here: ${url}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  const currentDisplayName = activeWish?.senderName || 'Someone special';

  useDocumentMetadata({
    title: `${currentDisplayName} wished you Merry Christmas! | PreciousWishes`,
    description: `A warm, interactive Christmas greeting wish card from ${currentDisplayName}. Tap to open the envelope and send your own wish!`,
    keywords: "christmas wish card, merry christmas wish, interactive christmas card, free wish sender, holiday greeting"
  });

  if (siteConfig.features?.interactiveWishCardEnabled === false) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#1a0e14] via-[#0e131d] to-[#070b12] text-white flex items-center justify-center p-4 text-center font-sans">
        <div className="max-w-md bg-stone-900/90 border border-white/10 rounded-3xl p-8 space-y-5 shadow-2xl backdrop-blur-md">
          <div className="w-16 h-16 rounded-2xl bg-amber-400/10 border border-amber-400/20 text-amber-300 flex items-center justify-center mx-auto text-3xl shadow-inner">
            🎄
          </div>
          <div className="space-y-2">
            <h1 className="text-2xl font-serif font-bold text-white">Interactive Card Inactive</h1>
            <p className="text-xs text-stone-300 leading-relaxed">
              This holiday wish card feature is currently deactivated in site settings by the administrator.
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

  return (
    <div className="min-h-screen bg-radial from-[#1e0a12] via-[#0d141e] to-[#05090f] text-white font-sans relative overflow-x-hidden selection:bg-amber-400 selection:text-stone-900 pb-20">
      
      {/* Dynamic Falling Snow Animation Layer */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
        {Array.from({ length: snowIntensity }).map((_, i) => (
          <span
            key={i}
            className="absolute rounded-full bg-white opacity-80"
            style={{
              top: '-20px',
              left: `${(i * 100) / snowIntensity}%`,
              width: `${(i % 3) * 2 + 3}px`,
              height: `${(i % 3) * 2 + 3}px`,
              filter: 'blur(0.5px)',
              animation: `snowFall ${4 + (i % 6) * 1.5}s linear infinite`,
              animationDelay: `${(i * 0.3) % 4}s`
            }}
          />
        ))}
      </div>

      <style>{`
        @keyframes snowFall {
          0% {
            transform: translateY(0) translateX(0) rotate(0deg);
            opacity: 0.9;
          }
          50% {
            transform: translateY(50vh) translateX(${Math.sin(1) * 20}px) rotate(180deg);
            opacity: 0.8;
          }
          100% {
            transform: translateY(105vh) translateX(${Math.sin(2) * 35}px) rotate(360deg);
            opacity: 0.2;
          }
        }
        @keyframes gentleGlow {
          0%, 100% { opacity: 0.6; transform: scale(1); }
          50% { opacity: 1; transform: scale(1.05); }
        }
        @keyframes treeSparkle {
          0%, 100% { filter: drop-shadow(0 0 12px rgba(251, 191, 36, 0.4)); }
          50% { filter: drop-shadow(0 0 25px rgba(239, 68, 68, 0.8)); }
        }
      `}</style>

      {/* Top Floating Mini Header */}
      <header className="sticky top-0 z-30 bg-stone-950/70 backdrop-blur-md border-b border-white/10 px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group cursor-pointer">
          <CatHeartLogo size={32} />
          <span className="font-serif font-bold text-sm sm:text-base tracking-tight text-white group-hover:text-amber-400 transition">
            PreciousWishes
          </span>
          <span className="ml-1 text-[10px] bg-red-600/80 text-white font-bold px-2 py-0.5 rounded-full border border-red-400/40 uppercase tracking-widest">
            Christmas Special
          </span>
        </Link>

        <div className="flex items-center gap-2">
          {/* Music toggle button */}
          <button
            type="button"
            onClick={toggleMusic}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer border ${
              isMusicPlaying
                ? 'bg-amber-400 text-stone-950 border-amber-300 shadow-md animate-pulse'
                : 'bg-white/10 text-stone-300 border-white/20 hover:bg-white/20'
            }`}
            title={isMusicPlaying ? 'Pause festive background music' : 'Play festive Jingle Bells music'}
          >
            {isMusicPlaying ? <Volume2 size={14} /> : <VolumeX size={14} />}
            <span className="hidden sm:inline">{isMusicPlaying ? 'Jingle Bells' : 'Play Carol'}</span>
          </button>

          {/* Quick link to main card editor */}
          <Link
            to="/create"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-white/10 hover:bg-white/20 text-stone-300 transition border border-white/15"
          >
            <span>Full Designer Studio</span>
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 pt-6 sm:pt-10 space-y-12">

        {/* SECTION 1: THE INTERACTIVE WISH CARD VIEW */}
        <section id="interactive-card-anchor" className="flex flex-col items-center text-center space-y-6">
          
          {/* Festive Banner Header */}
          <div className="space-y-2 max-w-xl mx-auto animate-fadeIn">
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white tracking-tight drop-shadow-md">
              <span className="text-amber-300">{currentDisplayName}</span>
              <br />
              <span className="bg-gradient-to-r from-red-400 via-amber-200 to-green-300 bg-clip-text text-transparent">
                Wished You Merry Christmas!
              </span>
            </h1>
            
            <p className="text-xs sm:text-sm text-stone-300 font-light max-w-md mx-auto">
              {!isOpened 
                ? 'A personalized seasonal greeting is waiting inside this festive card. Tap the envelope to unwrap your wish!' 
                : 'Warm blessings, holiday peace, and festive cheer sent specially to you!'}
            </p>
          </div>

          {/* THE FIXED INTERACTIVE CARD CONTAINER */}
          <div className="w-full max-w-lg mx-auto">
            {!isOpened ? (
              /* ENVELOPE / SEALED CARD VIEW */
              <div 
                onClick={() => {
                  setIsOpened(true);
                  if (!isMusicPlaying) {
                    try {
                      globalSynth.playMelody('christmas', 'celeste');
                      setIsMusicPlaying(true);
                    } catch {}
                  }
                }}
                className="relative group cursor-pointer transform hover:-translate-y-1 transition-all duration-300"
              >
                {/* Outer Glow */}
                <div className="absolute -inset-2 bg-gradient-to-r from-red-600 via-amber-500 to-emerald-600 rounded-3xl opacity-50 blur-xl group-hover:opacity-80 transition duration-500" />
                
                {/* Envelope Body */}
                <div className="relative bg-gradient-to-b from-[#851818] via-[#630f14] to-[#40080c] border-2 border-amber-400/50 rounded-3xl p-8 sm:p-12 shadow-2xl overflow-hidden flex flex-col items-center justify-center min-h-[340px] text-center">
                  
                  {/* Decorative Holly/Ribbon Corners */}
                  <div className="absolute top-3 left-4 text-2xl select-none">🎄</div>
                  <div className="absolute top-3 right-4 text-2xl select-none">✨</div>
                  <div className="absolute bottom-3 left-4 text-2xl select-none">❄️</div>
                  <div className="absolute bottom-3 right-4 text-2xl select-none">🎁</div>

                  {/* Golden Ribbon Line */}
                  <div className="absolute top-0 bottom-0 left-1/2 w-8 -translate-x-1/2 bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-600 opacity-20 pointer-events-none" />

                  {/* Envelope Seal Wax Stamp Button */}
                  <div className="relative z-10 space-y-4 flex flex-col items-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-amber-600 via-yellow-400 to-amber-300 p-1 shadow-xl flex items-center justify-center transform group-hover:scale-110 group-hover:rotate-6 transition duration-300 border-2 border-amber-100">
                      <div className="w-full h-full rounded-full bg-red-900 border border-amber-300/50 flex flex-col items-center justify-center shadow-inner text-amber-200">
                        <Gift size={28} className="text-amber-300 animate-bounce" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <span className="text-xs uppercase tracking-widest text-amber-300 font-bold">
                        Special Delivery For You
                      </span>
                      <h2 className="text-xl sm:text-2xl font-serif text-white font-semibold">
                        From: <span className="underline decoration-amber-400 decoration-2">{currentDisplayName}</span>
                      </h2>
                    </div>

                    <div className="pt-3">
                      <span className="inline-flex items-center justify-center px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300 text-stone-950 font-bold text-xs uppercase tracking-wider shadow-lg group-hover:shadow-amber-400/50 group-hover:scale-105 transition">
                        <span>Tap to Open Card</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              /* OPENED FIXED INTERACTIVE CARD VIEW */
              <div className="relative animate-fadeIn">
                {/* Golden & Emerald Glow */}
                <div className="absolute -inset-2 bg-gradient-to-r from-red-600 via-amber-400 to-emerald-600 rounded-3xl opacity-60 blur-xl" />

                {/* Card Board */}
                <div className="relative bg-gradient-to-b from-[#1c080e] via-[#141d1a] to-[#0c131d] border-2 border-amber-400/60 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden text-center space-y-6">
                  
                  {/* Festive Background Artwork Elements */}
                  <div className="absolute -top-12 -right-12 w-40 h-40 bg-red-500/10 rounded-full blur-2xl pointer-events-none" />
                  <div className="absolute -bottom-12 -left-12 w-40 h-40 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />
                  
                  {/* Decorative Header */}
                  <div className="flex items-center justify-between border-b border-amber-400/20 pb-4">
                    <span className="text-2xl select-none">🔔</span>
                    <div className="flex items-center gap-1.5">
                      <Snowflake size={16} className="text-sky-300 animate-spin" style={{ animationDuration: '10s' }} />
                      <span className="text-[11px] font-mono tracking-widest text-amber-300 uppercase font-bold">
                        Holiday Blessing 2026
                      </span>
                      <Snowflake size={16} className="text-sky-300 animate-spin" style={{ animationDuration: '10s' }} />
                    </div>
                    <span className="text-2xl select-none">⭐</span>
                  </div>

                  {/* Main Fixed Art Illustration (Christmas Tree & Ornaments) */}
                  <div className="relative flex flex-col items-center justify-center py-2">
                    <div className="text-6xl sm:text-7xl select-none filter drop-shadow-lg" style={{ animation: 'treeSparkle 4s ease-in-out infinite' }}>
                      🎄
                    </div>
                    <div className="flex items-center justify-center gap-3 text-2xl pt-2 select-none">
                      <span className="animate-bounce" style={{ animationDelay: '0s' }}>🎁</span>
                      <span className="animate-bounce" style={{ animationDelay: '0.2s' }}>🕯️</span>
                      <span className="animate-bounce" style={{ animationDelay: '0.4s' }}>✨</span>
                      <span className="animate-bounce" style={{ animationDelay: '0.6s' }}>🔔</span>
                      <span className="animate-bounce" style={{ animationDelay: '0.8s' }}>🍪</span>
                    </div>
                  </div>

                  {/* FIXED WISH MESSAGE */}
                  <div className="space-y-3 px-2 sm:px-6">
                    <p className="text-xs uppercase font-mono tracking-widest text-amber-300/90 font-bold">
                      A Heartfelt Message
                    </p>
                    
                    <h3 className="text-2xl sm:text-3xl font-serif text-white font-bold leading-snug">
                      "{currentDisplayName} wished you a warm, joyful & blessed Merry Christmas!"
                    </h3>

                    <p className="text-xs sm:text-sm text-stone-200 font-light leading-relaxed max-w-md mx-auto pt-1">
                      May your holidays sparkle with moments of love, laughter, and goodwill. Wishing you warmth in your home, joy in your heart, and peace throughout the coming New Year.
                    </p>
                  </div>

                  {/* Card Signature & Seal */}
                  <div className="pt-4 border-t border-amber-400/20 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-stone-400">
                    <div className="flex items-center gap-2">
                      <Heart size={14} className="text-red-400 fill-red-400" />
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
                          <span>Your Wish Card Link is Ready to Send!</span>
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
                          className="w-full py-2 bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs rounded-xl flex items-center justify-center gap-1.5 transition cursor-pointer"
                        >
                          <MessageCircle size={14} />
                          <span>Send on WhatsApp</span>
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
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-xs text-white font-medium transition cursor-pointer active:scale-95"
              >
                {isCopied ? <Check size={14} className="text-emerald-400" /> : <Copy size={14} />}
                <span>{isCopied ? 'Wish Link Copied!' : 'Copy Card Link'}</span>
              </button>

              <button
                type="button"
                onClick={shareViaWhatsApp}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#25D366]/20 hover:bg-[#25D366]/30 border border-[#25D366]/50 text-xs text-[#62e496] font-medium transition cursor-pointer active:scale-95"
              >
                <MessageCircle size={14} />
                <span>Share via WhatsApp</span>
              </button>
            </div>
          )}

        </section>


        {/* SECTION 2: "MAKE YOUR OWN WISH" (For Anyone Receiving It to Send Theirs) */}
        <section id="make-your-own" className="relative">
          <div className="relative rounded-3xl bg-gradient-to-br from-[#1b2230] via-[#161d24] to-[#12161f] border-2 border-amber-400/30 p-6 sm:p-10 shadow-2xl space-y-6">
            
            <div className="text-center space-y-2 max-w-xl mx-auto">
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-tight">
                Make Your Own Wish
              </h2>
              
              <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                Enjoyed this greeting? Just type your name below to create your own instant wish card to send to your friends, family, or coworkers!
              </p>
            </div>

            {/* Quick Generator Form */}
            <form onSubmit={handleGenerateWish} className="max-w-md mx-auto space-y-4">
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-semibold text-stone-300 block">
                  Your Name (or Nickname)
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="e.g. Alex, Emma, The Johnson Family..."
                    maxLength={40}
                    className="w-full px-4 py-3 rounded-2xl bg-stone-900/90 border border-white/20 text-sm text-white placeholder-stone-500 focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
                  />
                  {senderName && (
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs text-amber-400 font-bold">
                      ✓ Ready
                    </span>
                  )}
                </div>
              </div>

              {/* Theme Occasion Selector */}
              <div className="space-y-1.5 text-left">
                <label className="text-xs font-semibold text-stone-300 block">
                  Holiday Theme
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'christmas', label: '🎄 Christmas', desc: 'Merry Christmas' },
                    { id: 'newyear', label: '🎆 New Year', desc: 'Happy 2026' },
                    { id: 'holiday', label: '❄️ Winter Joy', desc: 'Warm Holidays' },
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

              {/* Submit CTA Button */}
              <button
                type="submit"
                disabled={isCreating || !senderName.trim()}
                className="w-full py-3.5 px-6 rounded-2xl bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 font-extrabold text-xs uppercase tracking-wider shadow-lg hover:shadow-amber-400/30 transition transform active:scale-98 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer flex items-center justify-center gap-2"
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
                100% Free • No Sign-Up Required • Works instantly on iPhone & Android
              </p>
            </form>

            {/* Alternative: Link to full customized editor */}
            <div className="pt-4 border-t border-white/10 text-center">
              <p className="text-xs text-stone-400">
                Want to fully customize photos, colors, and stickers?{' '}
                <Link to="/create" className="text-amber-400 hover:underline font-semibold inline-flex items-center gap-1">
                  <span>Open Full Card Studio</span>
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
