import React, { useEffect, useRef, useState } from 'react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { WEDDING_THEMES, WeddingCoverMode, WeddingDesignTheme } from '../lib/weddingTypes';
import {
  buildCoupleMonogram,
  getPatternCssStyle,
  getStationerySpec,
  PreciousWeddingsWordmark,
  StationeryCornerFlourishes,
  StationeryCrestOrnament,
  StationeryMonogramSeal,
  WeddingOpeningCurtain,
} from '../components/weddings/WeddingStationery';

const THEME_ORDER: WeddingDesignTheme[] = ['kandyan', 'traditional', 'western', 'military'];
const SLIDE_THEMES: WeddingDesignTheme[] = [...THEME_ORDER, THEME_ORDER[0]];

interface EditionSchedulePreview {
  time: string;
  event: string;
}

interface EditionDisplay {
  shortLabel: string;
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  sampleCouple: string;
  sampleSlug: string;
  sampleDate: string;
  sampleVenue: string;
  sampleNote: string;
  sampleSchedule: EditionSchedulePreview[];
  sampleTable: string;
}

const EDITION_DISPLAY: Record<string, EditionDisplay> = {
  kandyan: {
    shortLabel: 'Kandyan',
    imageSrc: '/assets/weddings/kandyan-couple-cartoon.webp',
    imageAlt:
      'Illustrated Kandyan wedding couple in Nilame and Osariya attire framed under a Poruwa arch',
    eyebrow: 'Up-Country Royal Court Tradition',
    sampleCouple: 'Kasun & Dilhani',
    sampleSlug: 'kasun-dilhani',
    sampleDate: 'Subha Nekath • 9:18 AM Poruwa Ascent',
    sampleVenue: 'The Grand Ballroom, Kandy',
    sampleNote:
      'Together with our families, we joyfully invite you to witness our Poruwa rituals and evening banquet.',
    sampleSchedule: [
      { time: '09:18 AM', event: 'Subha Nekath & Poruwa' },
      { time: '12:30 PM', event: 'Magul Mesa Reception' },
    ],
    sampleTable: 'Table 04 · Nilame Pavilion',
  },
  traditional: {
    shortLabel: 'Traditional',
    imageSrc: '/assets/weddings/traditional-couple-cartoon.webp',
    imageAlt:
      'Illustrated Traditional Sri Lankan wedding couple standing beside a lit brass Karthu Pahana oil lamp',
    eyebrow: 'Heritage Ceremony & Homecoming',
    sampleCouple: 'Nuwan & Tharushi',
    sampleSlug: 'nuwan-tharushi',
    sampleDate: 'Morning Poruwa • Gedara Yaama Homecoming',
    sampleVenue: 'Cinnamon Courtyard, Colombo',
    sampleNote:
      'With blessings of both families, join us for the sacred oil lamp lighting and Gedara Yaama celebrations.',
    sampleSchedule: [
      { time: '08:45 AM', event: 'Oil Lamp & Poruwa' },
      { time: '04:30 PM', event: 'Gedara Yaama Homecoming' },
    ],
    sampleTable: 'Table 07 · Heritage Hall',
  },
  western: {
    shortLabel: 'Western',
    imageSrc: '/assets/weddings/western-couple-cartoon.webp',
    imageAlt:
      'Illustrated Western elegance wedding couple beneath a white rose and eucalyptus arch',
    eyebrow: 'Cathedral Aisle, Lawn & Reception',
    sampleCouple: 'Shehan & Natalie',
    sampleSlug: 'shehan-natalie',
    sampleDate: '5:00 PM Garden Vows • Dinner Under Stars',
    sampleVenue: 'Galle Face Terrace, Colombo',
    sampleNote:
      'Request the honour of your presence for our coastal garden vows and candlelit dinner by the sea.',
    sampleSchedule: [
      { time: '05:00 PM', event: 'Coastal Lawn Vows' },
      { time: '07:15 PM', event: 'Candlelit Reception' },
    ],
    sampleTable: 'Table 12 · Terrace Lawn',
  },
  military: {
    shortLabel: 'Military',
    imageSrc: '/assets/weddings/military-couple-cartoon.webp',
    imageAlt:
      'Illustrated Sri Lankan Military wedding couple passing beneath an officer Guard of Honour Sabre Arch',
    eyebrow: 'Commissioned Officer Sabre Arch',
    sampleCouple: 'Capt. Ashan & Pavithra',
    sampleSlug: 'ashan-pavithra',
    sampleDate: 'Guard of Honour & Sabre Arch • 6:30 PM',
    sampleVenue: 'Galle Face Hotel Regency Hall',
    sampleNote:
      'With the pride of the Regiment, share our Guard of Honour Sabre Arch and formal Regency Banquet.',
    sampleSchedule: [
      { time: '06:30 PM', event: 'Guard of Honour Sabre Arch' },
      { time: '07:45 PM', event: 'Regency Mess Banquet' },
    ],
    sampleTable: 'Table 02 · Officers Gallery',
  },
};

