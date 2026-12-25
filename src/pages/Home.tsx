import React, { useState, useEffect, useLayoutEffect, useMemo, useCallback, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ArrowRight, 
  Search,
  X,
  Filter,
  ChevronDown,
  BookOpen,
  Gift,
  PenTool
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { OCCASIONS_LIST, QUICK_BUILD_TEMPLATES, QuickTemplate } from '../data/templatesCatalog';
import { prefetchRoute } from '../utils/prefetchRoutes';
const TemplatePreviewModal = React.lazy(() => import('../components/TemplatePreviewModal'));
const StarryBackground3D = React.lazy(() => import('../components/three/StarryBackground3D'));
import ScrollFade from '../components/common/ScrollFade';
import Interactive3DTiltCard from '../components/common/Interactive3DTiltCard';
import HomeLandingLoader from '../components/common/HomeLandingLoader';
import { CardTemplatePreview } from '../components/CardTemplatePreview';
import { OccasionIcon } from '../components/OccasionIcon';
import { SnowfallAnimationLayer } from '../components/ChristmasAssets';

const HOME_LOADER_SESSION_KEY = 'pw_home_loaded_v1';

function resolveThumbUrl(url?: string): string | null {
  if (!url) return null;
  return url.replace(
    /^(\/templates\/)(batch-\d+\/.+?)\.(webp|png|jpe?g)$/i,
    '$1thumbs/$2.webp'
  );
}

function preloadImage(src: string): Promise<void> {
  return new Promise((resolve) => {
    const img = new Image();
    const done = () => resolve();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(done).catch(done);
      } else {
        done();
      }
    };
    img.onerror = done;
    img.src = src;
  });
}

/**
 * Seasonal theme switch for the homepage hero.
 * Set to `false` anytime to instantly revert back to the original starry-night homepage.
 */
