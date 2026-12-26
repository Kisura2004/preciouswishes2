import React, { useEffect, useState } from 'react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { trackCustomEvent } from '../hooks/usePageTracker';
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

// Reuses the WhatsApp number configured in Contact.tsx (+94 783790678); override via VITE_WEDDINGS_WHATSAPP_NUMBER if needed.
const WEDDINGS_WHATSAPP_NUMBER = (
  ((import.meta as unknown as { env?: Record<string, string | undefined> }).env
    ?.VITE_WEDDINGS_WHATSAPP_NUMBER) || '94783790678'
).replace(/[^\d]/g, '');
const WEDDINGS_WHATSAPP_HREF = `https://wa.me/${WEDDINGS_WHATSAPP_NUMBER}?text=${encodeURIComponent(
  'Hi PreciousWeddings! I would like to enquire about a digital wedding invitation package (LKR 5,000 per 100 guest entries).'
)}`;

interface EditionDisplay {
  shortLabel: string;
  tagline: string;
  imageSrc: string;
  imageAlt: string;
  sampleCouple: string;
  sampleDate: string;
  sampleVenue: string;
  sampleNote: string;
  sampleTable: string;
}

const EDITION_DISPLAY: Record<string, EditionDisplay> = {
  kandyan: {
    shortLabel: 'Kandyan',
    tagline: 'Poruwa Nekath & Crimson Gold',
    imageSrc: '/assets/weddings/kandyan-couple-cartoon.webp',
    imageAlt: 'Happy smiling Kandyan wedding couple in Nilame and Osariya attire under a Poruwa arch',
    sampleCouple: 'Kasun & Dilhani',
    sampleDate: 'Subha Nekath • 9:18 AM',
    sampleVenue: 'The Grand Ballroom, Kandy',
    sampleNote: 'Together with our families, we joyfully invite you to celebrate our Poruwa ceremony and evening banquet.',
    sampleTable: 'Table 04 · Nilame Pavilion',
  },
  traditional: {
    shortLabel: 'Traditional',
    tagline: 'Karthu Pahana & Homecoming',
    imageSrc: '/assets/weddings/traditional-couple-cartoon.webp',
    imageAlt: 'Happy smiling Traditional Sri Lankan wedding couple beside a lit brass Karthu Pahana oil lamp',
    sampleCouple: 'Nuwan & Tharushi',
    sampleDate: '8:45 AM Poruwa • Homecoming',
    sampleVenue: 'Cinnamon Courtyard, Colombo',
    sampleNote: 'With blessings of both families, join us for the sacred oil lamp lighting and Gedara Yaama celebrations.',
    sampleTable: 'Table 07 · Heritage Hall',
  },
  western: {
    shortLabel: 'Western',
    tagline: 'Botanical Ivory & Garden Vows',
    imageSrc: '/assets/weddings/western-couple-cartoon.webp',
    imageAlt: 'Happy smiling Western elegance wedding couple beneath a white rose and eucalyptus arch',
    sampleCouple: 'Shehan & Natalie',
    sampleDate: '5:00 PM Garden Vows',
    sampleVenue: 'Galle Face Terrace, Colombo',
    sampleNote: 'Request the honour of your presence for our coastal garden vows and candlelit dinner by the sea.',
    sampleTable: 'Table 12 · Terrace Lawn',
  },
  military: {
    shortLabel: 'Military',
    tagline: 'Guard of Honour & Sabre Arch',
    imageSrc: '/assets/weddings/military-couple-cartoon.webp',
    imageAlt: 'Happy smiling Sri Lankan Military wedding couple passing beneath an officer Sabre Arch',
    sampleCouple: 'Capt. Ashan & Pavithra',
    sampleDate: 'Sabre Arch • 6:30 PM',
    sampleVenue: 'Galle Face Hotel Regency Hall',
    sampleNote: 'With the pride of the Regiment, share our Guard of Honour Sabre Arch and formal Regency Banquet.',
    sampleTable: 'Table 02 · Officers Gallery',
  },
};