const SRI_LANKA_FAQS = [
  {
    q: 'How does the 5,000 pricing work?',
    a: 'Every bespoke wedding website is LKR 5,000 as a one-time fee covering up to 100 invited guest entries, ceremony schedules, Google Map directions, calendar saving, and private RSVP collection. Larger guest lists scale at 5,000 per additional 100 entries.',
  },
  {
    q: 'Can we replace the default pattern opening with our own photograph?',
    a: 'Yes. By default, every couple URL opens smoothly with your edition’s ornamental cultural pattern so it renders instantaneously on any connection. If preferred, we can switch it to your couple portrait automatically optimized to WebP and edge-cached.',
  },
  {
    q: 'Can one invitation cover both Poruwa timings and Homecoming?',
    a: 'Yes. Each itinerary accommodates exact Nekath times, morning Poruwa rituals, Magul Bera arrivals, Sabre Arch entrances, cocktail hours, and Homecoming (Gedara Yaama) details cleanly in one private link.',
  },
  {
    q: 'How is our guest list kept strictly private?',
    a: 'Every couple receives an unlisted private address excluded from search engines and free from advertising. Invited guests enter their own name to view only their reserved seats, assigned table number, and RSVP form.',
  },
];

const AT_A_GLANCE_SPECS = [
  { label: 'Commission Fee', value: 'LKR 5,000 flat' },
  { label: 'Guest Capacity', value: 'Up to 100 entries included' },
  { label: 'Opening Experience', value: 'Cultural pattern or photo cover' },
  { label: 'Guest Privacy', value: 'Unlisted link, ad-free & private RSVP' },
];

const SUITE_INCLUSIONS = [
  'Up to 100 invited parties imported from your Excel seating chart',
  'Dedicated unlisted couple URL (preciouswishes.com/yourname)',
  'Choice of Kandyan, Traditional, Western, or Military stationery edition',
  'Parting ornamental pattern opening — or optimized custom cover photograph',
  'Ceremony & Nekath schedule, embedded Google Map, and calendar export',
  'Private name-only Table Finder, RSVP counter & dietary spreadsheet export',
];

