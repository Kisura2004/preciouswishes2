import React, { useEffect, useState } from 'react';
import { Check, MapPin, RotateCcw, ShieldCheck, Sparkles, Users } from 'lucide-react';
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
    ogImage: 'https://preciouswishes.com/assets/weddings/kandyan-couple-cartoon.webp',
    ogImageWidth: 1200,
    ogImageHeight: 896,
    ogImageType: 'image/webp',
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
    <div className="min-h-screen bg-[#FAF8F4] text-[#1D1B18] font-sans flex flex-col overflow-x-clip">
      {/* Clean Sticky Masthead */}
      <header className="sticky top-0 z-30 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-[#E5DEC9]">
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
            <PreciousWeddingsWordmark variant="light" className="text-xl sm:text-[23px]" />
          </a>

          <nav aria-label="Weddings Navigation" className="flex items-center gap-5 sm:gap-7 text-xs font-medium text-[#575046]">
            <a href="/weddings#editions" onClick={(e) => scrollToSection(e, 'editions')} className="hidden sm:inline hover:text-[#1D1B18] transition">
              Editions
            </a>
            <a href="/weddings#preview" onClick={(e) => scrollToSection(e, 'preview')} className="hidden sm:inline hover:text-[#1D1B18] transition">
              Live Preview
            </a>
            <a href="/weddings#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="hover:text-[#1D1B18] transition">
              Pricing
            </a>
            <a
              href="mailto:hello@preciouswishes.com?subject=Wedding%20Stationery%20Booking"
              className="px-4 py-2 rounded-full bg-[#5A1221] hover:bg-[#420C17] text-[#FFFDF8] text-xs font-semibold tracking-wide transition shadow-xs"
            >
              Book Now
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* PINTEREST EDITORIAL SPLIT HERO */}
        <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-7 pb-12 sm:pt-14 sm:pb-20 border-b border-[#E5DEC9]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            {/* Left Copy */}
            <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F4ECE0] border border-[#DFD2B8] text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6D1829]">
                <Sparkles size={12} className="text-[#B6893B]" />
                <span>Sri Lankan Wedding Atelier</span>
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[54px] font-serif font-bold tracking-tight text-[#1D1B18] leading-[1.08]">
                Timeless Digital Wedding Invitations
              </h1>

              <p className="text-sm sm:text-base text-[#575046] leading-relaxed max-w-xl mx-auto lg:mx-0">
                Cultural 3D openings, Nekath timings, Google Maps, and private guest table RSVPs crafted into one effortless link for your guests.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
                <a
                  href="/weddings#preview"
                  onClick={(e) => scrollToSection(e, 'preview')}
                  className="px-6 py-3.5 sm:py-3 rounded-full bg-[#5A1221] hover:bg-[#420C17] text-[#FFFDF8] text-xs font-semibold uppercase tracking-[0.14em] transition shadow-sm text-center"
                >
                  Try Live Opening
                </a>
                <a
                  href="/weddings#pricing"
                  onClick={(e) => scrollToSection(e, 'pricing')}
                  className="px-6 py-3.5 sm:py-3 rounded-full bg-white hover:bg-[#F6F1E6] text-[#1D1B18] border border-[#D8CEBC] text-xs font-semibold uppercase tracking-[0.14em] transition text-center"
                >
                  LKR 5,000 Flat
                </a>
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-5 text-xs text-[#6A6054]">
                <span className="inline-flex items-center gap-1.5">
                  <Users size={14} className="text-[#8B6B2E]" />
                  <span>100 Guest Entries</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin size={14} className="text-[#8B6B2E]" />
                  <span>Venue Maps &amp; Nekath</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck size={14} className="text-[#8B6B2E]" />
                  <span>Private &amp; Ad-Free</span>
                </span>
              </div>
            </div>

            {/* Right Joyful Couple Illustration Frame */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl bg-[#F5EFE2] border border-[#DFD2B8] p-3 sm:p-4 shadow-[0_24px_60px_-24px_rgba(40,28,16,0.22)]">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#FAF6EA]">
                  {THEME_ORDER.map((themeKey, idx) => {
                    const disp = EDITION_DISPLAY[themeKey];
                    const isActive = idx === heroIndex;
                    return (
                      <img
                        key={themeKey}
                        src={disp.imageSrc}
                        alt={disp.imageAlt}
                        width={1200}
                        height={896}
                        loading={idx === 0 ? 'eager' : 'lazy'}
                        decoding="async"
                        className={`absolute inset-0 w-full h-full object-contain transition-opacity duration-700 animate-wedding-float ${
                          isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
                        }`}
                        draggable={false}
                      />
                    );
                  })}

                  {/* Minimal Pinterest Pill Caption */}
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 px-3.5 py-2 rounded-full bg-white/90 backdrop-blur-md border border-[#E5DEC9] text-xs shadow-xs">
                    <span className="font-serif font-semibold text-[#1D1B18]">
                      {heroDisplay.sampleCouple}
                    </span>
                    <span className="text-[11px] text-[#7D5211] font-medium">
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
                      className="p-2 cursor-pointer flex items-center justify-center"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all ${
                          idx === heroIndex ? 'w-6 bg-[#5A1221]' : 'w-1.5 bg-[#D4C8B4] hover:bg-[#8B6B2E]'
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
        <section id="editions" className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-20 border-b border-[#E5DEC9]">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7D5211]">
                The Collection
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1B18] mt-1">
                Four Signature Editions
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#6A6054]">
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
                      ? 'border-[#5A1221] ring-2 ring-[#5A1221]/15 shadow-md'
                      : 'border-[#E5DEC9] hover:border-[#B6893B] hover:shadow-md'
                  }`}
                >
                  <div className="aspect-[4/3] bg-[#FAF6EA] overflow-hidden relative">
                    <img
                      src={disp.imageSrc}
                      alt={disp.imageAlt}
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-contain group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-serif font-bold text-base text-[#1D1B18]">
                        {disp.shortLabel}
                      </span>
                      {isSelected && (
                        <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#5A1221] text-white">
                          Active
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-[#6A6054]">{disp.tagline}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* INTERACTIVE LIVE 3D GATE PREVIEW */}
        <section id="preview" className="bg-[#F4EFE4] border-b border-[#E5DEC9] py-16 sm:py-20">
          <div className="max-w-6xl mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Controls */}
              <div className="lg:col-span-5 space-y-5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#7D5211]">
                  Interactive Preview
                </span>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#1D1B18]">
                  {activeTheme.name}
                </h2>
                <p className="text-sm text-[#575046] leading-relaxed">
                  {activeTheme.traditionNote}
                </p>

                <div className="space-y-2 pt-1">
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-[#1D1B18] block">
                    Opening Cover Style
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => handleTogglePreviewCoverMode('pattern')}
                      className={`px-4 py-2 rounded-full text-xs font-medium border transition cursor-pointer ${
                        previewCoverMode === 'pattern'
                          ? 'bg-[#1D1B18] text-white border-[#1D1B18]'
                          : 'bg-white text-[#4F473D] border-[#D8CEBC] hover:border-[#1D1B18]'
                      }`}
                    >
                      Sri Lankan Pattern
                    </button>
                    <button
                      type="button"
                      onClick={() => handleTogglePreviewCoverMode('image')}
                      className={`px-4 py-2 rounded-full text-xs font-medium border transition cursor-pointer ${
                        previewCoverMode === 'image'
                          ? 'bg-[#1D1B18] text-white border-[#1D1B18]'
                          : 'bg-white text-[#4F473D] border-[#D8CEBC] hover:border-[#1D1B18]'
                      }`}
                    >
                      Custom Portrait
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Interactive Preview Card */}
              <div className="lg:col-span-7">
                <div className="rounded-3xl border border-[#DFD2B8] bg-[#FAF8F4] shadow-lg overflow-hidden">
                  <div className="px-4 py-2.5 bg-white border-b border-[#E5DEC9] flex items-center justify-between text-[11px]">
                    <span className="text-[#6A6054] font-medium">
                      {activeDisplay.sampleCouple} · {activeDisplay.shortLabel}
                    </span>
                    {previewOpened ? (
                      <button
                        type="button"
                        onClick={() => {
                          setPreviewOpened(false);
                          setPreviewKey((k) => k + 1);
                        }}
                        className="inline-flex items-center gap-1 font-semibold text-[#5A1221] hover:underline cursor-pointer"
                      >
                        <RotateCcw size={11} />
                        <span>Replay</span>
                      </button>
                    ) : (
                      <span className="text-[#8B6B2E] font-medium">Tap button inside card</span>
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

        {/* SIMPLE 3-STEP EXPERIENCE + CONCISE PRICING */}
        <section id="pricing" className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="p-6 rounded-2xl bg-white border border-[#E5DEC9] space-y-2">
              <div className="text-xs font-serif italic text-[#8B6B2E]">01. Arrival</div>
              <h3 className="font-serif font-bold text-lg text-[#1D1B18]">3D Cultural Opening</h3>
              <p className="text-xs text-[#6A6054] leading-relaxed">
                Starts fast with a Sandakada Pahana or Pahana pattern, or a custom couple photo.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[#E5DEC9] space-y-2">
              <div className="text-xs font-serif italic text-[#8B6B2E]">02. Details</div>
              <h3 className="font-serif font-bold text-lg text-[#1D1B18]">Nekath &amp; Venue Map</h3>
              <p className="text-xs text-[#6A6054] leading-relaxed">
                Poruwa &amp; Homecoming timings with embedded Google Maps and calendar saving.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white border border-[#E5DEC9] space-y-2">
              <div className="text-xs font-serif italic text-[#8B6B2E]">03. Guests</div>
              <h3 className="font-serif font-bold text-lg text-[#1D1B18]">Private Table RSVP</h3>
              <p className="text-xs text-[#6A6054] leading-relaxed">
                Guests search their own name to see only their table, seat count, and RSVP form.
              </p>
            </div>
          </div>

          {/* Clean Pricing Card */}
          <div className="rounded-3xl border border-[#B6893B]/60 bg-[#FFFDF8] p-7 sm:p-10 shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
              <div className="md:col-span-5 space-y-3 text-center md:text-left">
                <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#6D1829]">
                  Simple Pricing
                </span>
                <div className="text-4xl sm:text-5xl font-serif font-bold text-[#1D1B18]">
                  LKR 5,000
                </div>
                <p className="text-xs text-[#6A6054]">
                  Flat fee for up to 100 guest entries (+5,000 per extra 100).
                </p>
                <div className="pt-2">
                  <a
                    href="mailto:hello@preciouswishes.com?subject=Wedding%20Stationery%20Booking%20(5%2C000%20%2F%20100%20Entries)"
                    className="inline-block px-7 py-3 rounded-full bg-[#5A1221] hover:bg-[#420C17] text-[#FFFDF8] text-xs font-semibold uppercase tracking-[0.16em] transition"
                  >
                    Reserve Your Date
                  </a>
                </div>
              </div>

              <div className="md:col-span-7 md:border-l border-[#E5DEC9] md:pl-8">
                <ul className="space-y-3 text-xs sm:text-sm text-[#3F382F]">
                  {SUITE_INCLUSIONS.map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <span className="w-5 h-5 rounded-full bg-[#F4ECE0] text-[#5A1221] flex items-center justify-center shrink-0">
                        <Check size={12} />
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* COMPACT FAQ */}
        <section id="faq" className="bg-[#F4EFE4] border-t border-[#E5DEC9] py-14 sm:py-16">
          <div className="max-w-3xl mx-auto px-5 sm:px-8 space-y-6">
            <h2 className="text-2xl font-serif font-bold text-[#1D1B18] text-center">
              Quick Questions
            </h2>
            <div className="divide-y divide-[#DFD7C8] border-y border-[#DFD7C8]">
              {SRI_LANKA_FAQS.map((item) => (
                <details key={item.q} className="group py-3.5">
                  <summary className="flex items-center justify-between gap-4 text-sm font-serif font-semibold text-[#1D1B18] cursor-pointer list-none">
                    <span>{item.q}</span>
                    <span className="text-[#7B6E5C] group-open:rotate-45 transition-transform text-lg leading-none">+</span>
                  </summary>
                  <p className="text-xs sm:text-sm text-[#534C42] leading-relaxed pt-2.5 pr-6">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Clean Standalone Footer */}
      <footer className="bg-[#FAF8F4] text-[#575046] border-t border-[#E5DEC9] py-8 px-5 sm:px-8 text-xs">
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
            <a href="/weddings#editions" onClick={(e) => scrollToSection(e, 'editions')} className="hover:text-[#1D1B18] transition">
              Editions
            </a>
            <a href="/weddings#preview" onClick={(e) => scrollToSection(e, 'preview')} className="hover:text-[#1D1B18] transition">
              Preview
            </a>
            <a href="/weddings#pricing" onClick={(e) => scrollToSection(e, 'pricing')} className="hover:text-[#1D1B18] transition">
              Pricing
            </a>
            <a href="mailto:hello@preciouswishes.com" className="text-[#5A1221] font-medium hover:underline">
              hello@preciouswishes.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
