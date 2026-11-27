import React, { useState, useEffect } from 'react';
import { useSearchParams, useParams, Link } from 'react-router-dom';
import {
  Send,
  Copy,
  Check,
  Volume2,
  VolumeX,
  RotateCcw,
  Gift,
  CheckCircle2,
  X,
  SlidersHorizontal,
  Palette,
  MessageSquare,
  ArrowRight,
  ChevronLeft,
  Leaf,
  BookOpen
} from 'lucide-react';
import { globalSynth } from '../utils/audioSynth';
import { db, doc, getDoc } from '../lib/firebase';
import { createShortCard, fetchCardBySlug } from '../lib/cardApi';
import type { StoredCardRecord } from '../types';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { useSiteConfig, getResolvedFestivalYear } from '../context/SiteConfigContext';
import { ModularCardInterior } from '../components/templates/ModularCardInterior';
import AdSenseBanner from '../components/AdSenseBanner';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';

export interface ThanksgivingThemeOption {
  id: string;
  templateId: string;
  layoutVariant: string;
  name: string;
  subtitle: string;
  headline: string;
  accentBg: string;
  accentText: string;
  defaultMessage: string;
  image?: string;
}

export const THANKSGIVING_THEMES: ThanksgivingThemeOption[] = [
  {
    id: 'tg_heirloom_table',
    templateId: 'thanksgiving-heirloom-table',
    layoutVariant: 'thanksgiving-editorial-strip',
    name: 'Heirloom Table & Candles',
    subtitle: 'Oatmeal Linen & Beeswax Light',
    headline: 'Gather & Give Thanks',
    accentBg: '#F3ECE1',
    accentText: '#2B1E16',
    defaultMessage:
      'Wishing you slow hours, warm light around the table, and a Thanksgiving filled with quiet gratitude.',
    image: '/templates/batch-5/thanksgiving-heirloom-table.webp',
  },
  {
    id: 'tg_amber_cider',
    templateId: 'thanksgiving-amber-cider',
    layoutVariant: 'thanksgiving-corner-inset',
    name: 'Espresso & Spiced Cider',
    subtitle: 'Dark Walnut & Golden Cinnamon',
    headline: 'So Thankful for You',
    accentBg: '#291B13',
    accentText: '#FAF3E7',
    defaultMessage:
      'May your autumn evening be warm, your cup never empty, and your home full of people you adore.',
    image: '/templates/batch-5/thanksgiving-amber-cider.webp',
  },
  {
    id: 'tg_dried_oak',
    templateId: 'thanksgiving-dried-oak',
    layoutVariant: 'thanksgiving-botanical-scan',
    name: 'Pressed Oak & Wheat',
    subtitle: 'Raw Cotton Rag Herbarium',
    headline: 'Autumn Gratitude',
    accentBg: '#FAF6EE',
    accentText: '#2D221A',
    defaultMessage:
      'Counting the quiet blessings of this year—and every kind moment you brought into it.',
    image: '/templates/batch-5/thanksgiving-dried-oak.webp',
  },
  {
    id: 'tg_hearth_letterpress',
    templateId: 'thanksgiving-hearth-letterpress',
    layoutVariant: 'thanksgiving-negative-letterpress',
    name: 'Terracotta Letterpress',
    subtitle: 'Burnt Rust & Ivory Serif',
    headline: 'Warmest Thanks',
    accentBg: '#8A3B24',
    accentText: '#FCF7EF',
    defaultMessage:
      'Soft light, unhurried dinners, and deep appreciation for having you in my corner.',
  },
];

const MESSAGE_PRESETS = [
  {
    id: 'family_table',
    title: 'Family Table',
    text: 'No matter how busy this year has been, knowing I have family like you to return to makes every season brighter. Wishing you a deeply joyful, cozy Thanksgiving.',
  },
  {
    id: 'dear_friend',
    title: 'Grateful Friend',
    text: 'Thank you for every late-night laugh, every honest coffee talk, and for always showing up when it counts. So grateful our lives crossed paths.',
  },
  {
    id: 'host_note',
    title: 'For the Host',
    text: 'Thank you for opening your home, setting such a warm table, and pouring so much care into bringing everyone together this Thanksgiving.',
  },
  {
    id: 'across_miles',
    title: 'Across the Miles',
    text: 'Even though miles keep us apart this Thanksgiving, you are right at the top of my gratitude list today. Sending warmth and a big hug your way.',
  },
];

