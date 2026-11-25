import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ArrowRight, 
  Search,
  X,
  Filter,
  ChevronDown,
  ChevronUp,
  Shield,
  Heart,
  Music,
  HelpCircle,
  Send,
  CheckCircle,
  Mail,
  Gift,
  BookOpen,
  Award,
  Check,
  Flame,
  Star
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
        "applicationCategory": "GreetingCards",
        "operatingSystem": "All",
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD"
        },
        "featureList": [
          "Custom Typography & Curated Google Fonts",
          "Ambient Procedural Soundscapes",
          "3D Envelope Unboxing Animations",
          "Instant Shareable Private Links",
          "Zero Personal Data Stored",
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
              "text": "PreciousWishes is an ad-balanced digital greeting platform combining physical-style 3D folding card physics, curated typography, and soothing musical soundscapes without forced app installs or user logins."
            }
          },
          {
            "@type": "Question",
            "name": "Do recipients need an app or account to open cards?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Recipients simply tap the private share link to watch the 3D envelope open with falling particles and gentle ambient audio directly inside their native mobile or desktop browser."
            }
          },
          {
            "@type": "Question",
            "name": "Is personal recipient data stored on servers?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. PreciousWishes operates on a client-side architecture where card customizations are encoded directly in the URL parameters. Your private messages remain strictly between you and your recipient."
            }
          }
        ]
      }
    ]
  };

  useDocumentMetadata({
    title: "Digital Greeting Cards & Celebration Wishes",
    description: "Design meaningful digital greeting cards and celebration wishes with gentle ambient music, 3D envelope physics, and instant shareable links. Zero sign-up required.",
    keywords: "digital greeting cards, thanksgiving cards, cozy greeting cards, celebration wishes, e-cards with music, send birthday wishes, online greetings, wedding wishes, diwali wishes, animated greeting cards",
    structuredData: homeSchema
  });

  return (
    <div className="space-y-16 py-12 font-sans select-none overflow-x-hidden bg-paper-texture">
      
      {/* HERO SECTION WITH 3D STARRY NIGHT BACKGROUND */}
      <section className="relative w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 text-center my-4">
        
        <div className="relative rounded-3xl overflow-hidden border border-amber-500/20 shadow-2xl py-20 sm:py-28 lg:py-36 px-6 sm:px-12 flex flex-col justify-center items-center min-h-[580px] sm:min-h-[660px] lg:min-h-[740px] bg-stone-950">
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
          <div className="relative z-10 space-y-8 max-w-4xl mx-auto my-auto">
            {/* MINIMALIST LOGO DISPLAY */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative group p-2">
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-200 rounded-full blur-xl opacity-40 group-hover:opacity-70 transition duration-500"></div>
                <CatHeartLogo size={104} priority={true} className="relative transform hover:scale-105 transition duration-300" />
              </div>
            </div>

            <div className="space-y-4 max-w-2xl mx-auto pt-1">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif text-white leading-tight tracking-tight font-normal drop-shadow-md">
                Handcrafted Digital Greeting Cards
              </h1>
              
              <p className="text-sm sm:text-base text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
                Compose heartfelt greetings with 3D folding envelopes and soothing melodies, sent instantly with zero sign-up.
              </p>
            </div>
            
            {/* Primary Action Buttons */}
            <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-2xl mx-auto flex-wrap">
              <Link
                to="/quick"
                className="group relative w-full sm:w-auto inline-flex items-center justify-center rounded-full p-[1.5px] transition-all duration-300 active:scale-97 cursor-pointer shadow-xl hover:shadow-amber-500/20 overflow-hidden bg-gradient-to-r from-amber-400 via-amber-200 to-amber-500 hover:scale-105"
              >
                <div className="w-full h-full px-8 py-3.5 rounded-full bg-stone-950 transition-colors duration-300 group-hover:bg-stone-900 flex items-center justify-center">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-amber-100 group-hover:text-white">
                    Quick Wish
                  </span>
                </div>
                <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />
              </Link>
              <Link
                to="/templates"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer shadow-lg hover:shadow-amber-400/20"
              >
                <span>Quick Build</span>
              </Link>
              <Link
                to="/create?mode=customize"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-8 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer border border-white/20 shadow-md"
              >
                <span>Customize Studio</span>
              </Link>
            </div>
          </div>
        </div>

      </section>

      {/* QUICK BUILD & SEARCH TEMPLATES SECTION */}
      <section id="quick-build" className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 space-y-6 pt-2">
        
        <div className="border border-stone-200/80 bg-white/90 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-100 pb-5">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif text-stone-900">
                Select a Card Template
              </h2>
              <p className="text-xs text-stone-500 font-light mt-1">
                Search by keyword (e.g. dog theme birthday, best friend, grandma) or filter by occasion.
              </p>
            </div>

            <Link
              to="/create?mode=customize"
              className="text-xs font-bold text-stone-700 hover:text-stone-950 inline-flex items-center gap-1 transition shrink-0"
            >
              <span>Or start with a blank card</span>
              <ArrowRight size={13} />
            </Link>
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
                placeholder="Search templates (e.g. dog theme birthday, best friend, grandma, romantic)..."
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
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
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
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                    selectedOccasionFilter === occ.id
                      ? 'bg-stone-900 text-white font-bold shadow-xs'
                      : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
                  }`}
                >
                  <span>{occ.label}</span>
                </button>
              ))}
            </div>

          </div>

          {/* Templates Grid with Interactive 3D Card Physics & Scroll Fade - 4 Columns */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 pt-2">
            {displayedTemplates.map((template, index) => (
              <ScrollFade key={template.id} delayMs={(index % 4) * 60}>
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

      {/* MINIMALIST EDITORIAL BOTTOM SECTION (Thanksgiving-style Clean Footer Lead-In) */}
      <section className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-2 space-y-6">
        <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-10 space-y-4 shadow-xs">
          <div className="flex items-center gap-2 text-amber-800 text-xs font-mono font-bold uppercase tracking-widest">
            <BookOpen size={14} />
            <span>PreciousWishes Digital Stationery</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif text-stone-950">
            Personal, Private &amp; Free Greeting Cards
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 font-light leading-relaxed max-w-3xl">
            PreciousWishes pairs portrait 35mm photography, wax-sealed 3D envelopes, and gentle acoustic soundscapes into short shareable links you can send on WhatsApp or email in seconds—with zero accounts or message storage.
          </p>
          <div className="flex flex-wrap gap-4 pt-1 text-xs font-bold">
            <Link to="/templates" className="text-amber-800 hover:text-amber-950 underline">
              Browse Card Templates &rarr;
            </Link>
            <Link to="/blog" className="text-stone-700 hover:text-stone-950 underline">
              Writing Guides &rarr;
            </Link>
            <Link to="/faq" className="text-stone-700 hover:text-stone-950 underline">
              FAQ &rarr;
            </Link>
            <Link to="/about" className="text-stone-700 hover:text-stone-950 underline">
              About Us &rarr;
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
