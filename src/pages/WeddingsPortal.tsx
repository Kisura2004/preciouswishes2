import React, { useEffect, useState } from 'react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { WEDDING_THEMES, WeddingDesignTheme } from '../lib/weddingTypes';

const THEME_ORDER: WeddingDesignTheme[] = ['kandyan', 'traditional', 'western', 'military'];
const SLIDE_THEMES: WeddingDesignTheme[] = [...THEME_ORDER, THEME_ORDER[0]];

interface EditionDisplay {
  shortLabel: string;
  imageSrc: string;
  imageAlt: string;
  eyebrow: string;
  heroTitle: string;
  heroMeta: string;
  captionBg: string;
  captionBorder: string;
  surfaceBg: string;
  borderClass: string;
  innerBorderClass: string;
  headingClass: string;
  accentClass: string;
  bodyClass: string;
  pillClass: string;
  swatchHexes: string[];
  sampleCouple: string;
  sampleDate: string;
  sampleVenue: string;
}

const EDITION_DISPLAY: Record<string, EditionDisplay> = {
  kandyan: {
    shortLabel: 'Kandyan',
    imageSrc: '/assets/weddings/kandyan-couple-cartoon.webp',
    imageAlt: 'Cartoon illustration of a Sri Lankan Kandyan wedding couple in Nilame and Osariya attire under a Poruwa arch',
    eyebrow: 'Up-Country Royal Court Tradition',
    heroTitle: 'Nilame & Osariya Poruwa Ceremony',
    heroMeta: 'Poruwa • Nekath • Magul Bera',
    captionBg: 'bg-[#5A1221]',
    captionBorder: 'border-[#D4AF6A]/45',
    surfaceBg: 'bg-[#5A1221]',
    borderClass: 'border-[#D4AF6A]/65',
    innerBorderClass: 'border-[#D4AF6A]/35',
    headingClass: 'text-[#FFF9EF]',
    accentClass: 'text-[#F0D594]',
    bodyClass: 'text-[#EBD8DC]',
    pillClass: 'bg-[#420C17] text-[#F0D594] border-[#D4AF6A]/45',
    swatchHexes: ['#5A1221', '#D4AF6A', '#FAF4EC'],
    sampleCouple: 'Kasun & Dilhani',
    sampleDate: 'Subha Nekath • 9:18 AM Poruwa Ascent',
    sampleVenue: 'The Grand Ballroom, Kandy',
  },
  traditional: {
    shortLabel: 'Traditional',
    imageSrc: '/assets/weddings/traditional-couple-cartoon.webp',
    imageAlt: 'Cartoon illustration of a Traditional Sri Lankan wedding couple beside a glowing brass Karthu Pahana oil lamp',
    eyebrow: 'Heritage Ceremony & Homecoming',
    heroTitle: 'Brass Oil Lamp & Family Blessings',
    heroMeta: 'Karthu Pahana • Kiribath • Gedara Yaama',
    captionBg: 'bg-[#7D5211]',
    captionBorder: 'border-[#E8CB83]/45',
    surfaceBg: 'bg-[#FBF6EA]',
    borderClass: 'border-[#B88635]/60',
    innerBorderClass: 'border-[#B88635]/30',
    headingClass: 'text-[#2A2218]',
    accentClass: 'text-[#8C5E14]',
    bodyClass: 'text-[#5C4E3E]',
    pillClass: 'bg-[#F2E7CF] text-[#7D5211] border-[#B88635]/40',
    swatchHexes: ['#FBF6EA', '#B88635', '#7D5211'],
    sampleCouple: 'Nuwan & Tharushi',
    sampleDate: 'Morning Poruwa • Gedara Yaama Homecoming',
    sampleVenue: 'Cinnamon Courtyard, Colombo',
  },
  western: {
    shortLabel: 'Western',
    imageSrc: '/assets/weddings/western-couple-cartoon.webp',
    imageAlt: 'Cartoon illustration of a Western elegance Sri Lankan wedding couple beneath a white rose and eucalyptus garden arch',
    eyebrow: 'Cathedral Aisle, Lawn & Reception',
    heroTitle: 'Vows Under White Roses & Greenery',
    heroMeta: 'Aisle Vows • Register • Cocktail Reception',
    captionBg: 'bg-[#2E382E]',
    captionBorder: 'border-[#C9D2C7]/40',
    surfaceBg: 'bg-white',
    borderClass: 'border-stone-300',
    innerBorderClass: 'border-stone-200',
    headingClass: 'text-stone-950',
    accentClass: 'text-[#4F5D4E]',
    bodyClass: 'text-stone-600',
    pillClass: 'bg-stone-100 text-stone-800 border-stone-300',
    swatchHexes: ['#FFFFFF', '#4F5D4E', '#1C1E1B'],
    sampleCouple: 'Shehan & Natalie',
    sampleDate: '5:00 PM Garden Vows • Dinner Under Stars',
    sampleVenue: 'Galle Face Terrace, Colombo',
  },
  military: {
    shortLabel: 'Military',
    imageSrc: '/assets/weddings/military-couple-cartoon.webp',
    imageAlt: 'Cartoon illustration of a Sri Lankan Military wedding couple passing beneath a ceremonial Officer Guard of Honour Sabre Arch',
    eyebrow: 'Commissioned Officer Sabre Arch',
    heroTitle: 'Guard of Honour & Crossed Sabres',
    heroMeta: 'Sabre Arch • Sword Cake Cut • Mess Toast',
    captionBg: 'bg-[#0C1829]',
    captionBorder: 'border-[#D4B062]/45',
    surfaceBg: 'bg-[#0C1829]',
    borderClass: 'border-[#D4B062]/60',
    innerBorderClass: 'border-[#D4B062]/30',
    headingClass: 'text-[#F5F1E8]',
    accentClass: 'text-[#E5C67E]',
    bodyClass: 'text-[#BAC7D8]',
    pillClass: 'bg-[#152742] text-[#E5C67E] border-[#D4B062]/40',
    swatchHexes: ['#0C1829', '#D4B062', '#F5F1E8'],
    sampleCouple: 'Capt. Ashan & Pavithra',
    sampleDate: 'Guard of Honour & Sabre Arch • 6:30 PM',
    sampleVenue: 'Galle Face Hotel Regency Hall',
  },
};