type StudioTab = 'names' | 'artwork' | 'message';

export default function ThanksgivingCard({ initialCard }: { initialCard?: StoredCardRecord } = {}) {
  const [searchParams] = useSearchParams();
  const { siteConfig } = useSiteConfig();
  const festivalYear = getResolvedFestivalYear(siteConfig.features?.festivalYear);

  const { wishId: paramWishId } = useParams<{ wishId?: string }>();
  const wishIdFromUrl = paramWishId || searchParams.get('id');
  const nameFromUrl = searchParams.get('from');
  const recipientFromUrl = searchParams.get('to');
  const msgFromUrl = searchParams.get('msg');
  const themeFromUrl = searchParams.get('theme');

  const isReceiverMode = Boolean(initialCard || (nameFromUrl && recipientFromUrl) || wishIdFromUrl);

  const [canvasMode, setCanvasMode] = useState<'flat' | '3D'>(() => (isReceiverMode ? '3D' : 'flat'));
  const [activeTab, setActiveTab] = useState<StudioTab>('names');

  const [senderName, setSenderName] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [selectedThemeId, setSelectedThemeId] = useState<string>(THANKSGIVING_THEMES[0].id);
  const [customMessage, setCustomMessage] = useState<string>(THANKSGIVING_THEMES[0].defaultMessage);

  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedLink, setGeneratedLink] = useState('');
  const [isCopied, setIsCopied] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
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

  const [soundEnabled, setSoundEnabled] = useState(true);
  const [envelopeOpened, setEnvelopeOpened] = useState(false);

  useEffect(() => {
    if (!wishIdFromUrl || initialCard) return;
    let cancelled = false;
    fetchCardBySlug(wishIdFromUrl)
      .then((card) => {
        if (!cancelled && card) {
          setLoadedWish({
            senderName: card.senderName || card.payload?.senderName,
            recipientName: card.recipientName || card.payload?.recipientName,
            customMessage: card.message || card.payload?.customMessage,
            themeId: card.themeId || card.payload?.themeId,
          });
          return null;
        }
        return getDoc(doc(db, 'interactive_wishes', wishIdFromUrl)).then((snap) => {
          if (!cancelled && snap.exists()) {
            setLoadedWish(snap.data() as any);
          }
        });
      })
      .catch(() => {
        fetch(`/api/interactive-wishes/${encodeURIComponent(wishIdFromUrl)}`)
          .then((r) => (r.ok ? r.json() : null))
          .then((data) => {
            if (!cancelled && data) setLoadedWish(data);
          })
          .catch(() => {});
      });
    return () => {
      cancelled = true;
    };
  }, [wishIdFromUrl, initialCard]);

  const resolvedThemeId = loadedWish?.themeId || themeFromUrl || selectedThemeId;
  const activeTheme =
    THANKSGIVING_THEMES.find((t) => t.id === resolvedThemeId) ||
    THANKSGIVING_THEMES[0];
  const activeRecipient = loadedWish?.recipientName || recipientFromUrl || recipientName.trim() || 'Someone Special';
  const activeSender = loadedWish?.senderName || nameFromUrl || senderName.trim() || 'A Grateful Friend';
  const activeMessage = loadedWish?.customMessage || msgFromUrl || customMessage;

  const pageUrl = 'https://preciouswishes.com/thanksgiving';

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: `Free Thanksgiving Card Maker & Cozy Gratitude Wishes (${festivalYear})`,
      description:
        'Design and send cozy Pinterest-inspired Thanksgiving greeting cards with 3D wax-seal envelopes, autumn acoustic music, and instant shareable links.',
      url: pageUrl,
      applicationCategory: 'DesignApplication',
      operatingSystem: 'All',
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'USD',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://preciouswishes.com/' },
        { '@type': 'ListItem', position: 2, name: 'Thanksgiving Cards', item: pageUrl },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'How do I make a free Thanksgiving card online?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Choose one of our editorial Thanksgiving themes, add your recipient and sender names, customize your gratitude message, and click Share Wish to generate a 3D animated link you can text or WhatsApp in seconds.',
          },
        },
        {
          '@type': 'Question',
          name: 'Does the Thanksgiving card play autumn music when opened?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes! When your recipient taps the wax seal to open the 3D envelope, warm acoustic folk guitar and hearth chimes play directly in their browser with zero app downloads.',
          },
        },
      ],
    },
  ];

  useDocumentMetadata({
    title: isReceiverMode
      ? activeRecipient && activeRecipient !== 'Someone Special'
        ? `A special card for ${activeRecipient}${activeSender && activeSender !== 'A Grateful Friend' ? ` from ${activeSender}` : ''}`
        : activeSender && activeSender !== 'A Grateful Friend'
          ? `A Thanksgiving Gratitude Card from ${activeSender}`
          : `You Received a Thanksgiving Gratitude Card`
      : `Thanksgiving Card Maker: Cozy Gratitude E-Cards (${festivalYear})`,
    description: isReceiverMode
      ? 'Tap to open your personalized Thanksgiving greeting card with warm autumn music and heartfelt gratitude.'
      : `Create warm, aesthetic Thanksgiving greeting cards with 35mm autumn photography, 3D wax-seal unboxing envelopes, and acoustic music. Send your free Thanksgiving card now!`,
    keywords:
      'thanksgiving card maker, free thanksgiving ecards, thanksgiving greeting cards online, cozy thanksgiving wishes, grateful card generator, send thanksgiving wishes',
    canonicalUrl: initialCard ? `https://preciouswishes.com/c/${initialCard.slug}` : pageUrl,
    ogImage: initialCard
      ? `https://preciouswishes.com/api/og?slug=${encodeURIComponent(initialCard.slug)}&r=${encodeURIComponent(activeRecipient)}&s=${encodeURIComponent(activeSender)}&occ=thanksgiving`
      : 'https://preciouswishes.com/templates/batch-5/thanksgiving-heirloom-table.webp',
    noindex: isReceiverMode,
    structuredData: isReceiverMode ? undefined : structuredData,
  });

  useEffect(() => {
    return () => {
      globalSynth.stop();
    };
  }, []);

  const handleOpenEnvelope = () => {
    setEnvelopeOpened(true);
    if (soundEnabled) {
      try {
        globalSynth.playMelody('thanksgiving', 'ambient');
      } catch {}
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
        globalSynth.playMelody('thanksgiving', 'ambient');
      } catch {}
      setSoundEnabled(true);
    }
  };

  const handleGenerateLink = async () => {
    setIsGenerating(true);
    const cleanSender = senderName.trim() || 'A Grateful Friend';
    const cleanRecipient = recipientName.trim() || 'Someone Special';
    const cleanMsg = customMessage.trim() || activeTheme.defaultMessage;

    const wishPayload = {
      senderName: cleanSender,
      recipientName: cleanRecipient,
      customMessage: cleanMsg,
      themeId: selectedThemeId,
      theme: 'thanksgiving',
      occasion: 'thanksgiving',
      createdAt: new Date().toISOString(),
    };

    const result = await createShortCard({
      cardType: 'thanksgiving',
      recipientName: cleanRecipient,
      senderName: cleanSender,
      title: activeTheme.headline,
      message: cleanMsg,
      occasion: 'thanksgiving',
      themeId: selectedThemeId,
      payload: wishPayload,
    });

    const params = new URLSearchParams({
      from: cleanSender,
      to: cleanRecipient,
      theme: selectedThemeId,
      msg: cleanMsg,
    });

    const baseOrigin =
      window.location.origin.includes('localhost') || window.location.origin.includes('127.0.0.1')
        ? window.location.origin
        : 'https://preciouswishes.com';

    const shareUrl = result.savedRemotely
      ? result.url
      : `${baseOrigin}/thanksgiving?${params.toString()}`;

    setGeneratedLink(shareUrl);
    setIsGenerating(false);
    setShowShareModal(true);

    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(shareUrl)
        .then(() => {
          setIsCopied(true);
          setTimeout(() => setIsCopied(false), 3000);
        })
        .catch(() => {});
    }
  };

  const handleCopyLink = () => {
    if (!generatedLink) return;
    navigator.clipboard
      .writeText(generatedLink)
      .then(() => {
        setIsCopied(true);
        setTimeout(() => setIsCopied(false), 3000);
      })
      .catch(() => {});
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex flex-col bg-[#1b120d] text-stone-100 font-sans select-none overflow-x-hidden relative">
      {/* Warm Autumn Candlelight Ambient Glow */}
      <div className="fixed inset-0 pointer-events-none z-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(194,65,12,0.22)_0%,transparent_60%),radial-gradient(ellipse_at_80%_80%,rgba(217,119,6,0.14)_0%,transparent_60%)]" />

      {/* 1. TOP STUDIO TOOLBAR */}
      <header className="px-4 py-2.5 bg-[#160e0a]/90 backdrop-blur-md border-b border-amber-900/40 flex items-center justify-between text-xs z-30 shrink-0 gap-3">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="flex items-center gap-1.5 text-stone-400 hover:text-amber-100 transition group py-1"
            title="Return to Home"
          >
            <ChevronLeft size={16} className="group-hover:-translate-x-0.5 transition-transform" />
            <span className="hidden sm:inline font-medium">Home</span>
          </Link>
          <div className="h-4 w-px bg-amber-900/50 hidden sm:block" />
          <div className="flex items-center gap-2">
            <Leaf size={14} className="text-amber-400" />
            <span className="font-serif font-bold text-sm tracking-tight text-amber-50">
              Thanksgiving Card Atelier
            </span>
            <span className="text-[10px] font-mono uppercase tracking-widest px-2 py-0.5 rounded-full bg-amber-900/60 text-amber-200 border border-amber-500/30 font-semibold hidden md:inline">
              Special Edition {festivalYear}
            </span>
          </div>
        </div>

        {/* Canvas View Switcher */}
        <div className="flex items-center bg-[#100a07] p-1 rounded-xl border border-amber-900/40 shadow-inner">
          <button
            type="button"
            onClick={() => {
              setCanvasMode('flat');
              if (envelopeOpened) setEnvelopeOpened(false);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              canvasMode === 'flat'
                ? 'bg-amber-400 text-stone-950 shadow-xs'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <Palette size={13} />
            <span>Live Card</span>
          </button>
          <button
            type="button"
            onClick={() => setCanvasMode('3D')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
              canvasMode === '3D'
                ? 'bg-amber-400 text-stone-950 shadow-xs'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            <Gift size={13} />
            <span>3D Envelope</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleSound}
            className={`p-2 rounded-xl border transition cursor-pointer shadow-xs ${
              soundEnabled
                ? 'bg-[#2a1b13] border-amber-500/40 text-amber-300 hover:text-white'
                : 'bg-[#120b08] border-stone-800 text-stone-500 hover:text-stone-300'
            }`}
            title={soundEnabled ? 'Mute Harvest Acoustic Audio' : 'Unmute Harvest Acoustic Audio'}
            aria-label="Toggle Sound"
          >
            {soundEnabled ? <Volume2 size={15} /> : <VolumeX size={15} />}
          </button>

          {!isReceiverMode && (
            <button
              type="button"
              onClick={handleGenerateLink}
              disabled={isGenerating}
              className="px-3.5 sm:px-4 py-1.5 rounded-xl bg-gradient-to-r from-amber-600 via-orange-600 to-amber-500 hover:from-amber-500 hover:to-orange-500 text-white text-xs font-bold transition flex items-center gap-1.5 shadow-md active:scale-95 cursor-pointer shrink-0"
            >
              <Send size={13} />
              <span>Share Gratitude</span>
            </button>
          )}
        </div>
      </header>

      {/* 2. MAIN WORKSPACE */}
      <div className="flex-1 flex flex-col lg:flex-row relative z-20">
        {/* LEFT CONTROL PANEL (Hidden in receiver view) */}
        {!isReceiverMode && (
          <aside className="w-full lg:w-[400px] xl:w-[430px] bg-[#160e0a]/95 border-b lg:border-b-0 lg:border-r border-amber-900/40 flex flex-col shrink-0">
            {/* Studio Tabs */}
            <div className="grid grid-cols-3 border-b border-amber-900/40 p-2 gap-1.5 bg-[#120b07]">
              <button
                type="button"
                onClick={() => setActiveTab('names')}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'names'
                    ? 'bg-amber-400 text-stone-950'
                    : 'text-stone-400 hover:text-amber-100 hover:bg-white/5'
                }`}
              >
                <SlidersHorizontal size={13} />
                <span>Names</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('artwork')}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'artwork'
                    ? 'bg-amber-400 text-stone-950'
                    : 'text-stone-400 hover:text-amber-100 hover:bg-white/5'
                }`}
              >
                <Palette size={13} />
                <span>Aesthetic</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('message')}
                className={`py-2 px-2 rounded-xl text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer ${
                  activeTab === 'message'
                    ? 'bg-amber-400 text-stone-950'
                    : 'text-stone-400 hover:text-amber-100 hover:bg-white/5'
                }`}
              >
                <MessageSquare size={13} />
                <span>Message</span>
              </button>
            </div>

            {/* Studio Tab Body */}
            <div className="p-5 space-y-5 flex-1 overflow-y-auto">
              {activeTab === 'names' && (
                <div className="space-y-4">
                  <div>
                    <h1 className="text-xl font-serif font-normal text-amber-50">
                      Cozy Thanksgiving Card Maker
                    </h1>
                    <p className="text-xs text-stone-400 font-light mt-1">
                      Craft an autumn keepsake with warm film photography and acoustic folk chimes.
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="tg-recipient" className="text-xs font-bold text-amber-100">
                      To (Recipient Name)
                    </label>
                    <input
                      id="tg-recipient"
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="e.g. Mom, Sarah, The Miller Family"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#241811] border border-amber-900/50 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="tg-sender" className="text-xs font-bold text-amber-100">
                      From (Your Name)
                    </label>
                    <input
                      id="tg-sender"
                      type="text"
                      value={senderName}
                      onChange={(e) => setSenderName(e.target.value)}
                      placeholder="e.g. Alex & Maya"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#241811] border border-amber-900/50 text-xs text-white placeholder-stone-500 focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveTab('artwork')}
                    className="w-full py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-amber-100 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>Choose Cozy Paper & Photo</span>
                    <ArrowRight size={13} />
                  </button>
                </div>
              )}

              {activeTab === 'artwork' && (
                <div className="space-y-3">
                  <p className="text-xs text-stone-400 font-light">
                    Select an editorial stationery layout & 35mm autumn aesthetic:
                  </p>
                  <div className="grid grid-cols-1 gap-2.5">
                    {THANKSGIVING_THEMES.map((theme) => {
                      const isSelected = selectedThemeId === theme.id;
                      return (
                        <button
                          key={theme.id}
                          type="button"
                          onClick={() => {
                            setSelectedThemeId(theme.id);
                            if (
                              !customMessage ||
                              THANKSGIVING_THEMES.some((t) => t.defaultMessage === customMessage)
                            ) {
                              setCustomMessage(theme.defaultMessage);
                            }
                          }}
                          className={`flex items-center gap-3 p-3 rounded-2xl border text-left transition cursor-pointer ${
                            isSelected
                              ? 'bg-amber-400/15 border-amber-400 shadow-sm'
                              : 'bg-[#241811]/70 border-amber-900/40 hover:border-amber-600/60'
                          }`}
                        >
                          <div
                            className="w-12 h-14 rounded-lg overflow-hidden shrink-0 border border-white/10 flex items-center justify-center"
                            style={{ backgroundColor: theme.accentBg }}
                          >
                            {theme.image ? (
                              <img
                                src={theme.image}
                                alt={theme.name}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <span
                                style={{ color: theme.accentText }}
                                className="font-serif italic text-xs"
                              >
                                Aa
                              </span>
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-xs font-bold text-amber-50 truncate">{theme.name}</p>
                            <p className="text-[11px] text-stone-400 truncate">{theme.subtitle}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'message' && (
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <label htmlFor="tg-custom-msg" className="text-xs font-bold text-amber-100">
                      Your Thanksgiving Message
                    </label>
                    <textarea
                      id="tg-custom-msg"
                      rows={4}
                      value={customMessage}
                      onChange={(e) => setCustomMessage(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#241811] border border-amber-900/50 text-xs text-white leading-relaxed focus:outline-none focus:border-amber-400"
                    />
                  </div>

                  <div className="space-y-2">
                    <p className="text-[11px] font-mono uppercase tracking-wider text-amber-300/80 font-bold">
                      Quick Gratitude Presets
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {MESSAGE_PRESETS.map((preset) => (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => setCustomMessage(preset.text)}
                          className="p-2.5 rounded-xl bg-[#241811] hover:bg-[#322117] border border-amber-900/40 text-left text-[11px] font-medium text-amber-100 transition cursor-pointer"
                        >
                          {preset.title}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-amber-900/30 space-y-2.5">
                <button
                  type="button"
                  onClick={handleGenerateLink}
                  className="w-full py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 font-extrabold text-xs uppercase tracking-wider transition flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Send size={13} />
                  <span>Generate Share Link</span>
                </button>
                <Link
                  to={`/create?template=${activeTheme.templateId}`}
                  className="w-full py-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-amber-100 text-xs font-semibold transition flex items-center justify-center gap-1.5 border border-amber-900/40"
                >
                  <span>Open in Full Card Atelier Studio</span>
                  <ArrowRight size={12} />
                </Link>
              </div>
            </div>
          </aside>
        )}

        {/* RIGHT PREVIEW STAGE */}
        <main className="flex-1 flex flex-col items-center justify-center p-6 sm:p-10 min-h-[540px] relative">
          {canvasMode === '3D' && !envelopeOpened ? (
            <div className="max-w-sm w-full text-center space-y-6 animate-fadeIn">
              <div className="space-y-2">
                <p className="text-[10px] font-mono uppercase tracking-widest text-amber-300 font-bold">
                  A Gratitude Note Has Arrived
                </p>
                <h2 className="text-2xl sm:text-3xl font-serif text-amber-50">
                  For {activeRecipient}
                </h2>
                <p className="text-xs text-stone-400">
                  Sent with warmth from <strong className="text-amber-200">{activeSender}</strong>
                </p>
              </div>

              {/* Autumn Wax-Sealed Envelope */}
              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="group relative mx-auto w-full max-w-[320px] aspect-[4/3] rounded-2xl bg-gradient-to-br from-[#3c2415] via-[#2b190e] to-[#1e1008] border border-amber-500/40 shadow-2xl flex flex-col items-center justify-center p-6 transition-transform duration-300 hover:scale-[1.02] cursor-pointer"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-amber-600 to-orange-800 border-2 border-amber-300/60 shadow-lg flex items-center justify-center text-amber-100 group-hover:scale-110 transition-transform">
                  <Leaf size={26} />
                </div>
                <span className="mt-4 text-xs font-serif italic text-amber-200">
                  Tap wax seal to open card
                </span>
              </button>
            </div>
          ) : (
            <div className="w-full max-w-[360px] sm:max-w-[400px] space-y-4 animate-fadeIn">
              <div className="aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-2xl border border-amber-500/20">
                <ModularCardInterior
                  templateId={activeTheme.templateId}
                  layoutVariant={activeTheme.layoutVariant}
                  headline={activeTheme.headline}
                  message={activeMessage}
                  recipientName={activeRecipient}
                  senderName={activeSender}
                  image={activeTheme.image}
                  backgroundColor={activeTheme.accentBg}
                  className="w-full h-full"
                />
              </div>

              <div className="flex items-center justify-between text-xs text-stone-300 px-1">
                <span>
                  From <strong className="text-amber-200">{activeSender}</strong>
                </span>
                {canvasMode === '3D' && (
                  <button
                    type="button"
                    onClick={handleReplayEnvelope}
                    className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-100 cursor-pointer"
                  >
                    <RotateCcw size={12} />
                    <span>Close Envelope</span>
                  </button>
                )}
              </div>

              {isReceiverMode && (
                <div className="pt-2 text-center">
                  <Link
                    to="/thanksgiving"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-extrabold uppercase tracking-wider transition shadow-lg"
                  >
                    <span>Send a Thanksgiving Card Back</span>
                    <ArrowRight size={13} />
                  </Link>
                </div>
              )}
            </div>
          )}
        </main>
      </div>

      {/* 3. SEO EDITORIAL & ETIQUETTE SECTION (Indexed Content) */}
      {!isReceiverMode && (
        <section className="relative z-20 bg-[#faf8f5] text-stone-900 border-t border-stone-200 py-14 px-4 sm:px-6 lg:px-10">
          <div className="max-w-5xl mx-auto space-y-10">
            <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 space-y-5 shadow-xs">
              <div className="flex items-center gap-2 text-amber-800 text-xs font-mono font-bold uppercase tracking-widest">
                <BookOpen size={14} />
                <span>Thanksgiving Gratitude Guide</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif text-stone-950">
                Why a Thoughtful Thanksgiving Note Means More Than Ever
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
                Between busy November schedules and friends scattered across cities, Thanksgiving offers a rare autumn pause to thank the people who quietly anchor our lives. Pair our 35mm autumn film photography with an unhurried personal note—whether to your host, your parents, or a friend miles away.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/blog/how-to-write-cozy-thanksgiving-cards-and-gratitude-notes"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 hover:text-amber-950 underline"
                >
                  <span>Read our Cozy Thanksgiving Writing Guide &rarr;</span>
                </Link>
                <Link
                  to="/templates/thanksgiving"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-stone-700 hover:text-stone-950 underline"
                >
                  <span>Browse Thanksgiving Wishes &amp; Templates &rarr;</span>
                </Link>
              </div>
            </div>

            <AdSenseBanner format="horizontal" />

            <PopularWishesDirectory currentSlug="/thanksgiving" limit={8} />
          </div>
        </section>
      )}

      {/* SHARE MODAL */}
      {showShareModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-[#1d130e] border border-amber-500/40 rounded-3xl p-6 space-y-4 shadow-2xl text-stone-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-amber-300">
                <CheckCircle2 size={18} />
                <h3 className="text-base font-serif font-bold text-white">
                  Thanksgiving Card Ready!
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowShareModal(false)}
                className="text-stone-400 hover:text-white p-1 cursor-pointer"
                aria-label="Close Share Modal"
              >
                <X size={16} />
              </button>
            </div>

            <p className="text-xs text-stone-300 font-light">
              Share this link on WhatsApp, iMessage, SMS, or email. Your recipient opens a warm 3D envelope with autumn folk music.
            </p>

            <div className="p-3 rounded-xl bg-black/40 border border-amber-900/50 text-[11px] font-mono text-amber-100 break-all max-h-24 overflow-y-auto">
              {generatedLink}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopyLink}
                className="flex-1 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {isCopied ? <Check size={14} /> : <Copy size={14} />}
                <span>{isCopied ? 'Copied!' : 'Copy Link'}</span>
              </button>
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${activeSender} sent you a Thanksgiving card on PreciousWishes! Open your 3D envelope here: ${generatedLink}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
              >
                WhatsApp
              </a>
              <a
                href={generatedLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
              >
                Test
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
