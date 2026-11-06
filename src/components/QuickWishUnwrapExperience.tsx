import React, { useState, useEffect, useRef } from 'react';
import { 
  Gift, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Send, 
  Heart, 
  PartyPopper, 
  Copy, 
  Check, 
  ArrowRight,
  Sun,
  Flame,
  Star,
  Smile,
  Music
} from 'lucide-react';
import { globalSynth } from '../utils/audioSynth';
import { CatHeartLogo } from './CatHeartLogo';
import { db, doc, setDoc } from '../lib/firebase';

export interface QuickWishData {
  id: string;
  senderName: string;
  recipientName?: string;
  quickWishType: 'birthday_energetic' | 'cheer_up' | 'good_luck' | 'daily_sunshine' | 'super_proud';
  customMessage: string;
  createdAt?: string;
}

export const QUICK_WISH_THEMES_CONFIG: Record<QuickWishData['quickWishType'], {
  title: string;
  badge: string;
  subtitle: string;
  boxColor: string;
  boxLidColor: string;
  ribbonColor: string;
  accentColor: string;
  bgGradient: string;
  defaultMessage: string;
  soundType: 'horns' | 'chime';
  icon: 'party' | 'sun' | 'star' | 'heart' | 'flame';
}> = {
  birthday_energetic: {
    title: 'Happy Birthday!',
    badge: 'Energetic Celebration Blast',
    subtitle: 'Wishing you explosive joy, laughter, and an unforgettable celebration!',
    boxColor: 'bg-gradient-to-tr from-rose-600 via-pink-600 to-amber-500',
    boxLidColor: 'bg-gradient-to-r from-rose-500 via-pink-500 to-amber-400',
    ribbonColor: 'bg-amber-300',
    accentColor: 'text-rose-600',
    bgGradient: 'from-amber-50 via-rose-50/70 to-pink-50',
    defaultMessage: 'Happy Birthday! May your day be filled with tremendous laughter, sweet surprises, and unstoppable good vibes! You deserve all the joy in the world!',
    soundType: 'horns',
    icon: 'party'
  },
  cheer_up: {
    title: 'Keep Shining!',
    badge: 'Uplifting Sunshine Cheer',
    subtitle: 'Sending you warmth, strength, and a bright reminder of how wonderful you are.',
    boxColor: 'bg-gradient-to-tr from-amber-500 via-yellow-500 to-orange-400',
    boxLidColor: 'bg-gradient-to-r from-amber-400 via-yellow-400 to-orange-300',
    ribbonColor: 'bg-white',
    accentColor: 'text-amber-600',
    bgGradient: 'from-amber-50/90 via-yellow-50/60 to-stone-50',
    defaultMessage: 'Just wanted to remind you that you are deeply appreciated and stronger than whatever you are facing today. Keep your head high and your smile bright — brighter days are here!',
    soundType: 'chime',
    icon: 'sun'
  },
  good_luck: {
    title: 'You\'re Going to Crush It!',
    badge: 'Victory & Good Luck Horns',
    subtitle: 'High energy, total confidence, and unstoppable good luck your way!',
    boxColor: 'bg-gradient-to-tr from-emerald-600 via-teal-600 to-cyan-500',
    boxLidColor: 'bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-400',
    ribbonColor: 'bg-amber-300',
    accentColor: 'text-emerald-700',
    bgGradient: 'from-emerald-50 via-teal-50/70 to-slate-50',
    defaultMessage: 'Sending you boundless luck, razor-sharp focus, and total confidence! You have worked so hard for this — now go out there and own the moment!',
    soundType: 'horns',
    icon: 'flame'
  },
  daily_sunshine: {
    title: 'Daily Friendship Blessing',
    badge: 'Morning Smile & Hug',
    subtitle: 'A warm daily greeting to brighten your morning and sweeten your day.',
    boxColor: 'bg-gradient-to-tr from-violet-600 via-purple-600 to-fuchsia-500',
    boxLidColor: 'bg-gradient-to-r from-violet-500 via-purple-500 to-fuchsia-400',
    ribbonColor: 'bg-pink-200',
    accentColor: 'text-purple-700',
    bgGradient: 'from-violet-50 via-purple-50/70 to-stone-50',
    defaultMessage: 'Wishing you a peaceful morning, a productive afternoon, and a cozy evening! Thinking of you today and sending the warmest friendship hugs across the miles.',
    soundType: 'chime',
    icon: 'heart'
  },
  super_proud: {
    title: 'Super Proud of You!',
    badge: 'Triumphant Celebration',
    subtitle: 'Celebrating your huge milestone, dedication, and amazing spirit!',
    boxColor: 'bg-gradient-to-tr from-blue-600 via-indigo-600 to-amber-500',
    boxLidColor: 'bg-gradient-to-r from-blue-500 via-indigo-500 to-amber-400',
    ribbonColor: 'bg-yellow-300',
    accentColor: 'text-indigo-700',
    bgGradient: 'from-blue-50 via-indigo-50/70 to-stone-50',
    defaultMessage: 'Congratulations! Seeing your passion, dedication, and growth pays off is so inspiring. Standing on your cheering squad today and celebrating you!',
    soundType: 'horns',
    icon: 'star'
  }
};