const SRI_LANKA_FAQS = [
  {
    q: 'How does the 5,000 pricing work?',
    a: 'Every bespoke wedding website is 5,000 as a single one-time fee covering up to 100 invited guest entries (families, couples, or individual guests), all ceremony schedules, Google Map directions, calendar saving, and private RSVP collection. Larger celebrations scale cleanly at 5,000 per additional 100 guest entries.',
  },
  {
    q: 'Can one invitation cover both Poruwa timings and Homecoming?',
    a: 'Yes. Each itinerary accommodates exact Nekath times, morning Poruwa rituals, Magul Bera arrivals, Sabre Arch entrances, cocktail hours, and Homecoming (Gedara Yaama) details cleanly in one private link.',
  },
  {
    q: 'How is our guest list kept strictly private?',
    a: 'Every couple receives an unlisted private address excluded from search engines and free from advertising. Rather than displaying a full spreadsheet, invited guests enter their own name to view only their reserved seats, assigned table number, and RSVP form.',
  },
  {
    q: 'Do elderly relatives or overseas guests need an app?',
    a: 'Never. Your invitation opens cleanly inside WhatsApp, Safari, or Chrome on any phone or desktop, with one-tap Save to Calendar and live Google Map directions.',
  },
];

const SUITE_INCLUSIONS = [
  'Up to 100 guest entries imported from your seating chart',
  'Private couple link — unlisted and completely ad-free',
  'Kandyan, Traditional, Western, or Military design edition',
  'Ceremony timeline, Google Map directions & Save to Calendar',
  'Private Table Finder, attendance RSVP & dietary notes',
];