export const CHRISTMAS_HOME_THEME = false;

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedOccasionFilter, setSelectedOccasionFilter] = useState<string>('all');
  const [previewTemplate, setPreviewTemplate] = useState<QuickTemplate | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(8);

  // Viewport detection to skip heavy 3D WebGL on mobile devices (< 768px)
  const [isMobileViewport, setIsMobileViewport] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return window.innerWidth < 768;
  });

  // Coordinated landing preloader (runs once per tab session; never blocks SSR/bots)
  const [showLoader] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return window.sessionStorage.getItem(HOME_LOADER_SESSION_KEY) !== '1';
    } catch {
      return false;
    }
  });
  const [assetsReady, setAssetsReady] = useState<boolean>(() => !showLoader);
  const [coreAssetsDone, setCoreAssetsDone] = useState<boolean>(() => !showLoader);
  const [starryReady, setStarryReady] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return CHRISTMAS_HOME_THEME || window.innerWidth < 768;
  });
  const [loadProgress, setLoadProgress] = useState<number>(() => (showLoader ? 12 : 100));
  const loaderStartRef = useRef<number>(Date.now());
  const handleStarryReady = useCallback(() => setStarryReady(true), []);

  // Seamlessly hand off from the inline pre-React boot loader in index.html once React mounts
  useLayoutEffect(() => {
    if (typeof document === 'undefined') return;
    const win = window as Window & { __pwBootTimer?: number };
    if (win.__pwBootTimer) {
      window.clearTimeout(win.__pwBootTimer);
      win.__pwBootTimer = undefined;
    }
    document.documentElement.classList.remove('pw-booting');
    const bootEl = document.getElementById('pw-boot-loader');
    if (bootEl && bootEl.parentNode) {
      bootEl.parentNode.removeChild(bootEl);
    }
  }, []);

  // Preload fonts, logo, hero backdrop, and first 4 visible template previews in parallel
  useEffect(() => {
    if (!showLoader || assetsReady) return;
    let cancelled = false;
    const needsStarry = !CHRISTMAS_HOME_THEME && !isMobileViewport;

    const urls = new Set<string>(['/logo.webp']);
    if (CHRISTMAS_HOME_THEME) urls.add('/images/christmas-hero-trees.jpg');
    for (const tpl of QUICK_BUILD_TEMPLATES.slice(0, 4)) {
      const thumb = resolveThumbUrl(tpl.design?.backgroundImage || tpl.image);
      if (thumb) urls.add(thumb);
    }

    const totalTasks = urls.size + 1 + (needsStarry ? 1 : 0);
    let completed = 0;
    const tick = () => {
      completed += 1;
      if (!cancelled) {
        setLoadProgress((prev) => Math.max(prev, Math.min(94, Math.round((completed / totalTasks) * 88) + 8)));
      }
    };

    // Safety cap so slow networks never trap the user on the loader
    const safetyTimer = window.setTimeout(() => {
      if (cancelled) return;
      setCoreAssetsDone(true);
      setStarryReady(true);
    }, 3000);

    const fontTask =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.then(tick).catch(tick)
        : Promise.resolve().then(tick);

    const imageTasks = Array.from(urls).map((url) => preloadImage(url).then(tick));

    Promise.all([fontTask, ...imageTasks]).then(() => {
      if (!cancelled) setCoreAssetsDone(true);
    });

    return () => {
      cancelled = true;
      window.clearTimeout(safetyTimer);
    };
  }, [showLoader, assetsReady, isMobileViewport]);

  // Reveal everything together once fonts, images, and desktop 3D background are all ready
  useEffect(() => {
    if (!showLoader || assetsReady || !coreAssetsDone || !starryReady) return;
    const elapsed = Date.now() - loaderStartRef.current;
    const waitMs = Math.max(0, 420 - elapsed);
    setLoadProgress(96);
    const t = window.setTimeout(() => {
      setLoadProgress(100);
      setAssetsReady(true);
      try {
        window.sessionStorage.setItem(HOME_LOADER_SESSION_KEY, '1');
      } catch {}
    }, waitMs);
    return () => window.clearTimeout(t);
  }, [showLoader, assetsReady, coreAssetsDone, starryReady]);

  // Lock body scroll smoothly while the landing loader covers the screen
  useEffect(() => {
    if (!showLoader || assetsReady || typeof document === 'undefined') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [showLoader, assetsReady]);

  useEffect(() => {
    const handleResize = () => {
      setIsMobileViewport(window.innerWidth < 768);
    };
    window.addEventListener('resize', handleResize, { passive: true });
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Auto Scroll to Hash (#about, #contact, #faq) on load or location hash change
  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const elem = document.getElementById(targetId);
      if (elem) {
        setTimeout(() => {
          elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [location.hash]);

  // Optimized Search & Filter matching
  const filteredTemplates = useMemo(() => QUICK_BUILD_TEMPLATES.filter((tpl) => {
    const matchesOccasion = 
      selectedOccasionFilter === 'all' || 
      tpl.occasion === selectedOccasionFilter || 
      tpl.category === selectedOccasionFilter;
    
    if (!searchQuery.trim()) {
      return matchesOccasion;
    }

    const rawQuery = searchQuery.toLowerCase().trim();
    const stopwords = ['a', 'an', 'the', 'for', 'to', 'my', 'our', 'is', 'and'];
    const tokens = rawQuery.split(/\s+/).filter(w => !stopwords.includes(w));
    const effectiveTokens = tokens.length > 0 ? tokens : [rawQuery];

    const searchableText = [
      tpl.title || '',
      tpl.category || '',
      tpl.occasion || '',
      tpl.tag || '',
      (tpl.tags || []).join(' '),
      (tpl.keywords || []).join(' '),
      tpl.defaultMessage || '',
      tpl.description || ''
    ].join(' ').toLowerCase();

    const matchesSearch = effectiveTokens.every(token => searchableText.includes(token));
    return matchesOccasion && matchesSearch;
  }), [selectedOccasionFilter, searchQuery]);

  const displayedTemplates = useMemo(() => filteredTemplates.slice(0, visibleCount), [filteredTemplates, visibleCount]);

  // SEO Structured Schema with Rich WebApplication & FAQPage Graph for Top Search Indexing
  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        "@id": `${window.location.origin}/#webapp`,
        "name": "PreciousWishes - Digital Greeting Cards & Celebration Wishes",
        "description": "Design custom digital greeting cards, celebratory wishes, and seasonal greetings with gentle music, 3D envelope unboxing, and instant shareable links.",
        "url": window.location.origin,
        "applicationCategory": "DesignApplication",
        "operatingSystem": "Web Browser",
        "isAccessibleForFree": true,
        "provider": {
          "@type": "Organization",
          "name": "PreciousWishes",
          "url": window.location.origin
        },
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "featureList": [
          "Custom Typography & Curated Fonts",
          "Ambient Procedural Soundscapes",
          "3D Envelope Unboxing Animations",
          "Instant Short Shareable Links",
          "Zero Account Sign-Up Required",
          "No Hidden Fees or Subscriptions"
        ],
        "potentialAction": {
          "@type": "CreateAction",
          "name": "Create a Greeting Card",
          "target": `${window.location.origin}/create`
        }
      },
      {
        "@type": "FAQPage",
        "@id": `${window.location.origin}/#faq`,
        "mainEntity": [
          {
            "@type": "Question",
            "name": "What is PreciousWishes?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "PreciousWishes is a free digital greeting card studio and quick-wish platform combining tactile 3D folding envelopes, curated stationery typography, and soothing acoustic soundscapes without forced app installs or user accounts."
            }
          },
          {
            "@type": "Question",
            "name": "Do recipients need an app or account to open cards?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Recipients tap your short shareable link to watch the 3D wax-seal envelope open with animated particles and gentle background music directly in any phone or desktop browser."
            }
          },
          {
            "@type": "Question",
            "name": "How does PreciousWishes protect card privacy?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No account registration or email signup is ever needed. Short links (/c/slug) save only the card design you choose to send and are excluded from search engines via noindex and robots.txt, while legacy URL links continue working seamlessly."
            }
          }
        ]
      }
    ]
  };

  useDocumentMetadata({
    title: "Free Greeting Card & Wish Maker Online",
    description: "Create custom birthday cards, congratulations wishes, and 3D folding greeting cards with music. Design and share your personalized digital card now!",
    keywords: "digital greeting cards, christmas cards, holiday cards, celebration wishes, e-cards with music, send birthday wishes, online greetings, wedding wishes, animated greeting cards",
    structuredData: homeSchema
  });

  return (
    <>
      {showLoader && <HomeLandingLoader ready={assetsReady} progress={loadProgress} />}
      <div
        className={`space-y-16 py-12 font-sans select-none overflow-x-hidden bg-paper-texture transition-opacity duration-500 ease-out ${
          assetsReady ? 'opacity-100' : 'opacity-0'
        }`}
      >
      
      {/* HERO SECTION (Reversible: toggle CHRISTMAS_HOME_THEME at top of file to revert) */}
      <section className="relative w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 text-center my-4">
        
        <div
          className={`relative rounded-3xl overflow-hidden shadow-2xl py-16 sm:py-24 lg:py-28 px-6 sm:px-12 flex flex-col justify-center items-center min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] border ${
            CHRISTMAS_HOME_THEME
              ? 'border-[#C5A467]/35 bg-[#081713]'
              : 'border-amber-500/20 bg-stone-950'
          }`}
        >
          {CHRISTMAS_HOME_THEME ? (
            <>
              {/* Seasonal Vibrant Christmas Trees Hero Backdrop */}
              <img
                src="/images/christmas-hero-trees.jpg"
                alt=""
                aria-hidden="true"
                fetchPriority="high"
                decoding="async"
                className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01] select-none pointer-events-none z-0"
              />
              {/* Balanced Center Vignette — keeps trees vibrant on sides & center text crisp */}
              <div
                className="absolute inset-0 rounded-3xl pointer-events-none select-none z-0"
                style={{
                  background:
                    'radial-gradient(ellipse at 50% 48%, rgba(5,16,13,0.62) 0%, rgba(5,16,13,0.34) 48%, rgba(5,16,13,0.18) 100%)',
                }}
              />
              {/* Warm golden & ruby festive edge glow */}
              <div className="absolute inset-0 rounded-3xl bg-[linear-gradient(180deg,rgba(8,23,19,0.22)_0%,transparent_28%,transparent_72%,rgba(8,23,19,0.42)_100%)] pointer-events-none z-0" />
              <SnowfallAnimationLayer
                intensity={isMobileViewport ? 'light' : 'medium'}
                className="absolute inset-0 rounded-3xl pointer-events-none z-0"
              />
            </>
          ) : !isMobileViewport ? (
            /* Cosmic Background Layer: Three.js on desktop, pure CSS on mobile to eliminate CPU freeze */
            <React.Suspense fallback={<div className="absolute inset-0 bg-stone-950" />}>
              <StarryBackground3D className="rounded-3xl" intensity="full" onReady={handleStarryReady} />
            </React.Suspense>
          ) : (
            <div
              className="absolute inset-0 rounded-3xl pointer-events-none overflow-hidden select-none z-0"
              style={{
                background: 'radial-gradient(ellipse at 50% 100%, #050814 0%, #020308 60%, #010204 100%)'
              }}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_30%,rgba(253,230,138,0.12)_0%,transparent_50%),radial-gradient(circle_at_80%_70%,rgba(217,119,6,0.08)_0%,transparent_60%)] pointer-events-none" />
            </div>
          )}

          {/* Foreground Interactive Content Layer */}
          <div className="relative z-10 space-y-7 max-w-4xl mx-auto my-auto">
            {/* MINIMALIST LOGO DISPLAY */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative group p-2">
                <div
                  className={`absolute -inset-1 rounded-full blur-xl opacity-45 group-hover:opacity-75 transition duration-500 ${
                    CHRISTMAS_HOME_THEME
                      ? 'bg-gradient-to-r from-[#F5E8C7] via-[#C5A467] to-[#8B1E2E]'
                      : 'bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-200'
                  }`}
                ></div>
                <CatHeartLogo size={96} priority={true} className="relative transform hover:scale-105 transition duration-300" />
              </div>
            </div>

            <div className="space-y-3.5 max-w-2xl mx-auto">
              {CHRISTMAS_HOME_THEME && (
                <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#F5E8C7]/90">
                  Season&apos;s Greetings • Christmas Edition
                </p>
              )}
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-tight tracking-tight font-normal drop-shadow-md">
                {CHRISTMAS_HOME_THEME
                  ? 'Handcrafted Christmas Wishes & 3D Cards'
                  : 'Handcrafted Digital Greeting Cards'}
              </h1>
              
              <p className="text-sm sm:text-base text-stone-200/90 font-light max-w-xl mx-auto leading-relaxed">
                {CHRISTMAS_HOME_THEME
                  ? 'Send a festive 3D Christmas card with falling snow and music, or write a personal handwritten wish card and share it instantly—free with zero sign-up.'
                  : 'Pick a template or send a 10-second gift box with 3D envelope physics, gentle music, and a short share link—free with zero sign-up.'}
              </p>
            </div>
            
            {/* Hero Actions */}
            <div className="pt-2 space-y-4">
              {CHRISTMAS_HOME_THEME ? (
                <>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-2xl mx-auto">
                    <Link
                      to="/christmas"
                      onMouseEnter={() => prefetchRoute('/christmas')}
                      onFocus={() => prefetchRoute('/christmas')}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#8B1E2E] via-[#A6283B] to-[#B8893D] hover:from-[#9F2436] hover:to-[#C89847] text-white px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer shadow-lg border border-[#F5E8C7]/25"
                    >
                      <Gift size={14} />
                      <span>Christmas Wish Card</span>
                      <ArrowRight size={14} />
                    </Link>
                    <Link
                      to="/christmas/handwritten"
                      onMouseEnter={() => prefetchRoute('/christmas/handwritten')}
                      onFocus={() => prefetchRoute('/christmas/handwritten')}
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#FCF8EF] hover:bg-white text-stone-900 px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer shadow-lg border border-[#C5A467]/40"
                    >
                      <PenTool size={14} />
                      <span>Hand Written Card</span>
                    </Link>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-5 pt-1 text-xs text-[#F5E8C7]/85">
                    <Link
                      to="/create"
                      onMouseEnter={() => prefetchRoute('/create')}
                      onFocus={() => prefetchRoute('/create')}
                      className="hover:text-white underline underline-offset-4 decoration-[#C5A467]/50 transition"
                    >
                      Design Any Card
                    </Link>
                    <span className="text-[#C5A467]/40" aria-hidden="true">•</span>
                    <Link
                      to="/quick"
                      onMouseEnter={() => prefetchRoute('/quick')}
                      onFocus={() => prefetchRoute('/quick')}
                      className="hover:text-white underline underline-offset-4 decoration-[#C5A467]/50 transition"
                    >
                      Send a 10s Quick Wish
                    </Link>
                  </div>
                </>
              ) : (
                <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 max-w-2xl mx-auto">
                  <Link
                    to="/create"
                    onMouseEnter={() => prefetchRoute('/create')}
                    onFocus={() => prefetchRoute('/create')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer shadow-lg hover:shadow-amber-400/25"
                  >
                    <span>Design a Card</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/quick"
                    onMouseEnter={() => prefetchRoute('/quick')}
                    onFocus={() => prefetchRoute('/quick')}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer border border-white/25 shadow-md"
                  >
                    <span>Send a 10s Quick Wish</span>
                  </Link>
                </div>
              )}
              <div className="pt-2 flex justify-center">
                <a
                  href="#chooser-ways"
                  aria-label="Scroll down to explore card options and templates"
                  title="Explore options below"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 hover:bg-white/15 text-amber-300 hover:text-amber-200 transition cursor-pointer animate-bounce"
                >
                  <ChevronDown size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

      </section>

      {/* SIMPLE 4-WAY CHOOSER SO NEW VISITORS IMMEDIATELY UNDERSTAND THEIR OPTIONS */}
      <section id="chooser-ways" className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 scroll-mt-20">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href="#quick-build"
            className="group p-5 rounded-2xl bg-white border border-stone-200 hover:border-amber-400 shadow-2xs hover:shadow-sm transition flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800">1. Ready-Made</span>
              <h2 className="text-base font-serif font-bold text-stone-900 group-hover:text-amber-800 transition">Start From a Template</h2>
              <p className="text-xs text-stone-500 font-light leading-relaxed">Choose an occasion card below, change names &amp; notes, and share.</p>
            </div>
            <ArrowRight size={16} className="text-stone-400 group-hover:text-amber-700 mt-1 shrink-0" />
          </a>
          <Link
            to="/quick"
            className="group p-5 rounded-2xl bg-white border border-stone-200 hover:border-amber-400 shadow-2xs hover:shadow-sm transition flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-800">2. Fastest (10s)</span>
              <h2 className="text-base font-serif font-bold text-stone-900 group-hover:text-amber-800 transition">10-Second Quick Wish</h2>
              <p className="text-xs text-stone-500 font-light leading-relaxed">No canvas editor—pick a vibe, type a note, and share a 3D gift box.</p>
            </div>
            <ArrowRight size={16} className="text-stone-400 group-hover:text-amber-700 mt-1 shrink-0" />
          </Link>
          <Link
            to="/christmas"
            className="group p-5 rounded-2xl bg-gradient-to-br from-red-950 via-stone-950 to-emerald-950 border border-red-800/60 hover:border-amber-400 shadow-xs transition flex items-start justify-between gap-4 text-white"
          >
            <div className="space-y-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-amber-300">3. Seasonal Special</span>
              <h2 className="text-base font-serif font-bold text-white">Christmas Card Studio</h2>
              <p className="text-xs text-stone-300 font-light leading-relaxed">Snowfall, Santa &amp; pine cards with a 3D golden-bell envelope.</p>
            </div>
            <ArrowRight size={16} className="text-amber-300 mt-1 shrink-0" />
          </Link>
          <Link
            to="/christmas/handwritten"
            onMouseEnter={() => prefetchRoute('/christmas/handwritten')}
            onFocus={() => prefetchRoute('/christmas/handwritten')}
            className="group p-5 rounded-2xl bg-[#FCF8EF] border border-[#C5A467]/50 hover:border-amber-500 shadow-2xs hover:shadow-sm transition flex items-start justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#8A6732]">4. Personal Note</span>
                <span className="px-2 py-0.5 rounded-full bg-[#C5A467]/20 border border-[#C5A467]/40 text-[#8A6732] text-[9px] font-bold uppercase tracking-wider">Free • Short Ad</span>
              </div>
              <h2 className="text-base font-serif font-bold text-stone-900 group-hover:text-[#8A6732] transition">Hand Written Card</h2>
              <p className="text-xs text-stone-600 font-light leading-relaxed">Write a love note or say sorry in your own handwriting, add an MP3 song, and send a private link.</p>
            </div>
            <ArrowRight size={16} className="text-[#8A6732] mt-1 shrink-0" />
          </Link>
        </div>
      </section>

      {/* QUICK BUILD & SEARCH TEMPLATES SECTION */}
      <section id="quick-build" className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 space-y-6">
        
        <div className="border border-stone-200/80 bg-white/90 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-100 pb-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif text-stone-900">
                Choose a Card Template
              </h2>
              <p className="text-xs text-stone-500 font-light mt-1">
                Pick a template below to preview or customize.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/create?mode=customize')}
              className="min-h-[44px] py-2 text-xs font-bold text-stone-700 hover:text-stone-950 inline-flex items-center gap-1 transition shrink-0 cursor-pointer"
            >
              <span>Or start with a blank card</span>
              <ArrowRight size={13} />
            </button>
          </div>

          {/* SEARCH BAR & FILTERS */}
          <div className="space-y-4">
            
            {/* Search Input Box */}
            <div className="relative max-w-2xl w-full">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                <Search size={16} />
              </div>
              <input
                id="template-search"
                name="templateSearch"
                aria-label="Search templates"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search birthday, wedding, thank you..."
                className="w-full pl-10 pr-10 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:bg-white transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 hover:text-stone-800"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            {/* Occasion filter tabs (single horizontal scroll row on mobile) */}
            <div className="flex items-center gap-2 overflow-x-auto flex-nowrap sm:flex-wrap pb-2 -mx-1 px-1 sm:mx-0 sm:px-0">
              <span className="text-xs font-bold text-stone-400 pr-2 shrink-0 flex items-center gap-1">
                <Filter size={12} />
                <span>Occasion:</span>
              </span>
              <button
                type="button"
                onClick={() => setSelectedOccasionFilter('all')}
                className={`min-h-[44px] sm:min-h-0 px-3.5 py-2 sm:py-1.5 rounded-full text-xs font-medium transition cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedOccasionFilter === 'all'
                    ? 'bg-stone-900 text-white font-bold shadow-xs'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
                }`}
              >
                All Occasions
              </button>
              {OCCASIONS_LIST.filter(o => o.id !== 'custom').map((occ) => (
                <button
                  key={occ.id}
                  type="button"
                  onClick={() => setSelectedOccasionFilter(occ.id)}
                  className={`min-h-[44px] sm:min-h-0 inline-flex items-center gap-1.5 px-3 py-2 sm:py-1.5 rounded-full text-xs font-medium transition cursor-pointer whitespace-nowrap shrink-0 ${
                    selectedOccasionFilter === occ.id
                      ? 'bg-stone-900 text-white font-bold shadow-xs'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                  }`}
                >
                  <OccasionIcon id={occ.id} size={14} strokeWidth={1.6} className="shrink-0 pointer-events-none select-none opacity-80" />
                  <span>{occ.label}</span>
                </button>
              ))}
            </div>

          </div>

          {/* Templates Grid with Interactive 3D Card Physics & Scroll Fade - 2 Cols Mobile / 4 Cols Desktop */}
          <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 lg:gap-8 pt-2">
            {displayedTemplates.map((template, index) => (
              <ScrollFade key={template.id} delayMs={index < 4 ? 0 : (index % 4) * 60} immediate={index < 4}>
                <Interactive3DTiltCard className="h-full">
                  <div className="flex flex-col justify-between group relative h-full bg-white rounded-2xl border border-stone-200/90 overflow-hidden hover:border-amber-400 hover:shadow-xl transition duration-300">
                    <div className="space-y-2 sm:space-y-4">
                      {/* Full-bleed seamless card preview */}
                      <div className="w-full overflow-hidden bg-stone-100 border-b border-stone-100">
                        <CardTemplatePreview
                          title={template.title}
                          templateId={template.id}
                          headline={template.headline}
                          message={template.defaultMessage}
                          image={template.image}
                          design={template.design}
                          fullPreview={true}
                          priority={index < 4}
                          onClick={() => setPreviewTemplate(template)}
                          className="rounded-none border-0 shadow-none hover:shadow-none"
                        />
                      </div>

                      <div className="px-3 py-1.5 sm:px-5 sm:py-3 space-y-1">
                        <div className="flex justify-between items-center gap-1 sm:gap-2">
                          <span className="text-[10px] sm:text-[11px] font-mono font-bold text-amber-900 tracking-wider">
                            No. {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[10px] sm:text-[11px] font-medium text-stone-500 uppercase tracking-wide truncate">
                            {template.occasion}
                          </span>
                        </div>

                        <h3 className="text-xs sm:text-sm font-serif font-bold text-stone-900 group-hover:text-amber-800 transition line-clamp-1">
                          {template.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-2.5 pt-1.5 sm:p-5 sm:pt-3 flex flex-col sm:flex-row items-stretch sm:items-center gap-1.5 sm:gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigate(`/create?template=${template.id}`);
                        }}
                        className="flex-1 min-h-[44px] rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 py-2.5 px-2.5 sm:px-3 text-[11px] sm:text-xs font-bold transition flex items-center justify-center gap-1 cursor-pointer shadow-2xs"
                      >
                        <span>Use Template</span>
                        <ArrowRight size={12} className="shrink-0" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(template)}
                        className="min-h-[44px] rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 py-2.5 px-2.5 sm:px-3 text-[11px] sm:text-xs font-bold text-stone-700 transition cursor-pointer"
                      >
                        Preview
                      </button>
                    </div>
                  </div>
                </Interactive3DTiltCard>
              </ScrollFade>
            ))}
          </div>

          {/* See More Templates & Browse All Templates Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-6">
            {filteredTemplates.length > visibleCount && (
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 8)}
                className="px-6 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-sm active:scale-98"
              >
                <span>See More Templates</span>
                <ChevronDown size={14} />
              </button>
            )}

            <Link
              to="/templates"
              onMouseEnter={() => prefetchRoute('/templates')}
              onFocus={() => prefetchRoute('/templates')}
              className="px-6 py-3 rounded-full border border-stone-300 bg-white hover:bg-stone-50 text-stone-900 text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-2xs hover:shadow-sm"
            >
              <span>See All Templates ({QUICK_BUILD_TEMPLATES.length})</span>
              <ArrowRight size={14} className="text-amber-600" />
            </Link>
          </div>

          {filteredTemplates.length === 0 && (
            <div className="text-center py-12 space-y-3 bg-stone-50 rounded-2xl border border-stone-200/60">
              <p className="text-xs font-medium text-stone-500">
                No templates match "{searchQuery}". Try searching for terms like "dog", "birthday", "friend", or "mom".
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedOccasionFilter('all');
                }}
                className="text-xs font-bold text-stone-800 underline cursor-pointer"
              >
                Clear search & filters
              </button>
            </div>
          )}

        </div>

      </section>

      {/* PRECIOUSWEDDINGS CALLOUT STRIP */}
      <section className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <Link
          to="/weddings"
          onMouseEnter={() => prefetchRoute('/weddings')}
          onFocus={() => prefetchRoute('/weddings')}
          className="group flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#DFD8CA] bg-[#F9F7F3] hover:border-[#A6834D] px-5 py-4 sm:px-7 sm:py-5 transition shadow-2xs"
        >
          <p className="text-sm sm:text-base font-serif text-[#181615]">
            Planning a wedding?{' '}
            <strong className="font-semibold">PreciousWeddings</strong> &mdash; LKR 5,000 per 100 guests
          </p>
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#5E6B5C] group-hover:text-[#181615] transition shrink-0">
            <span>Explore Weddings</span>
            <ArrowRight size={14} />
          </span>
        </Link>
      </section>

      {/* DELIVERING SENTIMENT: SIMPLE, CALM */}
      <section className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8">
        <div className="text-center space-y-1">
          <h2 className="text-2xl sm:text-3xl font-serif text-stone-900">
            Thoughtful digital delivery made simple
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <ScrollFade delayMs={0}>
            <div className="p-6 border border-stone-200 rounded-2xl bg-white space-y-3 h-full">
              <div className="h-8 w-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-800 text-sm font-bold">
                1
              </div>
              <h3 className="text-sm font-bold text-stone-900 font-serif">Pick or Customize</h3>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Choose a pre-written template or write your own message in our studio.
              </p>
            </div>
          </ScrollFade>

          <ScrollFade delayMs={120}>
            <div className="p-6 border border-stone-200 rounded-2xl bg-white space-y-3 h-full">
              <div className="h-8 w-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-800 text-sm font-bold">
                2
              </div>
              <h3 className="text-sm font-bold text-stone-900 font-serif">Add Music & Stamps</h3>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Enhance your card with charming stamps and background music.
              </p>
            </div>
          </ScrollFade>

          <ScrollFade delayMs={240}>
            <div className="p-6 border border-stone-200 rounded-2xl bg-white space-y-3 h-full">
              <div className="h-8 w-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-800 text-sm font-bold">
                3
              </div>
              <h3 className="text-sm font-bold text-stone-900 font-serif">Instant Link Sharing</h3>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Generate a lightweight share link. Your recipient opens an elegant card on any device.
              </p>
            </div>
          </ScrollFade>
        </div>
      </section>

      {/* SIMPLIFIED QUIET EDITORIAL & FAQ STRIP */}
      <section className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-2">
        <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center gap-2 text-amber-800 text-[11px] font-mono font-bold uppercase tracking-widest">
              <BookOpen size={13} />
              <span>Craft &amp; Privacy</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-serif text-stone-950 leading-snug">
              Digital Stationery Made to Feel Personal
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed max-w-2xl">
              PreciousWishes pairs portrait stationery, 3D wax-seal envelopes, and gentle melodies into lightweight links that open directly in any browser&mdash;free and private with no login required.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2 text-xs font-bold">
              <Link to="/templates" className="text-amber-800 hover:text-amber-950 underline">
                Browse Templates &rarr;
              </Link>
              <Link to="/blog" className="text-stone-700 hover:text-stone-950 underline">
                Writing Guides &rarr;
              </Link>
              <Link to="/editorial-policy" className="text-stone-700 hover:text-stone-950 underline">
                Editorial Standards &rarr;
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5 divide-y divide-stone-100 border-t lg:border-t-0 lg:border-l border-stone-100 pt-4 lg:pt-0 lg:pl-8">
            <details className="group py-2.5">
              <summary className="flex items-center justify-between gap-3 text-xs sm:text-sm font-serif font-semibold text-stone-900 cursor-pointer list-none">
                <span>Is PreciousWishes completely free?</span>
                <span className="text-stone-400 group-open:rotate-180 transition-transform text-xs">&#9662;</span>
              </summary>
              <p className="text-xs text-stone-600 font-light leading-relaxed pt-2">
                Yes&mdash;designing templates, adding music, downloading PNGs, and sharing 3D greeting links are 100% free with zero sign-ups or subscriptions.
              </p>
            </details>

            <details className="group py-2.5">
              <summary className="flex items-center justify-between gap-3 text-xs sm:text-sm font-serif font-semibold text-stone-900 cursor-pointer list-none">
                <span>Do recipients need an app or account?</span>
                <span className="text-stone-400 group-open:rotate-180 transition-transform text-xs">&#9662;</span>
              </summary>
              <p className="text-xs text-stone-600 font-light leading-relaxed pt-2">
                No. Recipients simply tap your short link on WhatsApp, iMessage, SMS, or email to open the interactive 3D card directly in their browser.
              </p>
            </details>

            <details className="group py-2.5">
              <summary className="flex items-center justify-between gap-3 text-xs sm:text-sm font-serif font-semibold text-stone-900 cursor-pointer list-none">
                <span>How is card privacy handled?</span>
                <span className="text-stone-400 group-open:rotate-180 transition-transform text-xs">&#9662;</span>
              </summary>
              <p className="text-xs text-stone-600 font-light leading-relaxed pt-2">
                Personal shared card links require no accounts and carry strict <code className="font-mono text-[11px]">noindex</code> tags so private notes stay strictly between you and your recipient.
              </p>
            </details>
          </div>
        </div>

      </section>

      {/* FULL TEMPLATE PREVIEW MODAL */}
      {previewTemplate && (
        <React.Suspense fallback={null}>
          <TemplatePreviewModal
            template={previewTemplate}
            onClose={() => setPreviewTemplate(null)}
            onCustomize={(tpl) => {
              setPreviewTemplate(null);
              navigate(`/create?template=${tpl.id}`);
            }}
          />
        </React.Suspense>
      )}

    </div>
    </>
  );
}