const SRI_LANKA_FAQS = [
  {
    q: 'How does the LKR 5,000 pricing work?',
    a: 'One flat LKR 5,000 commission includes your unlisted couple URL, 3D opening, ceremony schedule, Google Map, and up to 100 guest entries (+LKR 5,000 per extra 100 entries).',
  },
  {
    q: 'Can we use our own couple photo instead of the pattern cover?',
    a: 'Yes. Every URL defaults to a fast Sri Lankan cultural pattern opening, and you can switch anytime to a WebP-optimized couple portrait.',
  },
  {
    q: 'Can one link cover both Poruwa and Homecoming?',
    a: 'Yes. Include Nekath timings, Poruwa, Sabre Arch, and Gedara Yaama Homecoming details cleanly in one private schedule.',
  },
  {
    q: 'How is our guest list kept private?',
    a: 'Your invitation URL is unlisted and ad-free. Guests enter only their name to view their own assigned table, seat count, and RSVP form.',
  },
];

const SUITE_INCLUSIONS = [
  'Custom unlisted link (preciouswishes.com/yourname)',
  'Up to 100 guest entries from your Excel list',
  'Nekath schedule, Google Map & calendar export',
  'Private name-only Table Finder & RSVP sheet',
];

const WEDDINGS_STRUCTURED_DATA: Array<Record<string, any>> = [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://preciouswishes.com/' },
      { '@type': 'ListItem', position: 2, name: 'PreciousWeddings', item: 'https://preciouswishes.com/weddings' },
    ],
  },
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
    image: 'https://preciouswishes.com/og-weddings.jpg',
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
      url: 'https://preciouswishes.com/og-weddings.jpg',
      width: 1200,
      height: 630,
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
      logo: 'https://preciouswishes.com/android-chrome-192x192.png',
      email: 'hello@preciouswishes.com',
      areaServed: { '@type': 'Country', name: 'Sri Lanka' },
    },
    areaServed: { '@type': 'Country', name: 'Sri Lanka' },
    image: 'https://preciouswishes.com/og-weddings.jpg',
    description:
      'Custom Sri Lankan digital wedding websites across Kandyan Heritage, Traditional Classic, Western Elegance, and Military Honour themes featuring a parting pattern or cover photo opening, ceremony schedule, Google Map directions, calendar saving, and private table RSVP.',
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
        description: 'Deep crimson velvet, antique gold hairlines, Liya Wela lotus crest, and Poruwa Nekath timing.',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Traditional Classic',
        image: 'https://preciouswishes.com/assets/weddings/traditional-couple-cartoon.webp',
        description: 'Sandalwood ivory parchment, Karthu Pahana brass oil lamp motif, and Gedara Yaama Homecoming itinerary.',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Western Elegance',
        image: 'https://preciouswishes.com/assets/weddings/western-couple-cartoon.webp',
        description: 'Cotton vellum stationery, white rose and olive crest, and cathedral or garden cocktail itinerary.',
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Military Honour',
        image: 'https://preciouswishes.com/assets/weddings/military-couple-cartoon.webp',
        description: 'Midnight regimental navy, bullion gold trim, crossed sabres emblem, and Guard of Honour Sabre Arch timing.',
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
  const [heroIndex, setHeroIndex] = useState<number>(0);

  useEffect(() => {
    (window as any).__PW_DISABLE_ADSENSE__ = true;
    try {
      sessionStorage.setItem('pw_wedding_origin', '1');
    } catch {
      // ignore
    }

    const interval = window.setInterval(() => {
      setHeroIndex((prev) => (prev + 1) % THEME_ORDER.length);
    }, 4500);

    // Ensure hreflang tags exist on client navigation
    const ensureHreflang = (lang: string) => {
      const sel = `link[rel="alternate"][hreflang="${lang}"]`;
      if (!document.querySelector(sel)) {
        const link = document.createElement('link');
        link.rel = 'alternate';
        link.hreflang = lang;
        link.href = 'https://preciouswishes.com/weddings';
        document.head.appendChild(link);
      }
    };
    ensureHreflang('en-LK');
    ensureHreflang('x-default');

    return () => window.clearInterval(interval);
  }, []);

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
      'Digital wedding invitations for Kandyan, Traditional, Western & Military weddings in Sri Lanka. Private table RSVP & map—5,000 LKR per 100 guests.',
    rawDescription: true,
    keywords:
      'Sri Lankan wedding invitations, Kandyan wedding website, Poruwa Nekath digital invitation, Sri Lanka wedding RSVP site, military sabre arch wedding invitation',
    canonicalUrl: 'https://preciouswishes.com/weddings',
    ogImage: 'https://preciouswishes.com/og-weddings.jpg',
    ogImageWidth: 1200,
    ogImageHeight: 630,
    ogImageType: 'image/jpeg',
    ogImageAlt: 'Sri Lankan Digital Wedding Invitations — Kandyan, Traditional, Western & Military | PreciousWeddings',
    siteName: 'PreciousWeddings',
    author: 'PreciousWeddings',
    structuredData: WEDDINGS_STRUCTURED_DATA,
    noindex: false,
  });

  const activeTheme = WEDDING_THEMES.find((t) => t.id === selectedTheme) || WEDDING_THEMES[0];
  const activeDisplay = EDITION_DISPLAY[activeTheme.id] || EDITION_DISPLAY.kandyan;
  const activeSpec = getStationerySpec(activeTheme.id);
  const heroThemeKey = THEME_ORDER[heroIndex];
  const heroDisplay = EDITION_DISPLAY[heroThemeKey] || EDITION_DISPLAY.kandyan;

  return (
    <div className="min-h-screen bg-[#F9F7F3] text-[#181615] font-sans flex flex-col overflow-x-clip">
      {/* Clean Sticky Masthead */}
      <header className="sticky top-0 z-30 bg-[#F9F7F3]/95 backdrop-blur-md border-b border-[#E6E0D4]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="/weddings#top"
            onClick={(e) => scrollToSection(e, 'top')}
            aria-label="PreciousWeddings Home"
            className="flex items-center gap-3"
          >
            <span className="w-9 h-9 rounded-lg overflow-hidden bg-[#181615] inline-flex items-center justify-center shrink-0 border border-[#DFD8CA]">
              <img
                src="/favicon.png"
                alt="PreciousWeddings logo"
                width={36}
                height={36}
                className="w-full h-full object-cover scale-[1.37]"
              />
            </span>
            <PreciousWeddingsWordmark variant="light" className="text-xl sm:text-[23px]" />
          </a>

          <nav aria-label="Weddings Navigation" className="flex items-center gap-3 sm:gap-7 text-xs font-medium text-[#5C564E] shrink-0">
            <a href="/weddings#editions" onClick={(e) => scrollToSection(e, 'editions')} className="hover:text-[#181615] transition whitespace-nowrap py-2">
              Editions
            </a>
            <a href="/weddings#preview" onClick={(e) => scrollToSection(e, 'preview')} className="hidden sm:inline hover:text-[#181615] transition whitespace-nowrap">
              Live Preview
            </a>
            <a href="/weddings#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="hidden sm:inline hover:text-[#181615] transition whitespace-nowrap">
              Pricing
            </a>
            <a
              href={WEDDINGS_WHATSAPP_HREF}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackCustomEvent('weddings_whatsapp_clicked', {
                  path: '/weddings',
                  channel: 'whatsapp_header',
                })
              }
              className="px-3.5 sm:px-4 py-2 min-h-[40px] sm:min-h-0 inline-flex items-center rounded-full bg-[#24201C] hover:bg-[#12100E] text-[#FAF8F4] text-xs font-semibold tracking-wide transition shadow-xs whitespace-nowrap shrink-0"
            >
              Book Now
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* PINTEREST EDITORIAL SPLIT HERO */}
        <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-4 pb-10 sm:pt-14 sm:pb-20 border-b border-[#E6E0D4]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-10 lg:gap-12 items-center">
            {/* Left Copy (below preview on mobile so real design shows above the fold) */}
            <div className="order-2 lg:order-1 lg:col-span-6 space-y-4 sm:space-y-6 text-center lg:text-left">
              <div className="inline-block text-[11px] font-semibold uppercase tracking-[0.26em] text-[#5E6B5C]">
                Sri Lankan Wedding Atelier
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[54px] font-serif font-bold tracking-tight text-[#181615] leading-[1.08]">
                Timeless Digital Wedding Invitations
              </h1>

              <p className="text-sm sm:text-base text-[#5C564E] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Cultural 3D openings, Nekath timings, Google Maps, and private guest table RSVPs crafted into one effortless link for your guests.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-2.5 sm:gap-3 pt-1">
                <a
                  href={WEDDINGS_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackCustomEvent('weddings_whatsapp_clicked', {
                      path: '/weddings',
                      channel: 'whatsapp_hero',
                    })
                  }
                  className="px-6 py-3.5 sm:py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold uppercase tracking-[0.14em] transition shadow-sm text-center"
                >
                  WhatsApp Enquiry
                </a>
                <a
                  href="/weddings#preview"
                  onClick={(e) => scrollToSection(e, 'preview')}
                  className="px-6 py-3.5 sm:py-3 rounded-full bg-[#24201C] hover:bg-[#12100E] text-[#FAF8F4] text-xs font-semibold uppercase tracking-[0.14em] transition shadow-sm text-center"
                >
                  Try Live Opening
                </a>
                <a
                  href="/weddings#pricing"
                  onClick={(e) => scrollToSection(e, 'pricing')}
                  className="px-6 py-3.5 sm:py-3 rounded-full bg-white hover:bg-[#F1EDE5] text-[#181615] border border-[#DBD4C6] text-xs font-semibold uppercase tracking-[0.14em] transition text-center"
                >
                  LKR 5,000 / 100 guests
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 text-xs text-[#6B645B]">
                <span>100 Guest Entries</span>
                <span aria-hidden="true" className="text-[#A6834D]">·</span>
                <span>Venue Maps &amp; Nekath</span>
                <span aria-hidden="true" className="text-[#A6834D]">·</span>
                <span>Private &amp; Ad-Free</span>
              </div>
            </div>

            {/* Right Joyful Couple Illustration Frame (shown first on mobile above fold, defaults to Kandyan) */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="relative rounded-3xl bg-[#F1EDE5] border border-[#E2DBD0] p-2.5 sm:p-4 shadow-[0_24px_60px_-24px_rgba(24,22,21,0.16)]">
                <div className="relative aspect-[16/10] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-[#FAF8F4]">
                  {THEME_ORDER.map((themeKey, idx) => {
                    const disp = EDITION_DISPLAY[themeKey];
                    const isActive = idx === heroIndex;
                    return (
                      <img
                        key={themeKey}
                        src={disp.imageSrc}
                        srcSet={`${disp.imageSrc.replace(/\.webp$/, '-480w.webp')} 480w, ${disp.imageSrc.replace(/\.webp$/, '-800w.webp')} 800w, ${disp.imageSrc} 1200w`}
                        sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 540px"
                        alt={disp.imageAlt}
                        width={1200}
                        height={896}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        fetchPriority={idx === 0 ? 'high' : 'low'}
                        className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 animate-wedding-float ${
                          isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                        draggable={false}
                      />
                    );
                  })}

                  {/* Minimal Pinterest Pill Caption */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3.5 py-2 rounded-full bg-white/92 backdrop-blur-md border border-[#E6E0D4] text-xs shadow-xs">
                    <span className="font-serif font-semibold text-[#181615]">
                      {heroDisplay.sampleCouple}
                    </span>
                    <span className="text-[11px] text-[#5E6B5C] font-medium">
                      {heroDisplay.shortLabel} Edition
                    </span>
                  </div>
                </div>

                {/* Minimal Indicator Dots */}
                <div className="flex items-center justify-center gap-1 pt-2">
                  {THEME_ORDER.map((themeKey, idx) => (
                    <button
                      key={themeKey}
                      type="button"
                      onClick={() => setHeroIndex(idx)}
                      aria-label={`View ${EDITION_DISPLAY[themeKey].shortLabel} illustration`}
                      className="min-h-[44px] min-w-[44px] p-2 cursor-pointer flex items-center justify-center"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all ${
                          idx === heroIndex ? 'w-6 bg-[#24201C]' : 'w-1.5 bg-[#D4CCC0] hover:bg-[#5E6B5C]'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* PINTEREST LOOKBOOK: FOUR EDITIONS GRID */}
        <section id="editions" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-b border-[#E6E0D4]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5E6B5C]">
                The Collection
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#181615] mt-1">
                Four Signature Editions
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6B645B]">
              Select any style below to preview its interactive 3D gate opening.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {THEME_ORDER.map((themeKey) => {
              const disp = EDITION_DISPLAY[themeKey];
              const isSelected = selectedTheme === themeKey;
              return (
                <button
                  key={themeKey}
                  type="button"
                  onClick={() => {
                    handleSelectTheme(themeKey);
                    document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }}
                  className={`group text-left rounded-2xl overflow-hidden bg-white border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#24201C] ring-2 ring-[#24201C]/12 shadow-md'
                      : 'border-[#E6E0D4] hover:border-[#A6834D] hover:shadow-md'
                  }`}
                >
                  <div className="aspect-[4/3] bg-[#FAF8F4] overflow-hidden relative">
                    <img
                      src={disp.imageSrc.replace(/\.webp$/, '-480w.webp')}
                      srcSet={`${disp.imageSrc.replace(/\.webp$/, '-480w.webp')} 480w, ${disp.imageSrc.replace(/\.webp$/, '-800w.webp')} 800w`}
                      sizes="(max-width: 640px) 46vw, (max-width: 1024px) 44vw, 260px"
                      alt={disp.imageAlt}
                      width={1200}
                      height={896}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif font-bold text-base text-[#181615]">
                        {disp.shortLabel}
                      </span>
                      {isSelected && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#24201C] text-white">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#6B645B]">{disp.tagline}</p>
                    <span className="inline-block pt-1 text-[11px] font-semibold text-[#5E6B5C] underline underline-offset-2">
                      View live sample
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* INTERACTIVE LIVE 3D GATE PREVIEW */}
        <section id="preview" className="bg-[#F1EDE5] border-b border-[#E6E0D4] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Controls */}
              <div className="lg:col-span-5 space-y-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5E6B5C]">
                  Interactive Preview
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#181615]">
                  {activeTheme.name}
                </h2>
                <p className="text-sm text-[#5C564E] leading-relaxed">
                  {activeTheme.traditionNote}
                </p>

                <div className="space-y-2 pt-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#181615] block">
                    Opening Cover Style
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleTogglePreviewCoverMode('pattern')}
                      className={`px-4 py-2 rounded-full text-xs font-medium border transition cursor-pointer ${
                        previewCoverMode === 'pattern'
                          ? 'bg-[#24201C] text-white border-[#24201C]'
                          : 'bg-white text-[#5C564E] border-[#DBD4C6] hover:border-[#24201C]'
                      }`}
                    >
                      Sri Lankan Pattern
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTogglePreviewCoverMode('image')}
                      className={`px-4 py-2 rounded-full text-xs font-medium border transition cursor-pointer ${
                        previewCoverMode === 'image'
                          ? 'bg-[#24201C] text-white border-[#24201C]'
                          : 'bg-white text-[#5C564E] border-[#DBD4C6] hover:border-[#24201C]'
                      }`}
                    >
                      Custom Portrait
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Interactive Preview Card */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-[#DFD8CA] bg-[#F9F7F3] shadow-lg overflow-hidden">
                  <div className="px-4 py-2.5 bg-white border-b border-[#E6E0D4] flex items-center justify-between text-[11px]">
                    <span className="text-[#6B645B] font-medium">
                      {activeDisplay.sampleCouple} · {activeDisplay.shortLabel}
                    </span>
                    {previewOpened ? (
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewOpened(false);
                          setPreviewKey((k) => k + 1);
                        }}
                        className="font-semibold text-[#24201C] hover:underline cursor-pointer"
                      >
                        Replay Opening
                      </button>
                    ) : (
                      <span className="text-[#5E6B5C] font-medium">Tap button inside card</span>
                    )}
                  </div>

                  <div className="relative min-h-[360px] sm:min-h-[430px] overflow-hidden">
                    {/* Revealed Stationery Sheet */}
                    <div style={getPatternCssStyle(activeSpec)} className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
                      <div className={`relative w-full max-w-md ${activeSpec.paperBg} border ${activeSpec.paperBorder} p-2.5 shadow-lg`}>
                        <StationeryCornerFlourishes spec={activeSpec} />
                        <div className={`border ${activeSpec.paperInnerRule} px-5 py-7 text-center space-y-3`}>
                          <StationeryCrestOrnament kind={activeSpec.ornament} className={`mx-auto ${activeSpec.accentText}`} />
                          <div className="flex justify-center">
                            <StationeryMonogramSeal
                              spec={activeSpec}
                              monogram={buildCoupleMonogram(activeDisplay.sampleCouple)}
                              size="sm"
                            />
                          </div>
                          <h3 className={`text-2xl font-serif font-bold ${activeSpec.headingText}`}>
                            {activeDisplay.sampleCouple}
                          </h3>
                          <p className={`text-[11px] font-medium ${activeSpec.mutedText}`}>
                            {activeDisplay.sampleDate} · {activeDisplay.sampleVenue}
                          </p>
                          <p className={`text-xs leading-relaxed max-w-xs mx-auto ${activeSpec.bodyText}`}>
                            {activeDisplay.sampleNote}
                          </p>
                          <div className="pt-2 flex items-center justify-center gap-2 text-[10px] font-semibold">
                            <span className={`px-3 py-1.5 ${activeSpec.primaryBtn}`}>Confirm RSVP</span>
                            <span className={`px-3 py-1.5 ${activeSpec.secondaryBtn}`}>{activeDisplay.sampleTable}</span>
                          </div>
                        </div>
                      </div>
                    </div>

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

        {/* 3-STEP ORDERING PROCESS + PRICING */}
        <section id="pricing" className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 rounded-2xl bg-white border border-[#E6E0D4] space-y-2">
              <div className="text-xs font-serif italic text-[#5E6B5C]">1. Enquire</div>
              <h3 className="font-serif font-bold text-lg text-[#181615]">Enquire on WhatsApp</h3>
              <p className="text-xs text-[#6B645B] leading-relaxed">
                Share your wedding date, chosen edition, and ceremony details directly on WhatsApp.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[#E6E0D4] space-y-2">
              <div className="text-xs font-serif italic text-[#5E6B5C]">2. Preview</div>
              <h3 className="font-serif font-bold text-lg text-[#181615]">Approve your preview</h3>
              <p className="text-xs text-[#6B645B] leading-relaxed">
                Review your live opening, Nekath schedule, map pin, and guest table setup before sharing.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[#E6E0D4] space-y-2">
              <div className="text-xs font-serif italic text-[#5E6B5C]">3. Share</div>
              <h3 className="font-serif font-bold text-lg text-[#181615]">Share your private invite link</h3>
              <p className="text-xs text-[#6B645B] leading-relaxed">
                Send one unlisted, ad-free link so guests can confirm RSVP and find their table privately.
              </p>
            </div>
          </div>

          {/* Clean Pricing Card */}
          <div className="rounded-3xl border border-[#DFD8CA] bg-white p-7 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 space-y-3 text-center md:text-left">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#5E6B5C]">
                  Simple Pricing
                </span>
                <div className="text-4xl sm:text-5xl font-serif font-bold text-[#181615]">
                  LKR 5,000
                </div>
                <p className="text-xs text-[#6B645B]">
                  Flat fee for up to 100 guest entries (+5,000 per extra 100).
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-2.5">
                  <a
                    href={WEDDINGS_WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackCustomEvent('weddings_whatsapp_clicked', {
                        path: '/weddings',
                        channel: 'whatsapp_reserve',
                      })
                    }
                    className="inline-block px-7 py-3 rounded-full bg-[#24201C] hover:bg-[#12100E] text-[#FAF8F4] text-xs font-semibold uppercase tracking-[0.16em] transition whitespace-nowrap"
                  >
                    Reserve Your Date
                  </a>
                  <a
                    href={WEDDINGS_WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackCustomEvent('weddings_whatsapp_clicked', {
                        path: '/weddings',
                        channel: 'whatsapp_pricing',
                      })
                    }
                    className="inline-block px-7 py-3 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white text-xs font-semibold uppercase tracking-[0.16em] transition whitespace-nowrap"
                  >
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>

              <div className="md:col-span-7 md:border-l border-[#E6E0D4] md:pl-8">
                <ul className="space-y-3 text-xs sm:text-sm text-[#433E38]">
                  {SUITE_INCLUSIONS.map((item) => (
                    <li key={item} className="flex items-baseline gap-3">
                      <span className="font-serif text-[#A6834D] shrink-0">&mdash;</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* COMPACT FAQ */}
        <section id="faq" className="bg-[#F1EDE5] border-t border-[#E6E0D4] py-14 sm:py-16">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
            <h2 className="text-2xl font-serif font-bold text-[#181615] text-center">
              Quick Questions
            </h2>
            <div className="divide-y divide-[#DFD8CA] border-y border-[#DFD8CA]">
              {SRI_LANKA_FAQS.map((item) => (
                <details key={item.q} className="group">
                  <summary className="min-h-[44px] py-3.5 flex items-center justify-between gap-4 text-sm font-serif font-semibold text-[#181615] cursor-pointer list-none">
                    <span>{item.q}</span>
                    <span className="text-[#6B645B] group-open:rotate-45 transition-transform text-lg leading-none">+</span>
                  </summary>
                  <p className="text-xs sm:text-sm text-[#5C564E] leading-relaxed pb-3.5 pr-6">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Standalone Footer */}
      <footer className="bg-[#F9F7F3] text-[#5C564E] border-t border-[#E6E0D4] py-8 px-5 sm:px-8 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-md overflow-hidden bg-[#181615] inline-flex items-center justify-center shrink-0 border border-[#DFD8CA]">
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
            <a href="/weddings#editions" onClick={(e) => scrollToSection(e, 'editions')} className="hover:text-[#181615] transition">
              Editions
            </a>
            <a href="/weddings#preview" onClick={(e) => scrollToSection(e, 'preview')} className="hover:text-[#181615] transition">
              Preview
            </a>
            <a href="/weddings#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="hover:text-[#181615] transition">
              Pricing
            </a>
            <a href="mailto:hello@preciouswishes.com" className="text-[#24201C] font-medium hover:underline">
              hello@preciouswishes.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
