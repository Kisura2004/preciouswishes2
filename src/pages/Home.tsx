import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ArrowRight, 
  Search,
  X,
  Filter,
  ChevronDown,
  BookOpen
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { OCCASIONS_LIST, QUICK_BUILD_TEMPLATES, QuickTemplate } from '../data/templatesCatalog';
const TemplatePreviewModal = React.lazy(() => import('../components/TemplatePreviewModal'));
const StarryBackground3D = React.lazy(() => import('../components/three/StarryBackground3D'));
import ScrollFade from '../components/common/ScrollFade';
import Interactive3DTiltCard from '../components/common/Interactive3DTiltCard';
import AdSenseBanner from '../components/AdSenseBanner';
import { CardTemplatePreview } from '../components/CardTemplatePreview';
import { OccasionIcon } from '../components/OccasionIcon';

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
  const filteredTemplates = QUICK_BUILD_TEMPLATES.filter((tpl) => {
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
  });

  const displayedTemplates = filteredTemplates.slice(0, visibleCount);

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
    title: "Digital Greeting Cards & Celebration Wishes",
    description: "Design meaningful digital greeting cards and celebration wishes with gentle ambient music, 3D envelope physics, and instant short shareable links. Zero sign-up required.",
    keywords: "digital greeting cards, christmas cards, holiday cards, celebration wishes, e-cards with music, send birthday wishes, online greetings, wedding wishes, animated greeting cards",
    structuredData: homeSchema
  });

  return (
    <div className="space-y-16 py-12 font-sans select-none overflow-x-hidden bg-paper-texture">
      
      {/* HERO SECTION WITH 3D STARRY NIGHT BACKGROUND */}
      <section className="relative w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 text-center my-4">
        
        <div className="relative rounded-3xl overflow-hidden border border-amber-500/20 shadow-2xl py-16 sm:py-24 lg:py-28 px-6 sm:px-12 flex flex-col justify-center items-center min-h-[540px] sm:min-h-[600px] lg:min-h-[640px] bg-stone-950">
          {/* Cosmic Background Layer: Three.js on desktop, pure CSS on mobile to eliminate CPU freeze */}
          {!isMobileViewport ? (
            <React.Suspense fallback={<div className="absolute inset-0 bg-stone-950" />}>
              <StarryBackground3D className="rounded-3xl" intensity="full" />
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
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-200 rounded-full blur-xl opacity-40 group-hover:opacity-70 transition duration-500"></div>
                <CatHeartLogo size={96} priority={true} className="relative transform hover:scale-105 transition duration-300" />
              </div>
            </div>

            <div className="space-y-3.5 max-w-2xl mx-auto">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-tight tracking-tight font-normal drop-shadow-md">
                Handcrafted Digital Greeting Cards
              </h1>
              
              <p className="text-sm sm:text-base text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
                Pick a template or send a 10-second gift box with 3D envelope physics, gentle music, and a short share link—free with zero sign-up.
              </p>
            </div>
            
            {/* Clear Two-Path Hero Actions + Quick Holiday Shortcut */}
            <div className="pt-2 space-y-4">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-xl mx-auto">
                <Link
                  to="/create"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer shadow-lg hover:shadow-amber-400/25"
                >
                  <span>Design a Card</span>
                  <ArrowRight size={14} />
                </Link>
                <Link
                  to="/quick"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer border border-white/25 shadow-md"
                >
                  <span>Send a 10s Quick Wish</span>
                </Link>
              </div>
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

      {/* SIMPLE 3-WAY CHOOSER SO NEW VISITORS IMMEDIATELY UNDERSTAND THEIR OPTIONS */}
      <section id="chooser-ways" className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 scroll-mt-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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
                Search by occasion or style, preview how it looks, and click Use Template to edit text and music.
              </p>
            </div>

            <button
              type="button"
              onClick={() => navigate('/create?mode=customize')}
              className="text-xs font-bold text-stone-700 hover:text-stone-950 inline-flex items-center gap-1 transition shrink-0 cursor-pointer"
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
                placeholder="Search templates by occasion or mood (e.g. birthday, christmas, wedding, thank you)..."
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

            {/* Occasion filter tabs */}
            <div className="flex items-center gap-2 flex-wrap pb-1">
              <span className="text-xs font-bold text-stone-400 pr-2 shrink-0 flex items-center gap-1">
                <Filter size={12} />
                <span>Occasion:</span>
              </span>
              <button
                type="button"
                onClick={() => setSelectedOccasionFilter('all')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer whitespace-nowrap ${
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
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer whitespace-nowrap ${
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

          {/* Templates Grid with Interactive 3D Card Physics & Scroll Fade - 4 Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 pt-2">
            {displayedTemplates.map((template, index) => (
              <ScrollFade key={template.id} delayMs={index < 4 ? 0 : (index % 4) * 60} immediate={index < 4}>
                <Interactive3DTiltCard className="h-full">
                  <div className="flex flex-col justify-between group relative h-full bg-white rounded-2xl border border-stone-200/90 overflow-hidden hover:border-amber-400 hover:shadow-xl transition duration-300">
                    <div className="space-y-4">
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
                          priority={false}
                          onClick={() => setPreviewTemplate(template)}
                          className="rounded-none border-0 shadow-none hover:shadow-none"
                        />
                      </div>

                      <div className="px-5 py-3 space-y-1.5">
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[11px] font-mono font-bold text-amber-900 tracking-wider">
                            No. {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[11px] font-medium text-stone-500 uppercase tracking-wide">
                            {template.occasion}
                          </span>
                        </div>

                        <h3 className="text-sm font-serif font-bold text-stone-900 group-hover:text-amber-800 transition line-clamp-1">
                          {template.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-5 pt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          navigate(`/create?template=${template.id}`);
                        }}
                        className="flex-1 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 py-2.5 px-3 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <span>Use Template</span>
                        <ArrowRight size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(template)}
                        className="rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 py-2.5 px-3 text-xs font-bold text-stone-700 transition cursor-pointer"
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

      {/* EDITORIAL CRAFT, ETIQUETTE GUIDE & FAQS SECTION */}
      <section className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-2 space-y-8">
        <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 space-y-8 shadow-xs">
          <div className="space-y-3 max-w-3xl">
            <div className="flex items-center gap-2 text-amber-800 text-xs font-mono font-bold uppercase tracking-widest">
              <BookOpen size={14} />
              <span>PreciousWishes Digital Stationery &amp; Etiquette Guide</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-stone-950">
              How Thoughtful Words &amp; Tactile 3D Stationery Turn Brief Texts Into Keepsakes
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed">
              Most messages today disappear inside fast-moving group chats within minutes. PreciousWishes pairs 500&times;700 portrait editorial stationery&mdash;Vintage Letterpress, Botanical Linen, Midnight Gold, and festive Winter editions&mdash;with interactive 3D wax-seal envelopes and gentle instrumental melodies. Every card opens cleanly inside a recipient&apos;s phone browser via a short /c/ link, keeping sentiment focused without paywalls or logins.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <article className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-amber-800">Birthdays</span>
              <h3 className="text-base font-serif font-bold text-stone-900">Go Beyond &ldquo;HBD&rdquo;</h3>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Name one trait you admire or a small adventure from the past year. Pairing a portrait cake card with celebratory music makes milestone birthdays unforgettable.
              </p>
              <Link to="/templates/birthday" className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-800 hover:underline pt-1">
                <span>Birthday Card Guides</span>
                <ArrowRight size={11} />
              </Link>
            </article>

            <article className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-red-700">Holidays &amp; Christmas</span>
              <h3 className="text-base font-serif font-bold text-stone-900">Seasonal Peace &amp; Snowfall</h3>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Bridge long distances across time zones during winter holidays with our interactive Christmas Card Studio featuring snowfall, pine candlelight, and chimes.
              </p>
              <Link to="/christmas" className="inline-flex items-center gap-1 text-[11px] font-bold text-red-700 hover:underline pt-1">
                <span>Christmas Card Studio</span>
                <ArrowRight size={11} />
              </Link>
            </article>

            <article className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-emerald-800">Thank You &amp; Kindness</span>
              <h3 className="text-base font-serif font-bold text-stone-900">Specific Gratitude Lasts</h3>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Sending a prompt thank-you note after dinner, mentorship, or help during a busy week signals genuine respect and care.
              </p>
              <Link to="/templates/thank-you" className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-800 hover:underline pt-1">
                <span>Thank You Templates</span>
                <ArrowRight size={11} />
              </Link>
            </article>

            <article className="p-5 rounded-2xl bg-stone-50 border border-stone-200/80 space-y-2">
              <span className="text-[10px] font-mono uppercase tracking-wider font-bold text-indigo-700">10-Second Wishes</span>
              <h3 className="text-base font-serif font-bold text-stone-900">Encourage Friends Instantly</h3>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Celebrating good news, wishing luck before an interview, or cheering up a tired friend takes ten seconds in Quick Wish with zero login.
              </p>
              <Link to="/quick" className="inline-flex items-center gap-1 text-[11px] font-bold text-indigo-700 hover:underline pt-1">
                <span>Open Quick Wish</span>
                <ArrowRight size={11} />
              </Link>
            </article>
          </div>

          <div className="border-t border-stone-100 pt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="space-y-1.5">
              <h3 className="text-sm font-serif font-bold text-stone-900">What is PreciousWishes?</h3>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                An independent, 100% free online greeting card studio combining editorial stationery design, 3D wax-seal envelope unboxing, and Web Audio soundscapes without paywalls or sign-ups.
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-sm font-serif font-bold text-stone-900">How fast can I send a quick wish?</h3>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                Under 10 seconds in <Link to="/quick" className="font-semibold text-amber-800 hover:underline">Quick Wish</Link>. Recipients tap your short /c/ link in WhatsApp, iMessage, SMS, or email with zero app downloads or accounts.
              </p>
            </div>
            <div className="space-y-1.5">
              <h3 className="text-sm font-serif font-bold text-stone-900">How is card privacy handled?</h3>
              <p className="text-xs text-stone-600 font-light leading-relaxed">
                No user accounts or email addresses are required. Personal short links use strict noindex tags so private wishes stay between you and your recipient.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-1 text-xs font-bold border-t border-stone-100">
            <Link to="/templates" className="text-amber-800 hover:text-amber-950 underline">
              Browse Card Templates &rarr;
            </Link>
            <Link to="/wishes" className="text-stone-700 hover:text-stone-950 underline">
              200+ Wishes Library &rarr;
            </Link>
            <Link to="/blog" className="text-stone-700 hover:text-stone-950 underline">
              Read the PreciousWishes Blog &rarr;
            </Link>
            <Link to="/faq" className="text-stone-700 hover:text-stone-950 underline">
              FAQ &rarr;
            </Link>
            <Link to="/about" className="text-stone-700 hover:text-stone-950 underline">
              About &amp; Editorial Story &rarr;
            </Link>
            <Link to="/editorial-policy" className="text-stone-700 hover:text-stone-950 underline">
              Editorial Policy &amp; Curation Log &rarr;
            </Link>
          </div>
        </div>

        <AdSenseBanner format="horizontal" />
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
  );
}
