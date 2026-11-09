import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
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
  CheckCircle2,
  Check,
  Flame,
  Star
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { CatHeartLogo } from '../components/CatHeartLogo';
import { OCCASIONS_LIST, QUICK_BUILD_TEMPLATES, QuickTemplate } from '../constants';
import CardWorkspace from '../components/CardWorkspace';
import StarryBackground3D from '../components/three/StarryBackground3D';
import ScrollFade from '../components/common/ScrollFade';
import Interactive3DTiltCard from '../components/common/Interactive3DTiltCard';
import { JackOLanternSvg } from '../components/HalloweenAssets';
import { GoldenBellClusterSvg } from '../components/ChristmasAssets';
import { FlickeringDiyaSvg, SacredRangoliMandalaSvg } from '../components/DeepawaliAssets';
import { useSiteConfig, getResolvedFestivalYear } from '../context/SiteConfigContext';
import AdSenseBanner from '../components/AdSenseBanner';
import { CardTemplatePreview } from '../components/CardTemplatePreview';

export default function Home() {
  const { siteConfig } = useSiteConfig();
  const isWishCardEnabled = siteConfig.features?.interactiveWishCardEnabled === true;
  const isHalloweenEnabled = siteConfig.features?.halloweenWishCardEnabled === true;
  const isDeepawaliEnabled = siteConfig.features?.deepawaliWishCardEnabled === true;
  const festivalYear = getResolvedFestivalYear(siteConfig.features?.festivalYear);
  const navigate = useNavigate();
  const location = useLocation();

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedOccasionFilter, setSelectedOccasionFilter] = useState<string>('all');
  const [previewTemplate, setPreviewTemplate] = useState<QuickTemplate | null>(null);
  const [visibleCount, setVisibleCount] = useState<number>(6);

  // Contact Form State
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: 'General Inquiry', message: '' });
  const [contactSubmitted, setContactSubmitted] = useState(false);

  // FAQ Accordion State
  const [faqSearch, setFaqSearch] = useState('');
  const [faqActiveIdx, setFaqActiveIdx] = useState<number | null>(null);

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
    if (tpl.occasion === 'halloween' && !isHalloweenEnabled) return false;
    if ((tpl.occasion === 'deepawali' || tpl.occasion === 'diwali') && !isDeepawaliEnabled) return false;

    const matchesOccasion = selectedOccasionFilter === 'all' || tpl.occasion === selectedOccasionFilter;
    
    if (!searchQuery.trim()) {
      return matchesOccasion;
    }

    const rawQuery = searchQuery.toLowerCase().trim();
    const stopwords = ['a', 'an', 'the', 'for', 'to', 'my', 'our', 'is', 'and'];
    const tokens = rawQuery.split(/\s+/).filter(w => !stopwords.includes(w));
    const effectiveTokens = tokens.length > 0 ? tokens : [rawQuery];

    const searchableText = `${tpl.title} ${tpl.tag} ${tpl.description} ${tpl.occasion} ${(tpl.keywords || []).join(' ')}`.toLowerCase();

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
    title: "Digital Greeting Cards & Celebration Wishes | PreciousWishes",
    description: "Design meaningful digital greeting cards and celebration wishes with gentle ambient music, 3D envelope physics, and instant shareable links. Zero sign-up required.",
    keywords: "digital greeting cards, celebration wishes, e-cards with music, send birthday wishes, online greetings, wedding wishes, holiday cards, diwali wishes, christmas cards, animated greeting cards",
    structuredData: homeSchema
  });

  return (
    <div className="space-y-16 py-12 font-sans select-none overflow-x-hidden bg-paper-texture">
      
      {/* HERO SECTION WITH 3D STARRY NIGHT BACKGROUND */}
      <section className="relative w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 text-center animate-fadeIn my-4">
        
        <div className="relative rounded-3xl overflow-hidden border border-amber-500/20 shadow-2xl p-8 sm:p-12 space-y-8 bg-stone-950">
          {/* Three.js 3D Cosmic Background Layer */}
          <StarryBackground3D className="rounded-3xl" intensity="full" />

          {/* Foreground Interactive Content Layer */}
          <div className="relative z-10 space-y-6 max-w-4xl mx-auto">
            {/* MINIMALIST LOGO DISPLAY */}
            <div className="flex flex-col items-center justify-center">
              <div className="relative group p-2">
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-200 rounded-full blur-xl opacity-40 group-hover:opacity-70 transition duration-500"></div>
                <CatHeartLogo size={96} className="relative transform hover:scale-105 transition duration-300" />
              </div>
            </div>

            <div className="space-y-3 max-w-2xl mx-auto pt-1">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-white leading-snug tracking-tight font-normal drop-shadow-md">
                Handcrafted Digital Greeting Cards
              </h1>
              
              <p className="text-xs sm:text-sm text-stone-300 font-light max-w-lg mx-auto leading-relaxed">
                Compose heartfelt greetings with 3D folding envelopes and soothing melodies, sent instantly with zero sign-up.
              </p>
            </div>
            
            {/* Primary Action Buttons */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 max-w-2xl mx-auto flex-wrap">
              <Link
                to="/quick"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 via-rose-500 to-pink-500 hover:from-amber-400 hover:to-pink-400 text-white px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer shadow-lg hover:shadow-pink-500/30 border border-pink-400/50 hover:scale-105"
              >
                <Send size={13} className="text-amber-200" />
                <span>Quick Wish (5s)</span>
              </Link>
              {isDeepawaliEnabled && (
                <Link
                  to="/deepawali-card"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer shadow-lg hover:shadow-amber-400/40 border border-amber-300 hover:scale-105"
                >
                  <span className="tracking-wide">Send Deepawali Wishes</span>
                </Link>
              )}
              {isHalloweenEnabled && (
                <Link
                  to="/halloween-card"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-orange-600 via-amber-500 to-purple-600 hover:from-orange-500 hover:to-purple-500 text-white px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer shadow-lg hover:shadow-orange-500/40 border border-orange-400/50 hover:scale-105"
                >
                  <span className="tracking-wide">Send Halloween Cards</span>
                </Link>
              )}
              {isWishCardEnabled && (
                <Link
                  to="/wish"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:from-red-500 hover:to-amber-400 text-white px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer shadow-lg hover:shadow-red-500/30 border border-red-400/50"
                >
                  <span>Send Holiday Wish</span>
                </Link>
              )}
              <Link
                to="/templates"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer shadow-lg hover:shadow-amber-400/20"
              >
                <span>Quick Build</span>
              </Link>
              <Link
                to="/create?mode=customize"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-white/10 hover:bg-white/20 text-white backdrop-blur-md px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider transition active:scale-97 cursor-pointer border border-white/20 shadow-md"
              >
                <span>Customize Studio</span>
              </Link>
            </div>
          </div>
        </div>

      </section>

      {/* DEDICATED SECTION: INTERACTIVE DEEPAWALI CARDS & FESTIVE BLESSINGS */}
      {isDeepawaliEnabled && (
        <section id="interactive-deepawali" className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#2c1003] via-[#1a0802] to-[#0d0301] border border-amber-500/40 shadow-2xl p-6 sm:p-10 text-white">
            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-4 max-w-xl text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
                  <Flame size={13} className="text-amber-400" />
                  <span>Auspicious Festival of Lights {festivalYear}</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
                  Interactive Deepawali Cards & Festive Blessings
                </h2>

                <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                  Send family, friends, and colleagues personalized Deepawali greeting cards with glowing clay diyas, sacred rangoli designs, sparkler fireworks, and soothing Indian classical chimes. Zero app install and permanent private links.
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-1 text-xs text-amber-200 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Check size={14} className="text-amber-400 shrink-0" />
                    <span>Instant WhatsApp & Social Share Link</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check size={14} className="text-amber-400 shrink-0" />
                    <span>Sacred Rangoli & Flickering Clay Diyas</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check size={14} className="text-amber-400 shrink-0" />
                    <span>Zero Sign-up • Permanent Private Link</span>
                  </span>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    to="/deepawali-card"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-orange-500 hover:from-amber-400 hover:to-orange-400 text-stone-950 text-xs font-extrabold uppercase tracking-wider transition shadow-lg hover:shadow-amber-400/30 active:scale-97 cursor-pointer"
                  >
                    <span>Send a Deepawali Card</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/deepawali-card?from=A+Distant+Friend"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition border border-white/20 cursor-pointer"
                  >
                    <span>Preview Card Experience</span>
                  </Link>
                </div>
              </div>

              {/* Interactive Preview Teaser Card Graphic */}
              <div className="w-full max-w-xs shrink-0 transform hover:scale-102 transition duration-300">
                <Link to="/deepawali-card" className="block relative group cursor-pointer">
                  <div className="absolute -inset-2 bg-gradient-to-r from-amber-500 via-yellow-400 to-orange-500 rounded-3xl opacity-50 blur-lg group-hover:opacity-80 transition duration-300" />
                  <div className="relative bg-[#220c02] border border-amber-400/50 rounded-3xl p-6 shadow-2xl text-center space-y-3">
                    <div className="flex justify-center items-center py-1">
                      <SacredRangoliMandalaSvg size={84} />
                    </div>
                    <div className="flex justify-center items-center -mt-6">
                      <FlickeringDiyaSvg size={58} />
                    </div>
                    <div className="text-xs uppercase tracking-widest text-amber-300 font-bold">
                      Shubh Deepawali {festivalYear}
                    </div>
                    <p className="text-[11px] text-stone-300 font-light">
                      "May the divine glow of diyas illuminate your home with wealth and peace!"
                    </p>
                    <div className="pt-2">
                      <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-amber-500 via-yellow-400 to-orange-500 text-stone-950 text-[10px] font-bold uppercase tracking-wider shadow-md">
                        Open & Send Yours
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DEDICATED SECTION: INTERACTIVE HALLOWEEN GREETING CARDS & WISHES */}
      {isHalloweenEnabled && (
        <section id="interactive-halloween" className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#2a0e2e] via-[#1c082b] to-[#0d0417] border border-orange-500/40 shadow-2xl p-6 sm:p-10 text-white">
            <div className="absolute top-0 right-0 w-80 h-80 bg-orange-600/15 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-purple-600/15 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-4 max-w-xl text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono uppercase tracking-widest text-orange-300 font-bold">
                  <span>Halloween Greetings &amp; Spooky Wishes</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
                  Interactive Halloween Cards &amp; Spooky Wishes
                </h2>

                <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                  Send friends, family, and loved ones animated Halloween cards and harvest greetings. Enter a name, pick from 6 atmospheric themes, and share an instant link with procedural gothic audio and 3D unboxing envelopes.
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-1 text-xs text-orange-200 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Check size={14} className="text-orange-400 shrink-0" />
                    <span>Instant WhatsApp &amp; Social Share Link</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check size={14} className="text-orange-400 shrink-0" />
                    <span>Gothic Synthesizer Soundscapes</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check size={14} className="text-orange-400 shrink-0" />
                    <span>Zero App Install • Permanent Private Link</span>
                  </span>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    to="/halloween-card"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-orange-500 via-amber-400 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-stone-950 text-xs font-extrabold uppercase tracking-wider transition shadow-lg hover:shadow-orange-500/30 active:scale-97 cursor-pointer"
                  >
                    <span>Send a Halloween Card</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/halloween-card?from=A+Spooky+Friend"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition border border-white/20 cursor-pointer"
                  >
                    <span>Preview Card Experience</span>
                  </Link>
                </div>
              </div>

              {/* Interactive Preview Teaser Card Graphic with Real Vector Assets */}
              <div className="w-full max-w-xs shrink-0 transform hover:scale-102 transition duration-300">
                <Link to="/halloween-card" className="block relative group cursor-pointer">
                  <div className="absolute -inset-2 bg-gradient-to-r from-orange-500 via-amber-400 to-purple-600 rounded-3xl opacity-50 blur-lg group-hover:opacity-80 transition duration-300" />
                  <div className="relative bg-[#250930] border border-orange-400/50 rounded-3xl p-6 shadow-2xl text-center space-y-3">
                    <div className="flex justify-center items-center py-2">
                      <JackOLanternSvg size={64} className="transform group-hover:scale-110 transition duration-300" />
                    </div>
                    <div className="text-xs uppercase tracking-widest text-orange-300 font-bold">
                      Halloween Greeting Card
                    </div>
                    <p className="text-[11px] text-stone-300 font-light">
                      "Wishing you sweet treats, spooky fun, and ancient autumn wonders!"
                    </p>
                    <div className="pt-2">
                      <span className="inline-block px-4 py-1.5 rounded-full bg-gradient-to-r from-orange-500 to-amber-400 text-stone-950 text-[10px] font-bold uppercase tracking-wider shadow-md">
                        Open &amp; Send Yours
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DEDICATED SECTION: CHRISTMAS & HOLIDAY WISH SENDER */}
      {isWishCardEnabled && (
        <section id="holiday-wish" className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-[#2a0e17] via-[#1a1424] to-[#0c1824] border border-amber-500/30 shadow-2xl p-6 sm:p-10 text-white">
            <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none" />

            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="space-y-4 max-w-xl text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-2 text-xs font-mono uppercase tracking-widest text-amber-300 font-bold">
                  <Gift size={13} className="text-amber-300" />
                  <span>Special Feature · Holiday Wish Card</span>
                </div>

                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-white tracking-tight leading-tight">
                  Send a Christmas Wish Card in 5 Seconds
                </h2>

                <p className="text-xs sm:text-sm text-stone-300 font-light leading-relaxed">
                  No complex customization needed! Just type your name, and send an elegant animated wish card that says <strong>"[Your Name] wished you Merry Christmas"</strong> with snowfall, gentle Jingle Bells melody, and an unwrapping envelope.
                </p>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 pt-1 text-xs text-amber-200/90 font-medium">
                  <span className="flex items-center gap-1.5">
                    <Check size={14} className="text-emerald-400 shrink-0" />
                    <span>Instant share link & WhatsApp</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check size={14} className="text-emerald-400 shrink-0" />
                    <span>Recipients can click "Make Your Own"</span>
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Check size={14} className="text-emerald-400 shrink-0" />
                    <span>Free & No Sign-up</span>
                  </span>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row items-center gap-3">
                  <Link
                    to="/wish"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-amber-400 via-amber-300 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-stone-950 text-xs font-extrabold uppercase tracking-wider transition shadow-lg hover:shadow-amber-400/20 active:scale-97 cursor-pointer"
                  >
                    <span>Open Holiday Wish Card</span>
                    <ArrowRight size={14} />
                  </Link>
                  <Link
                    to="/wish?from=Santa"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-medium transition border border-white/20 cursor-pointer"
                  >
                    <span>Preview Card Envelope</span>
                  </Link>
                </div>
              </div>

              {/* Preview Teaser Card Graphic */}
              <div className="w-full max-w-xs shrink-0 transform hover:scale-102 transition duration-300">
                <Link to="/wish" className="block relative group cursor-pointer">
                  <div className="absolute -inset-2 bg-gradient-to-r from-red-500 via-amber-400 to-emerald-500 rounded-3xl opacity-50 blur-lg group-hover:opacity-80 transition duration-300" />
                  <div className="relative bg-[#3b0a12] border border-amber-400/40 rounded-3xl p-5 shadow-2xl text-center space-y-3">
                    <div className="flex justify-center items-center py-2">
                      <GoldenBellClusterSvg size={48} className="transform group-hover:scale-110 transition duration-300" />
                    </div>
                    <div className="text-xs uppercase tracking-widest text-amber-300 font-bold">
                      Holiday Wish Card
                    </div>
                    <div className="text-sm font-serif font-bold text-white">
                      "Sarah wished you Merry Christmas!"
                    </div>
                    <div className="text-[11px] text-stone-300 font-light">
                      Tap to open sealed envelope with falling snow & music
                    </div>
                    <div className="pt-2">
                      <span className="inline-block px-4 py-1.5 rounded-full bg-amber-400 text-stone-950 font-bold text-[11px] uppercase tracking-wider shadow">
                        Make Your Wish &rarr;
                      </span>
                    </div>
                  </div>
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* DEDICATED SECTION: 5-SECOND ONE-CLICK QUICK WISH SENDER */}
      <section id="quick-wishes" className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14">
        <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-amber-500/10 via-rose-500/10 to-pink-500/10 border border-amber-300/60 shadow-lg p-6 sm:p-10 bg-white/95">
          <div className="max-w-4xl mx-auto text-center space-y-6">
            
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-xl bg-amber-100 text-amber-900 border border-amber-300/80 text-xs font-bold uppercase tracking-wider">
              <Gift size={13} className="text-amber-700" />
              <span>Instant Celebration • 100% Free Forever</span>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl sm:text-4xl font-serif font-black text-stone-950 tracking-tight">
                Wish Friends &amp; Cheer People Up in 5 Seconds
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 max-w-xl mx-auto font-light leading-relaxed">
                The fastest way to send daily love online. Just enter your name, pick an energetic celebration or heartwarming vibe, and send an interactive 3D gift box with popping confetti and celebratory party horns!
              </p>
            </div>

            {/* 4 Featured Quick Wish Vibes */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 text-left pt-2">
              
              <Link
                to="/quick"
                className="p-4 rounded-2xl bg-white border border-stone-200 hover:border-rose-400 hover:shadow-md transition group cursor-pointer space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center font-bold">
                    <Flame size={20} className="group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-sm font-serif font-bold text-stone-950">
                    Energetic Birthday
                  </h3>
                  <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                    Confetti explosion, brass party horns fanfare, and sweet celebration cheer.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-rose-600 inline-flex items-center gap-1 pt-2">
                  Send in 5s &rarr;
                </span>
              </Link>

              <Link
                to="/quick"
                className="p-4 rounded-2xl bg-white border border-stone-200 hover:border-amber-400 hover:shadow-md transition group cursor-pointer space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
                    <Heart size={20} className="group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-sm font-serif font-bold text-stone-950">
                    Cheer Up a Friend
                  </h3>
                  <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                    Warm comforting sunshine, peaceful chimes, and virtual hugs across the miles.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-amber-600 inline-flex items-center gap-1 pt-2">
                  Send in 5s &rarr;
                </span>
              </Link>

              <Link
                to="/quick"
                className="p-4 rounded-2xl bg-white border border-stone-200 hover:border-emerald-400 hover:shadow-md transition group cursor-pointer space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
                    <Flame size={20} className="group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-sm font-serif font-bold text-stone-950">
                    Good Luck &amp; Crush It
                  </h3>
                  <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                    Blasting victory horns, golden confetti cannons, and total confidence.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-emerald-600 inline-flex items-center gap-1 pt-2">
                  Send in 5s &rarr;
                </span>
              </Link>

              <Link
                to="/quick"
                className="p-4 rounded-2xl bg-white border border-stone-200 hover:border-purple-400 hover:shadow-md transition group cursor-pointer space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-2">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center font-bold">
                    <Star size={20} className="group-hover:scale-110 transition-transform" />
                  </div>
                  <h3 className="text-sm font-serif font-bold text-stone-950">
                    Daily Sunshine Hug
                  </h3>
                  <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                    Cozy morning coffee vibes, friendship blessings, and daily appreciation.
                  </p>
                </div>
                <span className="text-[11px] font-bold text-purple-600 inline-flex items-center gap-1 pt-2">
                  Send in 5s &rarr;
                </span>
              </Link>

            </div>

            {/* Bottom Actions & Viral Loop Callout */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/quick"
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-stone-950 hover:bg-stone-850 text-white text-xs font-bold tracking-wider uppercase transition shadow-md cursor-pointer hover:scale-105 active:scale-95"
              >
                <Gift size={16} className="text-amber-400" />
                <span>Open 5-Second Wish Creator</span>
                <ArrowRight size={14} />
              </Link>

              <Link
                to="/wish-friends"
                className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-white hover:bg-stone-50 text-stone-800 text-xs font-bold border border-stone-200 transition"
              >
                <span>Browse Friendship Wishes &rarr;</span>
              </Link>
            </div>

            <div className="text-[11px] text-stone-500 font-light flex items-center justify-center gap-2 pt-1">
              <CheckCircle2 size={13} className="text-emerald-600" />
              <span>Recipients can immediately reply with their own return wish in 1 click!</span>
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
              {OCCASIONS_LIST.filter(o => {
                if (o.id === 'custom') return false;
                if (o.id === 'halloween' && !isHalloweenEnabled) return false;
                return true;
              }).map((occ) => (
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

          {/* Templates Grid with Interactive 3D Card Physics & Scroll Fade */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 pt-2">
            {displayedTemplates.map((template, index) => (
              <ScrollFade key={template.id} delayMs={(index % 3) * 80}>
                <Interactive3DTiltCard className="h-full">
                  <div className="flex flex-col justify-between group relative h-full bg-white rounded-2xl border border-stone-200/90 overflow-hidden hover:border-amber-400 hover:shadow-xl transition duration-300">
                    <div className="space-y-4">
                      {/* Full-bleed seamless card preview */}
                      <div className="w-full overflow-hidden bg-stone-100 border-b border-stone-100">
                        <CardTemplatePreview
                          title={template.title}
                          design={template.design}
                          priority={index < 4}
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

          {/* See More Templates Button */}
          {filteredTemplates.length > visibleCount && (
            <div className="flex justify-center pt-6">
              <button
                type="button"
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="px-6 py-3 rounded-full bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition flex items-center gap-2 cursor-pointer shadow-sm active:scale-98"
              >
                <span>See More Templates</span>
                <ChevronDown size={14} />
              </button>
            </div>
          )}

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
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, delay: 0 }}
            className="p-6 border border-stone-200 rounded-2xl bg-white space-y-3"
          >
            <div className="h-8 w-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-800 text-sm font-bold">
              1
            </div>
            <h3 className="text-sm font-bold text-stone-900 font-serif">Pick or Customize</h3>
            <p className="text-xs text-stone-500 font-light leading-relaxed">
              Choose a pre-written template or write your own message in our studio.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="p-6 border border-stone-200 rounded-2xl bg-white space-y-3"
          >
            <div className="h-8 w-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-800 text-sm font-bold">
              2
            </div>
            <h3 className="text-sm font-bold text-stone-900 font-serif">Add Music & Stamps</h3>
            <p className="text-xs text-stone-500 font-light leading-relaxed">
              Enhance your card with charming stamps and background music.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-30px" }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="p-6 border border-stone-200 rounded-2xl bg-white space-y-3"
          >
            <div className="h-8 w-8 rounded-lg bg-stone-100 flex items-center justify-center text-stone-800 text-sm font-bold">
              3
            </div>
            <h3 className="text-sm font-bold text-stone-900 font-serif">Instant Link Sharing</h3>
            <p className="text-xs text-stone-500 font-light leading-relaxed">
              Generate a lightweight share link. Your recipient opens an elegant card on any device.
            </p>
          </motion.div>
        </div>
      </section>

      {/* EDITORIAL CARD COLLECTION & HIGHLIGHTS */}
      <section className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-4">
        <div className="border border-stone-200/60 bg-stone-50/80 rounded-3xl p-8 space-y-6">
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-amber-800">
              Editorial Card Collection
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-stone-900">
              Digital Greetings &amp; Celebration Wishes
            </h2>
            <p className="text-xs text-stone-600 font-light leading-relaxed">
              PreciousWishes crafts heartfelt digital greeting cards with gentle acoustic melodies, 3D envelope unboxing, and instant private sharing links across all modern devices.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
            <div className="p-5 bg-white rounded-2xl border border-stone-200 space-y-2">
              <h3 className="text-sm font-bold text-stone-900 font-serif">Heartfelt Greeting Cards</h3>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Design custom cards and sentiments for birthdays, weddings, holidays, and milestones with curated typography and ambient audio.
              </p>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-stone-200 space-y-2">
              <h3 className="text-sm font-bold text-stone-900 font-serif">Private Link Delivery</h3>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Generate clean, lightweight links to share across WhatsApp, iMessage, SMS, and email. Recipients open immediately on any phone, tablet, or laptop.
              </p>
            </div>

            <div className="p-5 bg-white rounded-2xl border border-stone-200 space-y-2">
              <h3 className="text-sm font-bold text-stone-900 font-serif">Meaningful Keepsakes</h3>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                Every card includes interactive opening envelopes, falling particle animations, and peaceful soundscapes with zero accounts required.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ADSENSE UNIT: SUB-HERO EDITORIAL DIVIDER */}
      <AdSenseBanner slot="3327472051439291" format="auto" />

      {/* HISTORICAL & CREATIVE GUIDES SECTION (HIGH VALUE EDITORIAL FOR ADSENSE) */}
      <section className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 space-y-8">
        <div className="bg-white border border-stone-200 rounded-3xl p-8 sm:p-10 space-y-8 shadow-xs">
          <div className="space-y-3 border-b border-stone-100 pb-6">
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-stone-500">
              Editorial Guide &amp; Greeting Etiquette
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-stone-950">
              The Evolution of Greeting Cards: From Woodblock Prints to Digital Keepsakes
            </h2>
            <p className="text-xs text-stone-500 font-light leading-relaxed max-w-3xl">
              Greeting cards have connected loved ones across vast distances for centuries. Discover how card design evolved and how to craft heartfelt messages that leave lasting emotional impressions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-xs text-stone-600 leading-relaxed font-light">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-stone-900 font-serif">1. The Origin of Written Greetings</h3>
              <p>
                The custom of sending written greetings dates back to ancient Egypt and China, where papyrus scrolls and woodblock prints conveyed New Year goodwill. By the Victorian era in the 1840s, Sir Henry Cole commissioned the first commercial Christmas card in London, launching a beloved global tradition centered on physical paper texture, custom calligraphy, and wax seals.
              </p>
              <h3 className="text-sm font-bold text-stone-900 font-serif">2. The Modernization of Digital Cards</h3>
              <p>
                As the digital era matured, online cards emerged as instantaneous, eco-friendly alternatives to postal mail. However, early websites were often compromised by flashing popups, intrusive banners, and pixelated graphics. PreciousWishes restores craftsmanship to digital greetings with thoughtful typography, responsive 3D envelope physics, and relaxing acoustic soundscapes.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-stone-900 font-serif">3. The 4-Part Framework for Heartfelt Messages</h3>
              <ul className="space-y-2 list-disc list-inside text-stone-600">
                <li><strong className="text-stone-850 font-medium">Warm Salutation:</strong> Use a personal nickname or fond opening that immediately establishes emotional intimacy.</li>
                <li><strong className="text-stone-850 font-medium">Specific Memory:</strong> Reference a shared moment, inside joke, or character trait you admire rather than generic clichés.</li>
                <li><strong className="text-stone-850 font-medium">Future Blessing:</strong> Wish them health, success, peace, or joy for the upcoming year or milestone.</li>
                <li><strong className="text-stone-850 font-medium">Meaningful Sign-Off:</strong> Choose closing words that reflect your authentic bond—such as "With all my love," "Cheering you on always," or "Forever grateful."</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ADSENSE UNIT: EDITORIAL CONTENT DIVIDER */}
      <AdSenseBanner slot="3327472051439291" format="horizontal" />

      {/* ABOUT US & EDITORIAL TRANSPARENCY SECTION (ADSENSE COMPLIANT) */}
      <section id="about" className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-4 space-y-8 scroll-mt-24">
        <div className="bg-white border border-stone-200 rounded-3xl p-8 sm:p-10 space-y-10 shadow-xs">
          <div className="text-center space-y-3 max-w-2xl mx-auto">
            <div className="text-xs font-mono font-bold uppercase tracking-widest text-stone-500">
              About Us &amp; Quality Standards
            </div>
            <h2 className="text-3xl sm:text-4xl font-extralight tracking-tight text-stone-900">
              About <span className="font-serif italic text-stone-950 font-light">PreciousWishes</span>
            </h2>
            <p className="text-xs text-stone-500 font-light leading-relaxed">
              Reimagining digital greetings through beautiful physical-style physics, bespoke typography, and peaceful musical landscapes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-stone-100">
            <div className="space-y-3 bg-stone-50/60 p-6 border border-stone-150 rounded-2xl">
              <div className="h-10 w-10 rounded-xl bg-white border border-stone-200/60 flex items-center justify-center">
                <Shield size={16} className="text-stone-700" />
              </div>
              <h4 className="text-xs font-bold text-stone-950">Zero Personal Data Storage</h4>
              <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                We never store your private card messages, recipient names, or contact lists in any database. Sentiments remain strictly between you and your recipient via client-side link encoding.
              </p>
            </div>

            <div className="space-y-3 bg-stone-50/60 p-6 border border-stone-150 rounded-2xl">
              <div className="h-10 w-10 rounded-xl bg-white border border-stone-200/60 flex items-center justify-center">
                <Award size={16} className="text-amber-600" />
              </div>
              <h4 className="text-xs font-bold text-stone-950">Respectful Advertising</h4>
              <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                Flashing banners and autoplay video ruin emotional moments. PreciousWishes follows Better Ads Standards with non-intrusive placements that support free card creation.
              </p>
            </div>

            <div className="space-y-3 bg-stone-50/60 p-6 border border-stone-150 rounded-2xl">
              <div className="h-10 w-10 rounded-xl bg-white border border-stone-200/60 flex items-center justify-center">
                <Music size={16} className="text-amber-600" />
              </div>
              <h4 className="text-xs font-bold text-stone-950">Procedural Soundscapes</h4>
              <p className="text-[11px] text-stone-500 leading-relaxed font-light">
                Our audio synthesis engine dynamically outputs warm chimes and piano chords to settle the mind and ensure your card is read with deep, unhurried attention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT & FEEDBACK SECTION */}
      <section id="contact" className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-8 space-y-8 scroll-mt-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Direct Email Contact Card */}
          <div className="bg-white border border-stone-200 rounded-3xl p-8 sm:p-10 space-y-6 shadow-xs flex flex-col justify-between">
            <div className="space-y-4">
              <div className="text-xs font-mono font-bold uppercase tracking-widest text-stone-500">
                Contact &amp; Studio Inquiries
              </div>
              <h2 className="text-3xl font-extralight tracking-tight text-stone-900">
                Direct <span className="font-serif italic font-light text-stone-950">Contact</span>
              </h2>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                For support, business inquiries, or general questions, feel free to email our team directly.
              </p>

              <div className="pt-2">
                <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200/80 space-y-3">
                  <div className="flex items-center gap-2 text-stone-500 text-xs">
                    <Mail size={16} className="text-amber-600" />
                    <span className="font-mono text-[11px] uppercase tracking-wider font-bold">Official Support Email</span>
                  </div>
                  <a
                    href="mailto:preciouswishes.contactus@gmail.com"
                    className="text-base sm:text-lg font-mono font-bold text-stone-950 hover:text-amber-700 transition break-all block"
                  >
                    preciouswishes.contactus@gmail.com
                  </a>
                </div>
              </div>
            </div>

            <div className="pt-4 flex items-center gap-3">
              <a
                href="mailto:preciouswishes.contactus@gmail.com"
                className="flex-1 rounded-xl bg-stone-950 hover:bg-stone-900 text-white py-3 px-4 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <Mail size={14} />
                <span>Send Email</span>
              </a>
              <button
                onClick={() => {
                  navigator.clipboard.writeText('preciouswishes.contactus@gmail.com');
                  alert('Copied support email to clipboard!');
                }}
                className="rounded-xl border border-stone-200 bg-stone-100 hover:bg-stone-200 text-stone-800 py-3 px-4 text-xs font-bold transition cursor-pointer"
              >
                Copy Email
              </button>
            </div>
          </div>

          {/* Feedback Form Card */}
          <div id="feedback" className="bg-white border border-stone-200 rounded-3xl p-8 sm:p-10 space-y-6 shadow-xs flex flex-col justify-between scroll-mt-24">
            <div className="space-y-4">
              <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-amber-700">
                Share Your Feedback
              </p>
              <h2 className="text-3xl font-extralight tracking-tight text-stone-900">
                User <span className="font-serif italic font-light text-stone-950">Feedbacks</span>
              </h2>
              <p className="text-xs text-stone-500 font-light leading-relaxed">
                We value your thoughts and ideas! Help us improve PreciousWishes by submitting your feedback through our official Google Form.
              </p>

              {/* Embedded Google Form or Callout */}
              <div className="rounded-2xl border border-stone-200/80 bg-stone-50/50 p-4 space-y-3">
                <div className="flex items-center gap-2 text-stone-700 text-xs font-bold font-serif">
                  <Heart size={14} className="text-amber-500" />
                  <span>Official PreciousWishes Feedback Form</span>
                </div>
                <p className="text-[11px] text-stone-500 font-light leading-relaxed">
                  Tell us what features, sticker packs, or templates you want to see next.
                </p>
              </div>
            </div>

            <div className="pt-4">
              <a
                href="https://docs.google.com/forms/d/e/1FAIpQLSeieb9DFtOs7euJQZPvr8MdDcI8qtwF5xDoajl84es03BZxJw/viewform?usp=publish-editor"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 py-3.5 px-4 text-xs font-bold transition flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <Gift size={14} />
                <span>Open Feedback Form</span>
                <ArrowRight size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FREQUENTLY ASKED QUESTIONS SECTION */}
      <section id="faq" className="w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 pt-8 space-y-8 scroll-mt-24">
        <div className="bg-white border border-stone-200 rounded-3xl p-8 sm:p-10 space-y-8 shadow-xs">
          <div className="text-center space-y-3 max-w-xl mx-auto">
            <p className="text-[10px] font-mono font-bold uppercase tracking-widest text-stone-500">
              Help Center
            </p>
            <h2 className="text-3xl sm:text-4xl font-extralight tracking-tight text-stone-900">
              Frequently Asked <span className="font-serif italic font-light text-stone-950">Questions</span>
            </h2>
            <p className="text-xs text-stone-500 font-light leading-relaxed">
              Find answers to common questions about e-cards, 3D physics, music soundscapes, and sharing link parameters.
            </p>
          </div>

          <div className="relative max-w-md mx-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={14} />
            <input
              type="text"
              value={faqSearch}
              onChange={(e) => setFaqSearch(e.target.value)}
              placeholder="Search questions (e.g. free, music, links)..."
              className="w-full rounded-2xl border border-stone-200 bg-stone-50/30 pl-11 pr-4 py-2.5 text-xs outline-none focus:border-stone-900 focus:bg-white transition"
            />
          </div>

          <div className="space-y-3 max-w-3xl mx-auto">
            {[
              { cat: "General", q: "What is PreciousWishes?", a: "PreciousWishes is a modern digital greeting card platform and free e-wish generator. We combine physical-style 3D folding card physics with customizable ambient soundscapes, allowing anyone to design and deliver heartfelt cards instantly without ads or app downloads." },
              { cat: "General", q: "Is PreciousWishes completely free?", a: "Yes! Creating, customizing, 3D animating, and sharing digital greeting cards on PreciousWishes is 100% free with unlimited share link generation. There are no hidden subscription fees or forced account registrations." },
              { cat: "Customization", q: "Can I customize fonts, stickers, and background images?", a: "Yes. Our interactive editor allows you to choose from curated Google Fonts, customize font sizes, colors, text glow effects, add emoji stickers, and pick high-resolution background wallpapers or solid colors." },
              { cat: "Customization", q: "Can I upload custom music audio?", a: "Yes! You can choose from built-in ambient soundscapes or upload your own custom MP3 audio track (under 1.5MB) to give your card a personal soundtrack." },
              { cat: "Delivery", q: "How do I send my finished card to a recipient?", a: "Click 'Make 3D & Share' or 'Copy Share Link'. This encodes your unique design into an ultra-short link under 50 characters that you can send via WhatsApp, SMS, iMessage, Email, or social media." },
              { cat: "Delivery", q: "Does the recipient need to install an app?", a: "No! The recipient taps the shared URL link, and the 3D envelope opening animation and sound play instantly inside their native browser." },
              { cat: "Privacy", q: "How long do shared links remain active?", a: "Shared links are encoded with persistent state parameters, meaning your shareable links never expire! They load reliably today, next month, or years into the future." }
            ]
            .filter(f => !faqSearch || f.q.toLowerCase().includes(faqSearch.toLowerCase()) || f.a.toLowerCase().includes(faqSearch.toLowerCase()))
            .map((faq, idx) => {
              const isOpen = faqActiveIdx === idx;
              return (
                <div key={idx} className="border border-stone-200/80 rounded-2xl bg-white hover:border-stone-300 transition overflow-hidden">
                  <button
                    onClick={() => setFaqActiveIdx(isOpen ? null : idx)}
                    className="w-full px-5 py-3.5 flex items-center justify-between text-left font-sans gap-4 cursor-pointer"
                  >
                    <div className="space-y-0.5">
                      <span className="text-[9px] font-mono font-bold text-stone-400 uppercase tracking-widest">{faq.cat}</span>
                      <h4 className="text-xs font-bold text-stone-900">{faq.q}</h4>
                    </div>
                    <div className="text-stone-400 shrink-0">
                      {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </div>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 pt-1 border-t border-stone-100 bg-stone-50/30">
                      <p className="text-xs text-stone-600 font-light leading-relaxed">{faq.a}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* QUICK PREVIEW MODAL */}
      {previewTemplate && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-4 backdrop-blur-xs animate-fadeIn"
          onClick={() => setPreviewTemplate(null)}
        >
          <div 
            className="w-full max-w-lg rounded-3xl bg-white border border-stone-200 p-5 sm:p-6 shadow-2xl space-y-4 max-h-[94vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center border-b border-stone-100 pb-3">
              <div>
                <h3 className="text-base font-bold font-serif text-stone-900 leading-snug">{previewTemplate.title}</h3>
                <span className="text-[10px] font-mono text-amber-700 uppercase tracking-wider">{previewTemplate.tag || previewTemplate.occasion}</span>
              </div>
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-500 hover:text-stone-900 flex items-center justify-center transition cursor-pointer"
                aria-label="Close Preview"
              >
                <X size={16} />
              </button>
            </div>

            <div className="w-full h-[460px] sm:h-[500px] flex items-center justify-center overflow-hidden rounded-2xl bg-stone-50/80 border border-stone-100 p-2">
              <CardWorkspace design={previewTemplate.design} readOnly={true} hideToolbar={true} />
            </div>

            <div className="flex items-center justify-between gap-3 pt-2 border-t border-stone-100">
              <button
                type="button"
                onClick={() => setPreviewTemplate(null)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-100 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const tId = previewTemplate.id;
                  setPreviewTemplate(null);
                  navigate(`/create?template=${tId}`);
                }}
                className="px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold cursor-pointer shadow-sm active:scale-98 transition flex items-center gap-1.5"
              >
                <span>Customize This Card</span>
                <ArrowRight size={13} />
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