function scrollToSection(e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) {
  e.preventDefault();
  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

export default function WeddingsPortal() {
  const [selectedTheme, setSelectedTheme] = useState<WeddingDesignTheme>('kandyan');
  const [slideIndex, setSlideIndex] = useState(0);
  const [slideTransition, setSlideTransition] = useState(true);
  const [introVisible, setIntroVisible] = useState(true);
  const [introFading, setIntroFading] = useState(false);

  useEffect(() => {
    (window as any).__PW_DISABLE_ADSENSE__ = true;
    try {
      sessionStorage.setItem('pw_wedding_origin', '1');
    } catch {
      // ignore
    }

    let minElapsed = false;
    let imgReady = false;
    let dismissed = false;

    const triggerDismiss = () => {
      if (dismissed) return;
      dismissed = true;
      setIntroFading(true);
      setTimeout(() => setIntroVisible(false), 550);
    };

    const primaryImg = new Image();
    primaryImg.src = EDITION_DISPLAY.kandyan.imageSrc;
    if (primaryImg.complete) {
      imgReady = true;
    } else {
      primaryImg.onload = () => {
        imgReady = true;
        if (minElapsed) triggerDismiss();
      };
      primaryImg.onerror = () => {
        imgReady = true;
        if (minElapsed) triggerDismiss();
      };
    }

    // Preload the matching Traditional, Western, and Military illustrations for smooth zero-flicker transitions
    for (const key of ['traditional', 'western', 'military']) {
      const preload = new Image();
      preload.src = EDITION_DISPLAY[key].imageSrc;
    }

    const minTimer = setTimeout(() => {
      minElapsed = true;
      if (imgReady) triggerDismiss();
    }, 950);

    const maxTimer = setTimeout(triggerDismiss, 2100);

    return () => {
      clearTimeout(minTimer);
      clearTimeout(maxTimer);
    };
  }, []);

  // Continuously slide horizontally across Kandyan -> Traditional -> Western -> Military
  useEffect(() => {
    if (introVisible) return;
    const timer = setInterval(() => {
      setSlideTransition(true);
      setSlideIndex((prev) => (prev >= SLIDE_THEMES.length - 1 ? 1 : prev + 1));
    }, 3800);
    return () => clearInterval(timer);
  }, [introVisible]);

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
  };

  const dismissIntroNow = () => {
    setIntroFading(true);
    setTimeout(() => setIntroVisible(false), 450);
  };

  useDocumentMetadata({
    title: 'Sri Lankan Digital Wedding Invitations | Kandyan, Traditional, Western & Military',
    description:
      'Bespoke Sri Lankan digital wedding invitations crafted for Kandyan, Traditional, Western, and Military ceremonies. Private table lookup, Google Map view, Save to Calendar — 5,000 for 100 guest entries.',
    keywords:
      'Sri Lankan wedding invitations, Kandyan wedding invitation, Poruwa Nekath website, Sri Lanka military sabre arch wedding, digital wedding RSVP Sri Lanka',
    canonicalUrl: 'https://preciouswishes.com/weddings',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'Service',
        name: 'PreciousWishes Weddings Atelier',
        url: 'https://preciouswishes.com/weddings',
        areaServed: 'Sri Lanka',
        description:
          'Bespoke Sri Lankan digital wedding invitations across Kandyan, Traditional, Western, and Military themes with private table concierge, Google Map view, and calendar export.',
        offers: {
          '@type': 'Offer',
          price: '5000',
          description: 'Up to 100 guest entries per wedding portal',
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
    ],
    noindex: false,
  });

  const activeTheme =
    WEDDING_THEMES.find((t) => t.id === selectedTheme) || WEDDING_THEMES[0];
  const activeDisplay = EDITION_DISPLAY[activeTheme.id] || EDITION_DISPLAY.kandyan;

  return (
    <div className="min-h-screen bg-[#FAF7F1] text-stone-900 font-sans flex flex-col">
      {/* Kandyan Cartoon Loading / Grand Entrance Veil */}
      {introVisible && (
        <div
          onClick={dismissIntroNow}
          role="dialog"
          aria-label="Welcome to PreciousWishes Weddings"
          className={`fixed inset-0 z-50 bg-[#1B090E] flex items-center justify-center p-6 transition-opacity duration-500 cursor-pointer ${
            introFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <img
            src={EDITION_DISPLAY.kandyan.imageSrc}
            alt="Cartoon illustration of a Sri Lankan Kandyan wedding couple"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#18070B] via-[#2A0B12]/70 to-[#18070B]/85" />

          <div className="relative z-10 max-w-md w-full border border-[#D4AF6A]/45 rounded-[2rem] px-8 py-12 text-center space-y-5 bg-[#1B090E]/55 backdrop-blur-sm">
            <div className="text-[10px] font-semibold uppercase tracking-[0.34em] text-[#E8CB83]">
              Subha Mangalam &bull; Sri Lanka
            </div>
            <div className="w-12 h-px bg-[#D4AF6A]/60 mx-auto" />
            <div className="font-serif text-3xl sm:text-4xl font-semibold text-[#FFF8EC] tracking-tight">
              PreciousWishes Weddings
            </div>
            <p className="text-xs text-[#E4D2D6] tracking-wide leading-relaxed">
              Kandyan &bull; Traditional &bull; Western &bull; Military
            </p>
            <div className="w-28 h-[1.5px] bg-white/15 mx-auto overflow-hidden rounded-full">
              <div className="h-full w-full bg-[#D4AF6A] animate-pulse" />
            </div>
            <div className="text-[10px] uppercase tracking-[0.26em] text-[#D4AF6A]/80 pt-1">
              Preparing Your Atelier
            </div>
          </div>
        </div>
      )}

      {/* Standalone Editorial Header (Zero admin login & zero e-card links) */}
      <header className="sticky top-0 z-30 bg-[#FAF7F1]/95 backdrop-blur-md border-b border-stone-200/80">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6">
          <a
            href="/weddings#top"
            onClick={(e) => scrollToSection(e, 'top')}
            className="flex items-center gap-3"
          >
            <span className="w-9 h-9 rounded-full bg-[#5A1221] border border-[#C5A467]/70 flex items-center justify-center text-[#F5E3B3] font-serif text-sm font-semibold tracking-wider">
              PW
            </span>
            <div>
              <span className="text-sm sm:text-base font-serif font-bold tracking-tight text-stone-950 block leading-none">
                PreciousWishes Weddings
              </span>
              <span className="text-[10px] uppercase tracking-[0.24em] text-[#8B6B2E] font-medium">
                Sri Lanka Atelier
              </span>
            </div>
          </a>

          <nav
            aria-label="Weddings Navigation"
            className="flex items-center gap-5 sm:gap-7 text-xs font-medium text-stone-600"
          >
            <a
              href="/weddings#themes"
              onClick={(e) => scrollToSection(e, 'themes')}
              className="hidden sm:inline hover:text-stone-950 transition"
            >
              Themes
            </a>
            <a
              href="/weddings#pricing"
              onClick={(e) => scrollToSection(e, 'pricing')}
              className="hover:text-stone-950 transition"
            >
              Pricing
            </a>
            <a
              href="/weddings#faq"
              onClick={(e) => scrollToSection(e, 'faq')}
              className="hidden sm:inline hover:text-stone-950 transition"
            >
              FAQ
            </a>
            <a
              href="mailto:hello@preciouswishes.com?subject=Wedding%20Invitation%20Inquiry"
              className="px-4 py-2 rounded-full bg-[#5A1221] hover:bg-[#420C17] text-[#F5E3B3] text-xs font-semibold tracking-wide transition"
            >
              Book Inquiry
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="flex-1">
        {/* Full-Width Wordless Auto-Sliding Theme Showcase Fitted to Device Viewport */}
        <section
          aria-label="Sri Lankan Wedding Themes Showcase"
          className="w-full h-[min(75vw,calc(100svh-4rem))] bg-[#FAF6EA] overflow-hidden border-b border-stone-200/80"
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
                    className="w-full h-full object-contain block select-none"
                    draggable={false}
                  />
                </div>
              );
            })}
          </div>
        </section>

        {/* Centered Editorial Opening Below Slider */}
        <section className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20 text-center space-y-5">
          <div className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#8B6B2E]">
            Sri Lanka &bull; Weddings Atelier
          </div>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold tracking-tight text-stone-950 leading-[1.1]">
            Digital Wedding Invitations for Ceylon’s Timeless Ceremonies
          </h1>
          <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-2xl mx-auto">
            Thoughtfully crafted for Kandyan, Traditional, Western, and Military weddings—pairing your auspicious itinerary, Google Map directions, calendar save, and private guest table RSVP behind one personal link.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-medium text-stone-500">
            <span>Schedule &amp; Nekath</span>
            <span aria-hidden="true">&bull;</span>
            <span>Google Map View</span>
            <span aria-hidden="true">&bull;</span>
            <span>Save to Calendar</span>
            <span aria-hidden="true">&bull;</span>
            <span>Private Table RSVP</span>
          </div>
        </section>

        {/* Four Sri Lankan Themes Showcase */}
        <section id="themes" className="bg-white border-y border-stone-200/80 py-16 sm:py-20">
          <div className="max-w-4xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="text-center space-y-4">
              <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8B6B2E]">
                Four Signature Editions
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950">
                Choose Your Ceremony Aesthetic
              </h2>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {WEDDING_THEMES.map((theme) => {
                  const isActive = activeTheme.id === theme.id;
                  const disp = EDITION_DISPLAY[theme.id];
                  return (
                    <button
                      key={theme.id}
                      type="button"
                      onClick={() => handleSelectTheme(theme.id)}
                      className={`px-5 py-2 rounded-full text-xs font-semibold transition cursor-pointer border ${
                        isActive
                          ? 'bg-[#5A1221] text-[#F5E3B3] border-[#5A1221]'
                          : 'bg-[#FAF7F1] text-stone-700 border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      {disp?.shortLabel || theme.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Clean Architectural Spread */}
            <div className="grid grid-cols-1 md:grid-cols-12 rounded-[2rem] border border-stone-200 bg-[#FAF7F1] overflow-hidden shadow-sm">
              <div className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8B6B2E]">
                    {activeDisplay.eyebrow}
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-stone-950">
                    {activeTheme.name}
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                    {activeTheme.traditionNote}
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-200/80 text-xs text-stone-600">
                  <span className="font-semibold text-stone-900">Attire:</span>{' '}
                  {activeTheme.attireGuide}
                </div>
              </div>

              <div
                className={`md:col-span-6 p-7 sm:p-9 ${activeDisplay.surfaceBg} transition-colors duration-300 flex items-center justify-center`}
              >
                <div
                  className={`w-full rounded-[1.5rem] border ${activeDisplay.innerBorderClass} p-7 text-center space-y-4`}
                >
                  <div
                    className={`text-[10px] font-semibold uppercase tracking-[0.26em] ${activeDisplay.accentClass}`}
                  >
                    Wedding Invitation
                  </div>
                  <div className={`text-3xl font-serif font-bold ${activeDisplay.headingClass}`}>
                    {activeDisplay.sampleCouple}
                  </div>
                  <div
                    className={`inline-block px-3.5 py-1 rounded-full border text-[11px] font-medium ${activeDisplay.pillClass}`}
                  >
                    {activeDisplay.sampleDate}
                  </div>
                  <div className={`text-xs font-serif italic pt-1 ${activeDisplay.accentClass}`}>
                    {activeDisplay.sampleVenue}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Simple, Transparent Pricing */}
        <section id="pricing" className="max-w-3xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-8">
          <div className="text-center space-y-1.5">
            <div className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#8B6B2E]">
              Simple Pricing
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950">
              One Clear Rate per Celebration
            </h2>
          </div>

          <div className="rounded-[2rem] border border-[#5A1221]/25 bg-white overflow-hidden shadow-md">
            <div className="grid grid-cols-1 md:grid-cols-12">
              <div className="md:col-span-5 bg-[#5A1221] text-[#FFF8EC] p-8 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-2">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#E8CB83]">
                    Wedding Suite
                  </div>
                  <div className="text-4xl sm:text-5xl font-serif font-bold text-white">
                    5,000
                  </div>
                  <div className="text-xs sm:text-sm font-medium text-[#E8CB83]">
                    For up to 100 guest entries
                  </div>
                  <p className="text-xs text-[#E4D2D6] leading-relaxed pt-1">
                    One-time fee. Additional capacity scales cleanly at 5,000 per 100 entries.
                  </p>
                </div>

                <a
                  href="mailto:hello@preciouswishes.com?subject=Wedding%20Suite%20Booking%20(5%2C000%20%2F%20100%20Entries)"
                  className="block w-full py-3 px-5 rounded-full bg-[#D4AF6A] hover:bg-[#E2C282] text-[#2A0B12] text-center text-xs font-bold uppercase tracking-wider transition"
                >
                  Reserve Your Date
                </a>
              </div>

              <div className="md:col-span-7 p-8 sm:p-9 flex flex-col justify-center">
                <ul className="divide-y divide-stone-100 text-xs sm:text-sm text-stone-700">
                  {SUITE_INCLUSIONS.map((item, idx) => (
                    <li key={idx} className="py-3 flex items-baseline gap-3">
                      <span className="font-mono text-[11px] text-[#8B6B2E] shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Minimal Collapsible FAQ */}
        <section id="faq" className="bg-white border-t border-stone-200/80 py-14 sm:py-16">
          <div className="max-w-2xl mx-auto px-5 sm:px-8 space-y-6">
            <div className="text-center">
              <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-950">
                Common Questions
              </h2>
            </div>

            <div className="divide-y divide-stone-200/80 border-y border-stone-200/80">
              {SRI_LANKA_FAQS.map((item, idx) => (
                <details key={idx} className="group py-4">
                  <summary className="flex items-center justify-between gap-4 text-sm font-serif font-semibold text-stone-950 cursor-pointer list-none">
                    <span>{item.q}</span>
                    <span className="text-stone-400 group-open:rotate-45 transition-transform text-lg leading-none">
                      +
                    </span>
                  </summary>
                  <p className="text-xs sm:text-sm text-stone-600 leading-relaxed pt-2.5 pr-6">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Isolated Weddings Footer (Zero e-card links, zero admin login links) */}
      <footer className="bg-[#1B090E] text-[#C8B7BC] border-t border-[#D4AF6A]/25 py-7 px-5 sm:px-8 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[#FFF8EC] font-serif font-semibold">
            PreciousWishes Weddings Atelier
          </div>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="/weddings#themes"
              onClick={(e) => scrollToSection(e, 'themes')}
              className="hover:text-white transition"
            >
              Themes
            </a>
            <a
              href="/weddings#pricing"
              onClick={(e) => scrollToSection(e, 'pricing')}
              className="hover:text-white transition"
            >
              Pricing
            </a>
            <a
              href="/weddings#faq"
              onClick={(e) => scrollToSection(e, 'faq')}
              className="hover:text-white transition"
            >
              FAQ
            </a>
            <a
              href="mailto:hello@preciouswishes.com"
              className="text-[#E8CB83] hover:underline"
            >
              hello@preciouswishes.com
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