interface QuickWishUnwrapProps {
  wish: QuickWishData;
}

export default function QuickWishUnwrapExperience({ wish }: QuickWishUnwrapProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isLidPopped, setIsLidPopped] = useState(false);
  const [isSoundMuted, setIsSoundMuted] = useState(false);
  
  // Reciprocal return form state
  const [returnSenderName, setReturnSenderName] = useState('');
  const [returnRecipientName, setReturnRecipientName] = useState(wish.senderName || 'My Friend');
  const [returnType, setReturnType] = useState<QuickWishData['quickWishType']>('cheer_up');
  const [returnMessage, setReturnMessage] = useState(QUICK_WISH_THEMES_CONFIG['cheer_up'].defaultMessage);
  const [isGeneratingReturn, setIsGeneratingReturn] = useState(false);
  const [generatedReturnLink, setGeneratedReturnLink] = useState('');
  const [isCopiedReturn, setIsCopiedReturn] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationFrameRef = useRef<number | null>(null);
  const config = QUICK_WISH_THEMES_CONFIG[wish.quickWishType] || QUICK_WISH_THEMES_CONFIG.birthday_energetic;

  // Sound triggering helper
  const triggerCelebrationAudio = () => {
    if (isSoundMuted) return;
    try {
      if (config.soundType === 'horns') {
        globalSynth.playCelebrationHorns();
        setTimeout(() => globalSynth.playConfettiPop(), 120);
      } else {
        globalSynth.playCheerChime();
        setTimeout(() => globalSynth.playConfettiPop(), 100);
      }
    } catch (e) {
      console.warn('Audio playback error:', e);
    }
  };

  // Confetti Blast Animation Engine
  const fireConfettiCannon = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particleCount = 180;
    const colors = [
      '#f43f5e', '#ec4899', '#d946ef', '#a855f7', 
      '#6366f1', '#3b82f6', '#06b6d4', '#10b981', 
      '#f59e0b', '#fbbf24', '#ffffff'
    ];

    const particles: Array<{
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      rotation: number;
      rotSpeed: number;
      shape: 'rect' | 'circle' | 'star';
      opacity: number;
    }> = [];

    // Burst from center-bottom of viewport
    const originX = window.innerWidth / 2;
    const originY = window.innerHeight * 0.65;

    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.random() * Math.PI) - Math.PI; // upward cone
      const speed = 7 + Math.random() * 15;
      particles.push({
        x: originX + (Math.random() * 60 - 30),
        y: originY + (Math.random() * 40 - 20),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4, // strong upward lift
        size: 5 + Math.random() * 8,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotSpeed: (Math.random() * 12 - 6),
        shape: Math.random() > 0.3 ? 'rect' : (Math.random() > 0.5 ? 'circle' : 'star'),
        opacity: 1
      });
    }

    const gravity = 0.32;
    const drag = 0.985;
    let frame = 0;

    const render = () => {
      frame++;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      let activeCount = 0;
      for (const p of particles) {
        p.vx *= drag;
        p.vy = p.vy * drag + gravity;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotSpeed;

        if (frame > 60) {
          p.opacity -= 0.012;
        }

        if (p.opacity > 0 && p.y < canvas.height + 50) {
          activeCount++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.opacity);
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;

          if (p.shape === 'rect') {
            ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          } else if (p.shape === 'circle') {
            ctx.beginPath();
            ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            // Star
            ctx.beginPath();
            for (let s = 0; s < 5; s++) {
              ctx.lineTo(Math.cos((18 + s * 72) * 0.01745) * p.size, -Math.sin((18 + s * 72) * 0.01745) * p.size);
              ctx.lineTo(Math.cos((54 + s * 72) * 0.01745) * (p.size / 2), -Math.sin((54 + s * 72) * 0.01745) * (p.size / 2));
            }
            ctx.closePath();
            ctx.fill();
          }

          ctx.restore();
        }
      }

      if (activeCount > 0) {
        animationFrameRef.current = requestAnimationFrame(render);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    };

    render();
  };

  const handleOpenGiftBox = () => {
    if (isOpened) return;
    setIsLidPopped(true);
    triggerCelebrationAudio();
    fireConfettiCannon();

    setTimeout(() => {
      setIsOpened(true);
    }, 450);
  };

  // Reciprocal card generator handler
  const handleCreateReturnWish = async (e: React.FormEvent) => {
    e.preventDefault();
    const myName = returnSenderName.trim() || 'Your Friend';
    const forName = returnRecipientName.trim() || wish.senderName || 'Friend';

    setIsGeneratingReturn(true);
    const returnId = 'qw_' + Math.random().toString(36).substring(2, 9);

    const payload: QuickWishData = {
      id: returnId,
      senderName: myName,
      recipientName: forName,
      quickWishType: returnType,
      customMessage: returnMessage,
      createdAt: new Date().toISOString()
    };

    // Save to Firestore
    try {
      await setDoc(doc(db, 'interactive_wishes', returnId), payload);
    } catch (e) {
      console.warn('Firestore fallback on quick return wish:', e);
    }

    // Save to Express server cache
    try {
      await fetch('/api/interactive-wishes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
    } catch (e) {
      console.warn('Server fallback on quick return wish:', e);
    }

    // Build URL with query params for seamless offline/direct rendering fallback
    const encodedParams = new URLSearchParams({
      s: myName,
      to: forName,
      t: returnType,
      m: returnMessage
    }).toString();

    const link = `${window.location.origin}/w/${returnId}?${encodedParams}`;
    setGeneratedReturnLink(link);
    setIsGeneratingReturn(false);

    // Audio feedback
    triggerCelebrationAudio();
  };

  const copyReturnLink = () => {
    if (!generatedReturnLink) return;
    navigator.clipboard.writeText(generatedReturnLink).then(() => {
      setIsCopiedReturn(true);
      setTimeout(() => setIsCopiedReturn(false), 2500);
    });
  };

  const shareWhatsApp = () => {
    if (!generatedReturnLink) return;
    const forName = returnRecipientName.trim() || wish.senderName;
    const text = encodeURIComponent(`Hi ${forName}! I sent a special wish card back to you on PreciousWishes! Unwrap your gift here: ${generatedReturnLink}`);
    window.open(`https://api.whatsapp.com/send?text=${text}`, '_blank');
  };

  return (
    <div className={`relative min-h-screen bg-gradient-to-b ${config.bgGradient} flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden select-none font-sans text-stone-900`}>
      
      {/* Dynamic Confetti Canvas Layer */}
      <canvas 
        ref={canvasRef} 
        className="pointer-events-none fixed inset-0 z-50 h-full w-full"
      />

      {/* Floating Sound Control & Reset Bar */}
      <div className="absolute top-4 right-4 z-40 flex items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setIsSoundMuted(!isSoundMuted);
          }}
          className="p-2.5 rounded-xl bg-white/90 backdrop-blur-md border border-stone-200/80 shadow-xs hover:bg-stone-50 text-stone-700 transition cursor-pointer"
          title={isSoundMuted ? 'Unmute celebration audio' : 'Mute celebration audio'}
        >
          {isSoundMuted ? <VolumeX size={18} /> : <Volume2 size={18} className="text-amber-600 animate-pulse" />}
        </button>

        {isOpened && (
          <button
            type="button"
            onClick={() => {
              triggerCelebrationAudio();
              fireConfettiCannon();
            }}
            className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/90 backdrop-blur-md border border-stone-200/80 shadow-xs hover:bg-stone-50 text-xs font-bold text-stone-800 transition cursor-pointer"
            title="Blast confetti & horns again"
          >
            <PartyPopper size={16} className="text-rose-500" />
            <span className="hidden sm:inline">Blast Confetti</span>
          </button>
        )}
      </div>

      <div className="relative z-10 w-full max-w-xl mx-auto flex flex-col items-center">
        
        {/* INITIAL STAGE: Interactive 3D Gift Box (Before Opening) */}
        {!isOpened ? (
          <div className="w-full flex flex-col items-center text-center space-y-6 animate-fadeIn py-8">
            
            {/* Sender & Recipient Header Tag */}
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider bg-white/90 border border-stone-200 shadow-2xs text-stone-800">
                <Gift size={13} className="text-amber-600" />
                <span>Special Surprise for {wish.recipientName || 'You'}</span>
              </span>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-stone-950 tracking-tight">
                {wish.senderName} sent you a heartfelt wish
              </h1>
              <p className="text-xs sm:text-sm text-stone-600 max-w-sm mx-auto font-light">
                Tap the present below to pop the ribbons, unwrap the card, and hear the celebration fanfare!
              </p>
            </div>

            {/* Interactive 3D Present Container */}
            <div 
              onClick={handleOpenGiftBox}
              className="relative group cursor-pointer my-4 transform transition-all duration-300 hover:scale-105 active:scale-95"
              title="Click or tap to open your surprise!"
            >
              {/* Soft Pulsing Ambient Glow */}
              <div className="absolute -inset-6 rounded-3xl bg-gradient-to-r from-amber-400 via-rose-400 to-pink-500 opacity-40 blur-xl group-hover:opacity-70 transition-opacity animate-pulse" />

              {/* The 3D Box Body */}
              <div className="relative w-52 h-44 sm:w-60 sm:h-48 rounded-2xl shadow-2xl flex flex-col items-center justify-center overflow-hidden border border-white/40">
                {/* Box base gradient */}
                <div className={`absolute inset-0 ${config.boxColor}`} />

                {/* Vertical Ribbon */}
                <div className={`absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-8 ${config.ribbonColor} shadow-md`} />
                {/* Horizontal Ribbon */}
                <div className={`absolute left-0 right-0 top-1/2 -translate-y-1/2 h-8 ${config.ribbonColor} shadow-md`} />

                {/* Animated Box Lid */}
                <div 
                  className={`absolute top-0 left-0 right-0 h-16 ${config.boxLidColor} rounded-t-2xl border-b-2 border-black/10 shadow-lg flex items-center justify-center transition-transform duration-500 ${
                    isLidPopped ? '-translate-y-16 -rotate-12 opacity-80' : 'translate-y-0'
                  }`}
                >
                  {/* Decorative Bow on top */}
                  <div className="absolute -top-5 flex items-center justify-center">
                    <div className={`w-8 h-8 rounded-full ${config.ribbonColor} border border-amber-200/50 shadow-md transform rotate-45`} />
                    <div className={`w-8 h-8 rounded-full ${config.ribbonColor} border border-amber-200/50 shadow-md transform -rotate-45 -ml-4`} />
                    <div className="absolute w-4 h-4 rounded-full bg-amber-400 shadow-inner" />
                  </div>
                </div>

                {/* Center Present Icon and "TAP TO UNWRAP" text */}
                <div className="relative z-10 flex flex-col items-center gap-1.5 mt-8 text-white drop-shadow-md">
                  <Gift size={36} className="animate-bounce" />
                  <span className="text-[11px] font-black tracking-widest uppercase bg-black/30 backdrop-blur-xs px-3 py-1 rounded-lg">
                    Tap to Open
                  </span>
                </div>
              </div>
            </div>

            {/* Instruction footnote */}
            <div className="flex items-center justify-center gap-2 text-stone-500 text-xs">
              <PartyPopper size={14} className="text-amber-600" />
              <span>Includes celebratory music, confetti, and sound effects</span>
            </div>

          </div>
        ) : (
          /* REVEALED STAGE: Opened Card Presentation */
          <div className="w-full flex flex-col items-center space-y-6 animate-fadeIn">
            
            {/* The Unfolded Keepsake Card */}
            <div className="w-full bg-white rounded-3xl p-6 sm:p-8 md:p-10 shadow-2xl border border-stone-200/80 relative overflow-hidden text-center transition-all">
              
              {/* Decorative Corner Filigrees */}
              <div className="absolute top-0 left-0 w-24 h-24 bg-gradient-to-br from-amber-100/60 to-transparent pointer-events-none rounded-br-full" />
              <div className="absolute bottom-0 right-0 w-24 h-24 bg-gradient-to-tl from-rose-100/60 to-transparent pointer-events-none rounded-tl-full" />

              {/* Top Card Badge */}
              <div className="flex items-center justify-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-xl text-xs font-bold uppercase tracking-wider bg-stone-100 text-stone-800 border border-stone-200/70">
                  <PartyPopper size={14} className="text-rose-500" />
                  <span>{config.badge}</span>
                </span>
              </div>

              {/* Main Greeting Headline */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-stone-950 tracking-tight mb-2">
                {config.title}
              </h2>

              {wish.recipientName && (
                <p className="text-base sm:text-lg font-serif font-semibold text-amber-700 mb-4">
                  For Dear {wish.recipientName}
                </p>
              )}

              {/* The Heartfelt / Energetic Message Body */}
              <div className="my-6 p-5 sm:p-6 rounded-2xl bg-stone-50 border border-stone-200/80 text-left relative">
                <p className="text-sm sm:text-base font-serif text-stone-850 leading-relaxed italic whitespace-pre-line">
                  &ldquo;{wish.customMessage || config.defaultMessage}&rdquo;
                </p>
                <div className="mt-4 pt-3 border-t border-stone-200/60 flex items-center justify-between text-xs text-stone-500 font-sans">
                  <span>With heartfelt joy,</span>
                  <span className="font-bold text-stone-900 font-serif text-sm">
                    {wish.senderName}
                  </span>
                </div>
              </div>

              {/* Audio & Interaction Bar */}
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => {
                    triggerCelebrationAudio();
                    fireConfettiCannon();
                  }}
                  className="px-4 py-2 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-800 text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                >
                  <PartyPopper size={14} className="text-amber-600" />
                  <span>Replay Fanfare & Confetti</span>
                </button>
              </div>

            </div>

            {/* VIRAL RECIPROCAL CREATION SECTION: "Send a Wish Back to {senderName} in 5 Seconds!" */}
            <div className="w-full bg-white/95 rounded-3xl p-6 sm:p-7 shadow-lg border border-stone-200/80 text-left">
              
              <div className="flex items-center gap-3 border-b border-stone-100 pb-4 mb-4">
                <div className="w-10 h-10 rounded-xl bg-rose-50 border border-rose-200/70 flex items-center justify-center text-rose-600 shrink-0">
                  <Heart size={20} className="animate-pulse" />
                </div>
                <div>
                  <h3 className="text-sm sm:text-base font-serif font-bold text-stone-950">
                    Send a Free Wish Back to {wish.senderName} in 5 Seconds
                  </h3>
                  <p className="text-xs text-stone-500 font-light">
                    Surprise them right back with their own 3D gift box & celebration sound!
                  </p>
                </div>
              </div>

              {!generatedReturnLink ? (
                <form onSubmit={handleCreateReturnWish} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="text-[11px] font-bold text-stone-700 block mb-1">
                        Your Name (Sender)
                      </label>
                      <input
                        type="text"
                        value={returnSenderName}
                        onChange={(e) => setReturnSenderName(e.target.value)}
                        placeholder="e.g. Alex"
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 bg-white"
                        required
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-bold text-stone-700 block mb-1">
                        Recipient Name
                      </label>
                      <input
                        type="text"
                        value={returnRecipientName}
                        onChange={(e) => setReturnRecipientName(e.target.value)}
                        placeholder="Recipient's Name"
                        className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 bg-white"
                      />
                    </div>
                  </div>

                  {/* Mood / Wish Type Selector */}
                  <div>
                    <label className="text-[11px] font-bold text-stone-700 block mb-1.5">
                      Choose Your Vibe
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                      {(Object.keys(QUICK_WISH_THEMES_CONFIG) as Array<QuickWishData['quickWishType']>).map((key) => {
                        const item = QUICK_WISH_THEMES_CONFIG[key];
                        const isSelected = returnType === key;
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => {
                              setReturnType(key);
                              setReturnMessage(item.defaultMessage);
                            }}
                            className={`p-2.5 rounded-xl border text-left transition cursor-pointer flex flex-col gap-1 ${
                              isSelected 
                                ? 'border-amber-500 bg-amber-50/60 ring-2 ring-amber-400/30' 
                                : 'border-stone-200 hover:border-stone-300 bg-white'
                            }`}
                          >
                            <span className="text-[11px] font-bold text-stone-900 leading-tight">
                              {item.title}
                            </span>
                            <span className="text-[10px] text-stone-500 font-light truncate">
                              {item.badge}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Message editor */}
                  <div>
                    <label className="text-[11px] font-bold text-stone-700 block mb-1">
                      Personal Message
                    </label>
                    <textarea
                      rows={2}
                      value={returnMessage}
                      onChange={(e) => setReturnMessage(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 text-xs focus:outline-none focus:ring-2 focus:ring-amber-500/20 focus:border-amber-500 bg-white leading-relaxed"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isGeneratingReturn}
                    className="w-full py-2.5 rounded-xl bg-stone-950 hover:bg-stone-850 text-white font-bold text-xs shadow-xs transition cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isGeneratingReturn ? (
                      <span>Generating 3D Gift Box...</span>
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Get Instant Share Link</span>
                      </>
                    )}
                  </button>
                </form>
              ) : (
                /* Generated Share Link View */
                <div className="space-y-3 animate-fadeIn">
                  <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl flex items-center gap-2 text-emerald-800 text-xs">
                    <Check size={16} className="text-emerald-600 shrink-0" />
                    <span>Your 3D gift box wish is ready to send!</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      readOnly
                      value={generatedReturnLink}
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-xl text-xs font-mono text-stone-700 select-all"
                    />
                    <button
                      type="button"
                      onClick={copyReturnLink}
                      className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-black text-white text-xs font-bold shrink-0 transition flex items-center gap-1.5 cursor-pointer"
                    >
                      {isCopiedReturn ? <Check size={14} /> : <Copy size={14} />}
                      <span>{isCopiedReturn ? 'Copied!' : 'Copy'}</span>
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-1">
                    <button
                      type="button"
                      onClick={shareWhatsApp}
                      className="flex-1 py-2 rounded-xl bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                    >
                      <span>Share on WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setGeneratedReturnLink('')}
                      className="px-3 py-2 rounded-xl border border-stone-200 hover:bg-stone-50 text-stone-700 text-xs font-bold transition cursor-pointer"
                    >
                      Create Another
                    </button>
                  </div>
                </div>
              )}

            </div>

            {/* Back to PreciousWishes Homepage */}
            <div className="text-center pt-2">
              <a
                href="/"
                className="inline-flex items-center gap-2 text-xs font-bold text-stone-600 hover:text-stone-950 transition"
              >
                <CatHeartLogo size={18} />
                <span>Explore all templates on PreciousWishes &rarr;</span>
              </a>
            </div>

          </div>
        )}

      </div>

    </div>
  );
}
