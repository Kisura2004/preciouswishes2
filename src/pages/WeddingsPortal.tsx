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
  'Hi PreciousWeddings! I would like to enquire about a digital wedding invitation package (LKR 5,000 for up to 100 guests).'
)}`;

interface EditionDisplay {
  fullName: string;
  shortLabel: string;
  tagline: string;
  imageSrc: string;
  imageAlt: string;
  previewImageSrc: string;
  sampleCouple: string;
  sampleDate: string;
  sampleVenue: string;
  sampleNote: string;
  sampleTable: string;
}

const EDITION_DISPLAY: Record<string, EditionDisplay> = {
  kandyan: {
    fullName: 'Kandyan Heritage',
    shortLabel: 'Kandyan',
    tagline: 'Poruwa Nekath & Crimson Gold',
    imageSrc: '/assets/weddings/edition-kandyan-stationery.webp',
    imageAlt: 'Kandyan Heritage wedding stationery suite with deep crimson and antique gold trim',
    previewImageSrc: '/assets/weddings/edition-kandyan-stationery.webp',
    sampleCouple: 'Kasun & Dilhani',
    sampleDate: 'Subha Nekath • 9:18 AM',
    sampleVenue: 'The Grand Ballroom, Kandy',
    sampleNote: 'Together with our families, we joyfully invite you to celebrate our Poruwa ceremony and evening banquet.',
    sampleTable: 'Table 04 · Nilame Pavilion',
  },
  traditional: {
    fullName: 'Traditional Classic',
    shortLabel: 'Traditional',
    tagline: 'Karthu Pahana & Homecoming',
    imageSrc: '/assets/weddings/edition-traditional-stationery.webp',
    imageAlt: 'Traditional Classic wedding stationery suite on warm ivory parchment with oil lamp motif',
    previewImageSrc: '/assets/weddings/edition-traditional-stationery.webp',
    sampleCouple: 'Nuwan & Tharushi',
    sampleDate: '8:45 AM Poruwa • Homecoming',
    sampleVenue: 'Cinnamon Courtyard, Colombo',
    sampleNote: 'With blessings of both families, join us for the sacred oil lamp lighting and Gedara Yaama celebrations.',
    sampleTable: 'Table 07 · Heritage Hall',
  },
  western: {
    fullName: 'Western Elegance',
    shortLabel: 'Western',
    tagline: 'Botanical Ivory & Garden Vows',
    imageSrc: '/assets/weddings/edition-western-stationery.webp',
    imageAlt: 'Western Elegance wedding stationery suite with white botanical vellum and olive crest',
    previewImageSrc: '/assets/weddings/edition-western-stationery.webp',
    sampleCouple: 'Shehan & Natalie',
    sampleDate: '5:00 PM Garden Vows',
    sampleVenue: 'Galle Face Terrace, Colombo',
    sampleNote: 'Request the honour of your presence for our coastal garden vows and candlelit dinner by the sea.',
    sampleTable: 'Table 12 · Terrace Lawn',
  },
  military: {
    fullName: 'Military Honour',
    shortLabel: 'Military',
    tagline: 'Guard of Honour & Sabre Arch',
    imageSrc: '/assets/weddings/edition-military-stationery.webp',
    imageAlt: 'Military Honour wedding stationery suite in midnight navy with gold regimental trim',
    previewImageSrc: '/assets/weddings/edition-military-stationery.webp',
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
    a: 'LKR 5,000 covers up to 100 guests, including your unlisted couple URL, 3D opening, ceremony schedule, and Google Map. For more than 100 guests, we agree the price with you on WhatsApp.',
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
        image: 'https://preciouswishes.com/assets/weddings/edition-kandyan-stationery.webp',
        description: 'Deep crimson velvet, antique gold hairlines, Liya Wela lotus crest, and Poruwa Nekath timing.',
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'Traditional Classic',
        image: 'https://preciouswishes.com/assets/weddings/edition-traditional-stationery.webp',
        description: 'Sandalwood ivory parchment, Karthu Pahana brass oil lamp motif, and Gedara Yaama Homecoming itinerary.',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Western Elegance',
        image: 'https://preciouswishes.com/assets/weddings/edition-western-stationery.webp',
        description: 'Cotton vellum stationery, white rose and olive crest, and cathedral or garden cocktail itinerary.',
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: 'Military Honour',
        image: 'https://preciouswishes.com/assets/weddings/edition-military-stationery.webp',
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

  useEffect(() => {
    (window as any).__PW_DISABLE_ADSENSE__ = true;
    try {
      sessionStorage.setItem('pw_wedding_origin', '1');
    } catch {
      // ignore
    }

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
      'Digital wedding invitations for Kandyan, Traditional, Western & Military weddings in Sri Lanka. Private table RSVP & map—LKR 5,000 for up to 100 guests (more than 100 is negotiable).',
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

  return (
    <div className="min-h-screen bg-[#F7F3EC] text-[#1F1B18] font-sans flex flex-col overflow-x-clip">
      {/* Standalone Editorial Masthead */}
      <header className="sticky top-0 z-30 bg-[#F7F3EC]/95 backdrop-blur-sm border-b border-[#DDD5C7]">
        <div className="max-w-6xl mx-auto px-3 sm:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
          <a
            href="/weddings#top"
            onClick={(e) => scrollToSection(e, 'top')}
            aria-label="PreciousWeddings Home"
            className="flex items-center gap-2 sm:gap-3 shrink-0 min-w-0"
          >
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-[2px] overflow-hidden bg-[#1F1B18] inline-flex items-center justify-center shrink-0 border border-[#DDD5C7]">
              <img
                src="/favicon.png"
                alt="PreciousWeddings logo"
                width={32}
                height={32}
                className="w-full h-full object-cover scale-[1.37]"
              />
            </span>
            <PreciousWeddingsWordmark variant="light" className="text-[17px] sm:text-[23px]" />
          </a>

          <nav aria-label="Weddings Navigation" className="flex items-center gap-2.5 sm:gap-7 text-[11px] sm:text-[12px] uppercase tracking-[0.1em] sm:tracking-[0.12em] font-medium text-[#5C564E] shrink-0">
            <a href="/weddings#editions" onClick={(e) => scrollToSection(e, 'editions')} className="hover:text-[#1F1B18] transition whitespace-nowrap py-2">
              Editions
            </a>
            <a href="/weddings#preview" onClick={(e) => scrollToSection(e, 'preview')} className="hidden sm:inline hover:text-[#1F1B18] transition whitespace-nowrap">
              Preview
            </a>
            <a href="/weddings#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="hidden sm:inline hover:text-[#1F1B18] transition whitespace-nowrap">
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
              className="min-h-[38px] sm:min-h-[40px] px-2.5 sm:px-4 py-2 inline-flex items-center justify-center rounded-[2px] bg-[#25D366] hover:bg-[#20bd5a] text-white text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.08em] sm:tracking-[0.12em] transition whitespace-nowrap shrink-0"
            >
              Book Now
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* EDITORIAL SPLIT HERO (Copy first on mobile, single static suite image right) */}
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-[72px] sm:py-[112px] border-b border-[#DDD5C7]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5C564E]">
                Sri Lankan Wedding Invitations
              </div>

              <h1 className="text-[38px] sm:text-[52px] lg:text-[64px] font-serif font-normal tracking-[-0.01em] text-[#1F1B18] leading-[1.05]">
                Digital Wedding Invitations for Sri Lankan Ceremonies
              </h1>

              <p className="text-[17px] text-[#5C564E] leading-[1.65] max-w-xl">
                One private link with your chosen edition opening, Nekath schedule, Google Map directions, and name-only guest table RSVP.
              </p>

              <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-4 pt-2">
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
                  className="min-h-[48px] px-4 py-2.5 rounded-[2px] bg-[#25D366] hover:bg-[#20bd5a] text-white text-[12px] font-semibold uppercase tracking-[0.12em] transition inline-flex items-center justify-center whitespace-nowrap"
                >
                  WhatsApp Enquiry
                </a>
                <a
                  href="/weddings#preview"
                  onClick={(e) => scrollToSection(e, 'preview')}
                  className="min-h-[48px] px-1 py-2.5 inline-flex items-center justify-center text-[12px] font-semibold uppercase tracking-[0.12em] text-[#1F1B18] underline underline-offset-4 decoration-1 decoration-[#1F1B18]/70 hover:text-[#5A1221] hover:decoration-[#5A1221] transition whitespace-nowrap"
                >
                  Try Live Opening
                </a>
              </div>

              <div className="pt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#5C564E]">
                <a
                  href="/weddings#pricing"
                  onClick={(e) => scrollToSection(e, 'pricing')}
                  className="uppercase tracking-[0.12em] font-medium text-[#1F1B18] hover:text-[#5A1221] underline underline-offset-4 decoration-1 decoration-[#9A7B45] transition whitespace-nowrap"
                >
                  LKR 5,000 · Up to 100 Guests
                </a>
                <span aria-hidden="true" className="text-[#9A7B45]">·</span>
                <span>Venue Maps &amp; Nekath</span>
                <span aria-hidden="true" className="text-[#9A7B45]">·</span>
                <span>Private &amp; Ad-Free</span>
              </div>
            </div>

            {/* Single Static Hero Suite Frame */}
            <div className="lg:col-span-6">
              <div className="border border-[#DDD5C7] bg-[#F7F3EC] p-3">
                <div className="relative aspect-square overflow-hidden bg-[#EFE9DF]">
                  <img
                    src="/assets/weddings/weddings-hero-kandyan-suite.webp"
                    srcSet="/assets/weddings/weddings-hero-kandyan-suite-480w.webp 480w, /assets/weddings/weddings-hero-kandyan-suite-800w.webp 800w, /assets/weddings/weddings-hero-kandyan-suite.webp 1200w"
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 80vw, 540px"
                    alt="PreciousWeddings Kandyan invitation suite with envelope, wax seal and digital invite on a phone"
                    width={1200}
                    height={1200}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="w-full h-full object-cover"
                    draggable={false}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOUR CEREMONY EDITIONS */}
        <section id="editions" className="max-w-6xl mx-auto px-5 sm:px-8 py-[72px] sm:py-[112px] border-b border-[#DDD5C7]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
            <div className="space-y-6">
              <span className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5C564E]">
                Editions
              </span>
              <h2 className="text-[30px] sm:text-[40px] font-serif font-normal text-[#1F1B18] leading-[1.15] tracking-[-0.01em]">
                Four Ceremony Editions
              </h2>
            </div>
            <p className="text-[15px] text-[#5C564E] max-w-sm">
              Select any edition below to load its interactive opening in the preview.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {THEME_ORDER.map((themeKey) => {
              const disp = EDITION_DISPLAY[themeKey];
              const isSelected = selectedTheme === themeKey;
              return (
                <button
                  key={themeKey}
                  type="button"
                  onClick={() => {
                    handleSelectTheme(themeKey);
                    document.getElementById('preview')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className={`text-left bg-[#F7F3EC] border border-[#DDD5C7] transition-colors cursor-pointer ${
                    isSelected ? 'border-b-[#9A7B45] border-b' : 'hover:border-[#9A7B45]'
                  }`}
                >
                  <div className="aspect-[4/3] bg-[#EFE9DF] overflow-hidden border-b border-[#DDD5C7]">
                    <img
                      src={disp.imageSrc.replace(/\.webp$/, '-480w.webp')}
                      srcSet={`${disp.imageSrc.replace(/\.webp$/, '-480w.webp')} 480w, ${disp.imageSrc} 800w`}
                      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 44vw, 260px"
                      alt={disp.imageAlt}
                      width={800}
                      height={600}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className={`p-5 space-y-2 border-b-2 ${isSelected ? 'border-[#9A7B45]' : 'border-transparent'}`}>
                    <span className="block font-serif font-semibold text-[22px] leading-snug text-[#1F1B18]">
                      {disp.fullName}
                    </span>
                    <p className="text-[14px] text-[#5C564E] leading-relaxed">{disp.tagline}</p>
                    <span className="inline-block pt-1 text-[11px] uppercase tracking-[0.14em] font-medium text-[#1F1B18] underline underline-offset-4 decoration-1 decoration-[#9A7B45]">
                      View live sample
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* INTERACTIVE LIVE 3D GATE PREVIEW */}
        <section id="preview" className="scroll-mt-16 bg-[#EFE9DF] border-b border-[#DDD5C7] py-[72px] sm:py-[112px]">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              <div className="lg:col-span-5 space-y-6">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5C564E]">
                  Interactive Preview
                </span>
                <h2 className="text-[30px] sm:text-[40px] font-serif font-normal text-[#1F1B18] leading-[1.15] tracking-[-0.01em]">
                  {activeTheme.name}
                </h2>
                <p className="text-[17px] text-[#5C564E] leading-[1.65]">
                  {activeTheme.traditionNote}
                </p>

                <div className="space-y-3 pt-2">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5C564E] block">
                    Opening Cover Style
                  </span>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => handleTogglePreviewCoverMode('pattern')}
                      className={`min-h-[48px] px-4 py-2.5 rounded-[2px] text-[12px] uppercase tracking-[0.12em] font-semibold border transition cursor-pointer whitespace-nowrap ${
                        previewCoverMode === 'pattern'
                          ? 'bg-[#1F1B18] text-[#F7F3EC] border-[#1F1B18]'
                          : 'bg-[#F7F3EC] text-[#5C564E] border-[#DDD5C7] hover:border-[#1F1B18]'
                      }`}
                    >
                      Sri Lankan Pattern
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTogglePreviewCoverMode('image')}
                      className={`min-h-[48px] px-4 py-2.5 rounded-[2px] text-[12px] uppercase tracking-[0.12em] font-semibold border transition cursor-pointer whitespace-nowrap ${
                        previewCoverMode === 'image'
                          ? 'bg-[#1F1B18] text-[#F7F3EC] border-[#1F1B18]'
                          : 'bg-[#F7F3EC] text-[#5C564E] border-[#DDD5C7] hover:border-[#1F1B18]'
                      }`}
                    >
                      Custom Portrait
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Interactive Preview Frame */}
              <div className="lg:col-span-7">
                <div className="border border-[#DDD5C7] bg-[#F7F3EC] overflow-hidden">
                  <div className="px-4 py-3 bg-[#F7F3EC] border-b border-[#DDD5C7] flex items-center justify-between text-[12px]">
                    <span className="text-[#5C564E] font-medium">
                      {activeDisplay.sampleCouple} · {activeDisplay.shortLabel}
                    </span>
                    {previewOpened ? (
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewOpened(false);
                          setPreviewKey((k) => k + 1);
                        }}
                        className="font-semibold text-[#1F1B18] underline underline-offset-4 decoration-1 cursor-pointer"
                      >
                        Replay Opening
                      </button>
                    ) : (
                      <span className="text-[#5C564E] font-medium">Tap button inside card</span>
                    )}
                  </div>

                  <div className="relative min-h-[360px] sm:min-h-[430px] overflow-hidden">
                    {/* Revealed Stationery Sheet */}
                    <div style={getPatternCssStyle(activeSpec)} className="absolute inset-0 flex items-center justify-center p-4 sm:p-6">
                      <div className={`relative w-full max-w-md ${activeSpec.paperBg} border ${activeSpec.paperBorder} p-2.5`}>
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
                          <h3 className={`text-2xl font-serif font-normal ${activeSpec.headingText}`}>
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
                          coverImageUrl={previewCoverMode === 'image' ? activeDisplay.previewImageSrc : ''}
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

        {/* 3-STEP PROCESS + PRICING */}
        <section id="pricing" className="max-w-6xl mx-auto px-5 sm:px-8 py-[72px] sm:py-[112px] space-y-16">
          <div className="grid grid-cols-1 md:grid-cols-3 border-y border-[#DDD5C7] divide-y md:divide-y-0 md:divide-x divide-[#DDD5C7]">
            <div className="py-8 md:px-8 md:first:pl-0 space-y-3 text-left">
              <div className="text-[28px] font-serif italic font-normal text-[#5A1221] leading-none">01</div>
              <h3 className="font-serif font-semibold text-[22px] text-[#1F1B18]">Enquire on WhatsApp</h3>
              <p className="text-[15px] text-[#5C564E] leading-[1.65]">
                Share your wedding date, chosen edition, and ceremony details directly on WhatsApp.
              </p>
            </div>
            <div className="py-8 md:px-8 space-y-3 text-left">
              <div className="text-[28px] font-serif italic font-normal text-[#5A1221] leading-none">02</div>
              <h3 className="font-serif font-semibold text-[22px] text-[#1F1B18]">Approve your preview</h3>
              <p className="text-[15px] text-[#5C564E] leading-[1.65]">
                Review your live opening, Nekath schedule, map pin, and guest table setup before sharing.
              </p>
            </div>
            <div className="py-8 md:px-8 md:last:pr-0 space-y-3 text-left">
              <div className="text-[28px] font-serif italic font-normal text-[#5A1221] leading-none">03</div>
              <h3 className="font-serif font-semibold text-[22px] text-[#1F1B18]">Share your private invite link</h3>
              <p className="text-[15px] text-[#5C564E] leading-[1.65]">
                Send one unlisted, ad-free link so guests can confirm RSVP and find their table privately.
              </p>
            </div>
          </div>

          {/* Editorial Pricing Panel */}
          <div className="border border-[#DDD5C7] bg-[#F7F3EC] p-7 sm:p-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
              <div className="md:col-span-6 space-y-5 text-left">
                <span className="block text-[11px] font-semibold uppercase tracking-[0.24em] text-[#5C564E]">
                  Pricing
                </span>
                <div className="text-[44px] sm:text-[56px] font-serif font-normal text-[#1F1B18] leading-none tracking-[-0.01em]">
                  LKR 5,000
                </div>
                <p className="text-[17px] text-[#5C564E] leading-[1.65]">
                  One price for up to 100 guests. More than 100? Message us on WhatsApp and we&apos;ll agree a price.
                </p>
                <div className="pt-2 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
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
                    className="min-h-[48px] px-4 py-2.5 rounded-[2px] bg-[#25D366] hover:bg-[#20bd5a] text-white text-[12px] font-semibold uppercase tracking-[0.12em] transition inline-flex items-center justify-center whitespace-nowrap"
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
                    className="min-h-[48px] px-4 py-2.5 rounded-[2px] bg-transparent border-2 border-[#25D366] text-[#1A8D48] hover:bg-[#25D366] hover:text-white text-[12px] font-semibold uppercase tracking-[0.12em] transition inline-flex items-center justify-center whitespace-nowrap"
                  >
                    WhatsApp Enquiry
                  </a>
                </div>
              </div>

              <div className="md:col-span-6 md:border-l border-[#DDD5C7] md:pl-10">
                <ul className="space-y-4 text-[16px] text-[#1F1B18] leading-relaxed">
                  {SUITE_INCLUSIONS.map((item) => (
                    <li key={item} className="flex items-center gap-4">
                      <span aria-hidden="true" className="w-4 h-px bg-[#9A7B45] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* RULED FAQ */}
        <section id="faq" className="bg-[#EFE9DF] border-t border-[#DDD5C7] py-[72px] sm:py-[112px]">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6 text-left">
            <h2 className="text-[30px] sm:text-[40px] font-serif font-normal text-[#1F1B18] leading-[1.15] tracking-[-0.01em]">
              Quick Questions
            </h2>
            <div className="divide-y divide-[#DDD5C7] border-y border-[#DDD5C7]">
              {SRI_LANKA_FAQS.map((item) => (
                <details key={item.q} className="group">
                  <summary className="min-h-[48px] py-4 flex items-center justify-between gap-4 text-[20px] font-serif font-semibold text-[#1F1B18] cursor-pointer list-none text-left">
                    <span>{item.q}</span>
                    <span className="text-[#5C564E] group-open:rotate-45 transition-transform text-xl leading-none shrink-0">+</span>
                  </summary>
                  <p className="text-[16px] text-[#5C564E] leading-[1.65] pb-5 pr-6 text-left">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Standalone Footer */}
      <footer className="bg-[#F7F3EC] text-[#5C564E] border-t border-[#DDD5C7] py-10 px-5 sm:px-8 text-[12px]">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-[2px] overflow-hidden bg-[#1F1B18] inline-flex items-center justify-center shrink-0 border border-[#DDD5C7]">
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
          <div className="flex flex-wrap items-center justify-center gap-6 uppercase tracking-[0.12em]">
            <a href="/weddings#editions" onClick={(e) => scrollToSection(e, 'editions')} className="hover:text-[#1F1B18] transition">
              Editions
            </a>
            <a href="/weddings#preview" onClick={(e) => scrollToSection(e, 'preview')} className="hover:text-[#1F1B18] transition">
              Preview
            </a>
            <a href="/weddings#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="hover:text-[#1F1B18] transition">
              Pricing
            </a>
            <a href="mailto:hello@preciouswishes.com" className="normal-case tracking-normal text-[#1F1B18] font-medium hover:underline">
              hello@preciouswishes.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