const WEDDINGS_STRUCTURED_DATA: Array<Record<string, any>> = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://preciouswishes.com/weddings#website',
    name: 'PreciousWeddings',
    alternateName: ['PreciousWeddings Sri Lanka', 'PreciousWishes Weddings'],
    url: 'https://preciouswishes.com/weddings',
    inLanguage: 'en-LK',
    description:
      'Standalone Sri Lankan digital wedding invitation house offering Kandyan, Traditional, Western, and Military ceremony stationery with private table lookup and RSVP.',
    image: 'https://preciouswishes.com/assets/weddings/kandyan-couple-cartoon.webp',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': 'https://preciouswishes.com/weddings#webpage',
    url: 'https://preciouswishes.com/weddings',
    name: 'Digital Wedding Invitations Sri Lanka | PreciousWeddings',
    isPartOf: { '@id': 'https://preciouswishes.com/weddings#website' },
    inLanguage: 'en-LK',
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: 'https://preciouswishes.com/assets/weddings/kandyan-couple-cartoon.webp',
      width: 1200,
      height: 896,
    },
    speakable: {
      '@type': 'SpeakableSpecification',
      cssSelector: ['h1', "meta[name='description']"],
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': 'https://preciouswishes.com/weddings#service',
    name: 'PreciousWeddings — Custom Digital Wedding Invitations',
    url: 'https://preciouswishes.com/weddings',
    serviceType: 'Digital Wedding Stationery & Guest Table RSVP Portal',
    provider: {
      '@type': 'ProfessionalService',
      name: 'PreciousWeddings',
      url: 'https://preciouswishes.com/weddings',
      logo: 'https://preciouswishes.com/favicon.png',
      email: 'hello@preciouswishes.com',
      areaServed: { '@type': 'Country', name: 'Sri Lanka' },
    },
    areaServed: { '@type': 'Country', name: 'Sri Lanka' },
    image: 'https://preciouswishes.com/assets/weddings/kandyan-couple-cartoon.webp',
    description:
      'Custom Sri Lankan digital wedding websites across Kandyan Heritage, Traditional Classic, Western Elegance, and Military Honour themes.',
    offers: {
      '@type': 'Offer',
      price: '5000',
      priceCurrency: 'LKR',
      availability: 'https://schema.org/InStock',
      url: 'https://preciouswishes.com/weddings',
      description: 'One-time commission covering up to 100 invited guest entries per wedding website',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    '@id': 'https://preciouswishes.com/weddings#editions',
    name: 'Sri Lankan Wedding Stationery Editions',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Kandyan Heritage',
        image: 'https://preciouswishes.com/assets/weddings/kandyan-couple-cartoon.webp',
        description:
          'Deep crimson velvet, antique gold hairlines, Liya Wela lotus crest, and Poruwa Nekath timing.',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Traditional Classic',
        image: 'https://preciouswishes.com/assets/weddings/traditional-couple-cartoon.webp',
        description:
          'Sandalwood ivory parchment, Karthu Pahana brass oil lamp motif, and Gedara Yaama Homecoming itinerary.',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Western Elegance',
        image: 'https://preciouswishes.com/assets/weddings/western-couple-cartoon.webp',
        description:
          'Cotton vellum stationery, white rose and olive crest, and cathedral or garden cocktail itinerary.',
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Military Honour',
        image: 'https://preciouswishes.com/assets/weddings/military-couple-cartoon.webp',
        description:
          'Midnight regimental navy, bullion gold trim, crossed sabres emblem, and Guard of Honour Sabre Arch timing.',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SRI_LANKA_FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  },
];

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) {
  e.preventDefault();
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function WeddingsPortal() {
  const [selectedTheme, setSelectedTheme] = useState<WeddingDesignTheme>('kandyan');
  const [previewCoverMode, setPreviewCoverMode] = useState<WeddingCoverMode>('pattern');
  const [previewOpened, setPreviewOpened] = useState<boolean>(false);
  const [previewKey, setPreviewKey] = useState<number>(0);

  const [slideIndex, setSlideIndex] = useState(0);
  const [slideTransition, setSlideTransition] = useState(true);
  const slideIndexRef = useRef(0);
  slideIndexRef.current = slideIndex;

  useEffect(() => {
    (window as any).__PW_DISABLE_ADSENSE__ = true;
    try {
      sessionStorage.setItem('pw_wedding_origin', '1');
    } catch {
      // ignore
    }

    // Defer secondary illustration preloading until main hero finishes initial paint
    const preloadSecondary = () => {
      for (const key of ['traditional', 'western', 'military']) {
        const img = new Image();
        img.decoding = 'async';
        img.src = EDITION_DISPLAY[key].imageSrc;
      }
    };
    const ric = (window as any).requestIdleCallback;
    const idleId =
      typeof ric === 'function'
        ? ric(preloadSecondary, { timeout: 2500 })
        : window.setTimeout(preloadSecondary, 1400);

    return () => {
      if (typeof ric === 'function' && typeof (window as any).cancelIdleCallback === 'function') {
        (window as any).cancelIdleCallback(idleId);
      } else {
        window.clearTimeout(idleId);
      }
    };
  }, []);

  // Continuous horizontal auto-slide across the four illustrations (pauses when hidden or reduced motion)
  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    ) {
      return;
    }

    const resetSeamThenAdvance = () => {
      setSlideTransition(false);
      setSlideIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setSlideTransition(true);
          setSlideIndex(1);
        });
      });
    };

    const handleVisibility = () => {
      if (!document.hidden && slideIndexRef.current >= SLIDE_THEMES.length - 1) {
        setSlideTransition(false);
        setSlideIndex(0);
        requestAnimationFrame(() => {
          requestAnimationFrame(() => setSlideTransition(true));
        });
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    const timer = window.setInterval(() => {
      if (document.hidden) return;
      if (slideIndexRef.current >= SLIDE_THEMES.length - 1) {
        resetSeamThenAdvance();
        return;
      }
      setSlideTransition(true);
      setSlideIndex((prev) => prev + 1);
    }, 3800);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibility);
      window.clearInterval(timer);
    };
  }, []);

  const handleSliderTransitionEnd = () => {
    if (slideIndex >= SLIDE_THEMES.length - 1) {
      setSlideTransition(false);
      setSlideIndex(0);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => setSlideTransition(true));
      });
    }
  };

  const handleSelectTheme = (themeId: WeddingDesignTheme) => {
    setSelectedTheme(themeId);
    setPreviewOpened(false);
    setPreviewKey((k) => k + 1);
  };

  const handleTogglePreviewCoverMode = (mode: WeddingCoverMode) => {
    setPreviewCoverMode(mode);
    setPreviewOpened(false);
    setPreviewKey((k) => k + 1);
  };

  useDocumentMetadata({
    title: 'Digital Wedding Invitations Sri Lanka | PreciousWeddings',
    rawTitle: true,
    description:
      'Digital wedding invitations for Kandyan, Traditional, Western & Military weddings in Sri Lanka. Private table RSVP & map — 5,000 per 100 entries. Book today!',
    rawDescription: true,
    keywords:
      'Sri Lankan wedding invitations, Kandyan wedding website, Poruwa Nekath digital invitation, Sri Lanka wedding RSVP site, military sabre arch wedding invitation, Gedara Yaama homecoming invite',
    canonicalUrl: 'https://preciouswishes.com/weddings',
    ogImage: 'https://preciouswishes.com/assets/weddings/kandyan-couple-cartoon.webp',
    ogImageWidth: 1200,
    ogImageHeight: 896,
    ogImageType: 'image/webp',
    ogImageAlt:
      'Sri Lankan Digital Wedding Invitations — Kandyan, Traditional, Western & Military | PreciousWeddings',
    siteName: 'PreciousWeddings',
    author: 'PreciousWeddings',
    structuredData: WEDDINGS_STRUCTURED_DATA,
    noindex: false,
  });

  const activeTheme =
    WEDDING_THEMES.find((t) => t.id === selectedTheme) || WEDDING_THEMES[0];
  const activeDisplay = EDITION_DISPLAY[activeTheme.id] || EDITION_DISPLAY.kandyan;
  const activeSpec = getStationerySpec(activeTheme.id);

  return (
    <div className="min-h-screen bg-[#FBF9F4] text-[#1D1B18] font-sans flex flex-col">
      {/* Standalone Editorial Masthead */}
      <header className="sticky top-0 z-30 bg-[#FBF9F4]/95 backdrop-blur-sm border-b border-[#DFD7C8]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="/weddings#top"
            onClick={(e) => scrollToSection(e, 'top')}
            aria-label="PreciousWeddings Home"
            className="flex items-center gap-3"
          >
            <span className="w-9 h-9 rounded-lg overflow-hidden bg-[#131214] inline-flex items-center justify-center shrink-0 border border-[#DFD7C8]">
              <img
                src="/favicon.png"
                alt="PreciousWeddings logo"
                width={36}
                height={36}
                className="w-full h-full object-cover scale-[1.37]"
              />
            </span>
            <PreciousWeddingsWordmark
              variant="light"
              className="text-xl sm:text-[23px]"
            />
          </a>

          <nav
            aria-label="Weddings Navigation"
            className="flex items-center gap-5 sm:gap-7 text-xs font-medium text-[#575046]"
          >
            <a
              href="/weddings#themes"
              onClick={(e) => scrollToSection(e, 'themes')}
              className="hidden sm:inline hover:text-[#1D1B18] transition"
            >
              Editions
            </a>
            <a
              href="/weddings#experience"
              onClick={(e) => scrollToSection(e, 'experience')}
              className="hidden md:inline hover:text-[#1D1B18] transition"
            >
              Guest Experience
            </a>
            <a
              href="/weddings#pricing"
              onClick={(e) => scrollToSection(e, 'pricing')}
              className="hover:text-[#1D1B18] transition"
            >
              Pricing
            </a>
            <a
              href="/weddings#faq"
              onClick={(e) => scrollToSection(e, 'faq')}
              className="hidden sm:inline hover:text-[#1D1B18] transition"
            >
              Questions
            </a>
            <a
              href="mailto:hello@preciouswishes.com?subject=Wedding%20Stationery%20Inquiry"
              className="px-4 py-2 bg-[#5A1221] hover:bg-[#420C17] text-[#FFFDF8] text-xs font-semibold tracking-wide transition"
            >
              Inquire
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Top Wordless Responsive Auto-Sliding Illustrations */}
        <section
          aria-label="Sri Lankan Wedding Editions Illustration Showcase"
          className="w-full h-[min(74vw,calc(100svh-4rem))] bg-[#FAF6EA] overflow-hidden border-b border-[#DFD7C8]"
        >
          <div
            onTransitionEnd={handleSliderTransitionEnd}
            className={`flex h-full ${
              slideTransition ? 'transition-transform duration-1000 ease-in-out' : ''
            }`}
            style={{ transform: `translateX(-${slideIndex * 100}%)` }}
          >
            {SLIDE_THEMES.map((themeKey, idx) => {
              const disp = EDITION_DISPLAY[themeKey];
              return (
                <div
                  key={`${themeKey}-${idx}`}
                  className="w-full h-full shrink-0 flex items-center justify-center bg-[#FAF6EA]"
                >
                  <img
                    src={disp.imageSrc}
                    alt={disp.imageAlt}
                    width={1200}
                    height={896}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    decoding="async"
                    className="w-full h-full object-contain block select-none"
                    draggable={false}
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Asymmetric Editorial Opening + Specification Ledger */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 border-b border-[#E3DCCE]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7 space-y-5">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6D1829]">
                Sri Lankan Wedding Stationery
              </div>
              <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-[#1D1B18] leading-[1.08]">
                Digital Wedding Stationery for Sri Lanka
              </h1>
              <p className="text-sm sm:text-base text-[#534C42] leading-relaxed max-w-2xl">
                Private invitation sites tailored for Kandyan Poruwa Nekath timings, Traditional Homecomings, Western celebrations, and Military Sabre Arch weddings—bringing ceremony schedules, Google Map directions, calendar saving, and private table RSVP into one unlisted link.
              </p>
              <div className="pt-2 flex flex-wrap items-center gap-6 text-xs font-semibold tracking-wider uppercase">
                <a
                  href="/weddings#themes"
                  onClick={(e) => scrollToSection(e, 'themes')}
                  className="border-b border-[#1D1B18] pb-1 text-[#1D1B18] hover:text-[#6D1829] hover:border-[#6D1829] transition"
                >
                  Inspect the Four Editions
                </a>
                <a
                  href="/weddings#pricing"
                  onClick={(e) => scrollToSection(e, 'pricing')}
                  className="border-b border-[#B6A995] pb-1 text-[#575046] hover:text-[#1D1B18] hover:border-[#1D1B18] transition"
                >
                  See 5,000 Commission Rate
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 border-t border-[#DFD7C8] divide-y divide-[#DFD7C8] text-xs sm:text-sm">
              {AT_A_GLANCE_SPECS.map((row) => (
                <div key={row.label} className="py-3.5 flex items-baseline justify-between gap-4">
                  <span className="text-[#7B6E5C] font-medium">{row.label}</span>
                  <span className="font-serif font-semibold text-[#1D1B18] text-right">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Four Editions + Live Pattern Gate Opening Preview */}
        <section id="themes" className="bg-[#F5F1E7] border-b border-[#E3DCCE] py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#DFD7C8] pb-6">
              <div className="space-y-2">
                <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7D5211]">
                  The Editions
                </div>
                <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#1D1B18]">
                  Four Distinct Stationery Traditions
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-6">
                {WEDDING_THEMES.map((theme, idx) => {
                  const isActive = activeTheme.id === theme.id;
                  const disp = EDITION_DISPLAY[theme.id];
                  const roman = ['I', 'II', 'III', 'IV'][idx];
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => handleSelectTheme(theme.id)}
                      className={`pb-2 text-xs sm:text-sm font-serif transition cursor-pointer border-b-2 ${
                        isActive
                          ? 'border-[#5A1221] text-[#1D1B18] font-bold'
                          : 'border-transparent text-[#6E6458] hover:text-[#1D1B18]'
                      }`}
                    >
                      <span className="text-[10px] mr-1.5 opacity-70">{roman}.</span>
                      {disp?.shortLabel || theme.name}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              {/* Edition Ritual & Attire Specifications */}
              <div className="lg:col-span-5 space-y-6">
                <div className="space-y-2">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7D5211]">
                    {activeDisplay.eyebrow}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1B18]">
                    {activeTheme.name}
                  </h3>
                  <p className="text-sm text-[#4F473D] leading-relaxed">
                    {activeTheme.traditionNote}
                  </p>
                </div>

                <div className="border-t border-[#DFD7C8] pt-4 space-y-2 text-xs text-[#534C42]">
                  <div>
                    <span className="font-semibold uppercase tracking-wider text-[10px] text-[#1D1B18] block mb-0.5">
                      Suggested Attire
                    </span>
                    {activeTheme.attireGuide}
                  </div>
                </div>

                <div className="border-t border-[#DFD7C8] pt-4 space-y-2">
                  <span className="font-semibold uppercase tracking-wider text-[10px] text-[#1D1B18] block">
                    Typical Flow
                  </span>
                  <ul className="space-y-1.5 text-xs text-[#534C42]">
                    {activeTheme.scheduleHighlights.map((item, idx) => (
                      <li key={idx} className="flex items-baseline gap-2.5">
                        <span className="text-[#8C5E14] font-serif">&mdash;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Live Cover Mode Comparison Switcher */}
                <div className="border-t border-[#DFD7C8] pt-5 space-y-2.5">
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-[#1D1B18]">
                    Opening Gate Preview
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => handleTogglePreviewCoverMode('pattern')}
                      className={`px-3.5 py-2 text-xs font-medium border transition cursor-pointer ${
                        previewCoverMode === 'pattern'
                          ? 'bg-[#1D1B18] text-[#FBF9F4] border-[#1D1B18]'
                          : 'bg-[#FBF9F4] text-[#4F473D] border-[#D7CEBE] hover:border-[#1D1B18]'
                      }`}
                    >
                      Cultural Pattern (Default)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTogglePreviewCoverMode('image')}
                      className={`px-3.5 py-2 text-xs font-medium border transition cursor-pointer ${
                        previewCoverMode === 'image'
                          ? 'bg-[#1D1B18] text-[#FBF9F4] border-[#1D1B18]'
                          : 'bg-[#FBF9F4] text-[#4F473D] border-[#D7CEBE] hover:border-[#1D1B18]'
                      }`}
                    >
                      Custom Photo Cover
                    </button>
                    {previewOpened && (
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewOpened(false);
                          setPreviewKey((k) => k + 1);
                        }}
                        className="px-3 py-2 text-xs underline text-[#5A1221] cursor-pointer"
                      >
                        Close &amp; Replay
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Interactive Scaled Pattern-Opening Sample Invitation */}
              <div className="lg:col-span-7">
                <div className="border border-[#CFC5B1] bg-[#FBF9F4] shadow-[0_24px_60px_-24px_rgba(29,27,24,0.28)] overflow-hidden">
                  {/* Subtle Stationery Sample Bar */}
                  <div className="border-b border-[#DFD7C8] bg-[#FBF9F4] px-4 py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 min-w-0">
                      <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7D5211] shrink-0">
                        {activeDisplay.shortLabel}
                      </span>
                      <span aria-hidden="true" className="text-[#C8BFA9]">&bull;</span>
                      <span className="font-mono text-[11px] text-[#6E6458] truncate">
                        preciouswishes.com/{activeDisplay.sampleSlug}
                      </span>
                    </div>
                    {previewOpened ? (
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewOpened(false);
                          setPreviewKey((k) => k + 1);
                        }}
                        className="text-[11px] font-medium text-[#5A1221] hover:underline shrink-0 cursor-pointer"
                      >
                        Close &amp; Replay
                      </button>
                    ) : (
                      <span className="text-[10px] uppercase tracking-[0.16em] text-[#7B6E5C] shrink-0">
                        {previewCoverMode === 'image' ? 'Photo Cover' : 'Pattern Seal'}
                      </span>
                    )}
                  </div>

                  {/* Interactive Stationery Stage */}
                  <div
                    style={getPatternCssStyle(activeSpec)}
                    className="relative overflow-hidden min-h-[470px] sm:min-h-[500px] flex items-center justify-center p-4 sm:p-7"
                  >
                    {/* Revealed Card Inside (revealed cleanly as patterned doors slide open) */}
                    <div
                      className={`relative w-full ${activeSpec.paperBg} ${activeSpec.headingText} border ${activeSpec.paperBorder} p-2.5 sm:p-3.5 shadow-[0_18px_44px_-16px_rgba(16,12,8,0.38)]`}
                    >
                      {activeTheme.id === 'military' && (
                        <div aria-hidden="true" className="flex h-1 w-full mb-2">
                          <div className="flex-1 bg-[#D4AF63]" />
                          <div className="w-12 bg-[#8D2330]" />
                          <div className="flex-1 bg-[#D4AF63]" />
                        </div>
                      )}
                      <StationeryCornerFlourishes spec={activeSpec} />
                      <div className={`border ${activeSpec.paperInnerRule} px-4 py-6 sm:px-7 sm:py-8 text-center space-y-3.5`}>
                        <StationeryCrestOrnament
                          kind={activeSpec.ornament}
                          className={`mx-auto ${activeSpec.accentText}`}
                        />

                        <div className="flex justify-center pt-0.5">
                          <StationeryMonogramSeal
                            spec={activeSpec}
                            monogram={buildCoupleMonogram(activeDisplay.sampleCouple)}
                            size="sm"
                          />
                        </div>

                        <div className={`text-[10px] font-semibold uppercase tracking-[0.26em] ${activeSpec.accentText}`}>
                          Together With Their Families
                        </div>

                        <div className="text-2xl sm:text-4xl font-serif font-bold tracking-tight leading-tight">
                          {activeDisplay.sampleCouple}
                        </div>

                        <p className={`text-xs sm:text-[13px] font-serif italic max-w-md mx-auto leading-relaxed ${activeSpec.mutedText}`}>
                          {activeDisplay.sampleNote}
                        </p>

                        <div className="space-y-1.5 pt-0.5">
                          <div className={`inline-block px-3.5 py-1 border text-[11px] font-medium ${activeSpec.pillClass}`}>
                            {activeDisplay.sampleDate}
                          </div>
                          <div className={`text-xs font-serif italic ${activeSpec.mutedText}`}>
                            {activeDisplay.sampleVenue}
                          </div>
                        </div>

                        {/* Compact Inside Schedule + Private Table Snippet */}
                        <div className={`grid grid-cols-1 sm:grid-cols-2 gap-3 text-left border-t pt-4 mt-1 ${activeSpec.paperInnerRule}`}>
                          <div className={`p-3 border ${activeSpec.paperInnerRule} ${activeSpec.accentBgSoft}`}>
                            <div className={`text-[9px] font-semibold uppercase tracking-[0.18em] mb-2 ${activeSpec.accentText}`}>
                              Order of Day
                            </div>
                            <div className="space-y-1.5">
                              {activeDisplay.sampleSchedule.map((slot, idx) => (
                                <div key={idx} className="flex items-start gap-2 text-[11px] leading-snug">
                                  <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${activeSpec.timelineDot}`} />
                                  <div>
                                    <span className="font-semibold">{slot.time}</span>
                                    <span className={`block ${activeSpec.mutedText}`}>{slot.event}</span>
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className={`p-3 border ${activeSpec.paperInnerRule} ${activeSpec.accentBgSoft} flex flex-col justify-between gap-2.5`}>
                            <div>
                              <div className={`text-[9px] font-semibold uppercase tracking-[0.18em] mb-1 ${activeSpec.accentText}`}>
                                Reserved Seating
                              </div>
                              <div className="text-xs font-serif font-bold">
                                {activeDisplay.sampleTable}
                              </div>
                              <div className={`text-[11px] mt-0.5 ${activeSpec.mutedText}`}>
                                Personalized table lookup &amp; map
                              </div>
                            </div>
                            <div aria-hidden="true" className="flex flex-wrap items-center gap-1.5 text-[10px] font-semibold">
                              <span className={`px-2.5 py-1 ${activeSpec.primaryBtn}`}>
                                Confirm RSVP
                              </span>
                              <span className={`px-2.5 py-1 ${activeSpec.secondaryBtn}`}>
                                Ceremony Map
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Interactive Overlay Parting Doors */}
                    {!previewOpened && (
                      <div className="absolute inset-0 z-10">
                        <WeddingOpeningCurtain
                          resetSignal={previewKey}
                          theme={activeTheme.id}
                          coupleNames={activeDisplay.sampleCouple}
                          eventDate={activeDisplay.sampleDate}
                          venueName={activeDisplay.sampleVenue}
                          coverMode={previewCoverMode}
                          coverImageUrl={previewCoverMode === 'image' ? activeDisplay.imageSrc : ''}
                          onOpened={() => setPreviewOpened(true)}
                          embeddedPreview={true}
                          ctaLabel="Preview Opening"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hairline Architectural Guest Experience Strip */}
        <section id="experience" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24 border-b border-[#E3DCCE]">
          <div className="mb-10 space-y-2">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7D5211]">
              Guest Journey
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1B18]">
              Designed Around Real Sri Lankan Hospitality
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#DFD7C8] border-y border-[#DFD7C8]">
            <div className="py-7 md:pr-8 space-y-2">
              <div className="text-xs font-serif italic text-[#8B6B2E]">01 &mdash; Arrival Cover</div>
              <h3 className="text-lg font-serif font-bold text-[#1D1B18]">
                Parting Pattern or Portrait
              </h3>
              <p className="text-xs sm:text-sm text-[#534C42] leading-relaxed">
                Opens by default with a lightweight cultural pattern tailored to your edition for instant speed on mobile data, or switches cleanly to a WebP-optimized couple photo.
              </p>
            </div>

            <div className="py-7 md:px-8 space-y-2">
              <div className="text-xs font-serif italic text-[#8B6B2E]">02 &mdash; Timings &amp; Map</div>
              <h3 className="text-lg font-serif font-bold text-[#1D1B18]">
                Nekath, Venue Map &amp; Calendar
              </h3>
              <p className="text-xs sm:text-sm text-[#534C42] leading-relaxed">
                Chronological ceremony &amp; Homecoming schedule paired with an embedded interactive Google Map and one-tap Save to Calendar for local and overseas guests.
              </p>
            </div>

            <div className="py-7 md:pl-8 space-y-2">
              <div className="text-xs font-serif italic text-[#8B6B2E]">03 &mdash; Seating Privacy</div>
              <h3 className="text-lg font-serif font-bold text-[#1D1B18]">
                Name-Only Table RSVP
              </h3>
              <p className="text-xs sm:text-sm text-[#534C42] leading-relaxed">
                Guests type their own name to see only their assigned table number and reserved seats, confirm headcount, note dietary requirements, and leave wishes.
              </p>
            </div>
          </div>
        </section>

        {/* Letterpress Commission Sheet (Pricing) */}
        <section id="pricing" className="max-w-4xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
          <div className="border border-[#B6893B]/60 bg-[#FFFDF8] p-2.5 sm:p-3">
            <div className="border border-[#5A1221]/20 p-7 sm:p-12">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 items-start">
                <div className="md:col-span-5 space-y-4">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6D1829]">
                    Commission Fee
                  </div>
                  <div className="text-4xl sm:text-5xl font-serif font-bold text-[#1D1B18]">
                    5,000
                  </div>
                  <div className="text-sm font-medium text-[#7D5211]">
                    For up to 100 guest entries
                  </div>
                  <p className="text-xs text-[#534C42] leading-relaxed">
                    One-time commission per celebration. Guest lists beyond 100 entries scale evenly at 5,000 per additional 100 entries.
                  </p>
                  <div className="pt-2">
                    <a
                      href="mailto:hello@preciouswishes.com?subject=Wedding%20Stationery%20Booking%20(5%2C000%20%2F%20100%20Entries)"
                      className="inline-block px-6 py-3 bg-[#5A1221] hover:bg-[#420C17] text-[#FFFDF8] text-xs font-semibold uppercase tracking-[0.16em] transition"
                    >
                      Reserve Your Date
                    </a>
                  </div>
                </div>

                <div className="md:col-span-7 md:border-l border-[#E3DCCE] md:pl-10 space-y-3">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#7B6E5C]">
                    Included With Every Couple Link
                  </div>
                  <ul className="divide-y divide-[#ECE6D8] text-xs sm:text-sm text-[#3F382F]">
                    {SUITE_INCLUSIONS.map((item, idx) => (
                      <li key={idx} className="py-3 flex items-baseline gap-3">
                        <span className="font-serif text-[#8B6B2E] shrink-0">&mdash;</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Quiet Collapsible Questions */}
        <section id="faq" className="bg-[#F5F1E7] border-t border-[#E3DCCE] py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7D5211]">
                Practical Notes
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1B18]">
                Common Questions
              </h2>
            </div>

            <div className="divide-y divide-[#DFD7C8] border-y border-[#DFD7C8]">
              {SRI_LANKA_FAQS.map((item, idx) => (
                <details key={idx} className="group py-4">
                  <summary className="flex items-center justify-between gap-4 text-sm sm:text-base font-serif font-semibold text-[#1D1B18] cursor-pointer list-none">
                    <span>{item.q}</span>
                    <span className="text-[#7B6E5C] group-open:rotate-45 transition-transform text-lg leading-none">
                      +
                    </span>
                  </summary>
                  <p className="text-xs sm:text-sm text-[#534C42] leading-relaxed pt-3 pr-6">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Standalone Footer (Zero e-card or admin links) */}
      <footer className="bg-[#FBF9F4] text-[#575046] border-t border-[#DFD7C8] py-8 px-5 sm:px-8 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-md overflow-hidden bg-[#131214] inline-flex items-center justify-center shrink-0 border border-[#DFD7C8]">
              <img
                src="/favicon.png"
                alt="PreciousWeddings logo"
                width={24}
                height={24}
                loading="lazy"
                className="w-full h-full object-cover scale-[1.37]"
              />
            </span>
            <PreciousWeddingsWordmark variant="light" className="text-base" />
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <a
              href="/weddings#themes"
              onClick={(e) => scrollToSection(e, 'themes')}
              className="hover:text-[#1D1B18] transition"
            >
              Editions
            </a>
            <a
              href="/weddings#experience"
              onClick={(e) => scrollToSection(e, 'experience')}
              className="hover:text-[#1D1B18] transition"
            >
              Guest Experience
            </a>
            <a
              href="/weddings#pricing"
              onClick={(e) => scrollToSection(e, 'pricing')}
              className="hover:text-[#1D1B18] transition"
            >
              Pricing
            </a>
            <a
              href="/weddings#faq"
              onClick={(e) => scrollToSection(e, 'faq')}
              className="hover:text-[#1D1B18] transition"
            >
              Questions
            </a>
            <a
              href="mailto:hello@preciouswishes.com"
              className="text-[#5A1221] font-medium hover:underline"
            >
              hello@preciouswishes.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
