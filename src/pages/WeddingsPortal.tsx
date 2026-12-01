import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  FileSpreadsheet,
  Heart,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { WEDDING_THEMES, WeddingDesignTheme } from '../lib/weddingTypes';

const THEME_PREVIEW_STYLES: Record<
  WeddingDesignTheme,
  {
    outerBg: string;
    border: string;
    innerBorder: string;
    title: string;
    accent: string;
    muted: string;
    pill: string;
    button: string;
  }
> = {
  'ivory-letterpress': {
    outerBg: 'bg-[#FAF6EE]',
    border: 'border-[#C5A467]/60',
    innerBorder: 'border-[#C5A467]/30',
    title: 'text-[#2C241E]',
    accent: 'text-[#8B6B2E]',
    muted: 'text-[#6E5F52]',
    pill: 'bg-[#F5EEDB] text-[#7A5C24] border-[#C5A467]/40',
    button: 'bg-[#8B6B2E] text-white',
  },
  'emerald-foil': {
    outerBg: 'bg-[#0F261F]',
    border: 'border-[#D4AF6A]/65',
    innerBorder: 'border-[#D4AF6A]/35',
    title: 'text-[#F5EFE2]',
    accent: 'text-[#E3C587]',
    muted: 'text-[#B5C6BE]',
    pill: 'bg-[#15352B] text-[#E3C587] border-[#D4AF6A]/45',
    button: 'bg-[#D4AF6A] text-[#081712]',
  },
  'botanical-linen': {
    outerBg: 'bg-[#F4F3EE]',
    border: 'border-[#737C67]/45',
    innerBorder: 'border-[#737C67]/25',
    title: 'text-[#252B21]',
    accent: 'text-[#4F5B42]',
    muted: 'text-[#5C6454]',
    pill: 'bg-[#E9ECE3] text-[#434F37] border-[#737C67]/35',
    button: 'bg-[#4F5B42] text-white',
  },
  'editorial-minimal': {
    outerBg: 'bg-white',
    border: 'border-stone-900',
    innerBorder: 'border-stone-200',
    title: 'text-stone-950',
    accent: 'text-stone-700',
    muted: 'text-stone-500',
    pill: 'bg-stone-100 text-stone-800 border-stone-300',
    button: 'bg-stone-950 text-white',
  },
};

const WEDDING_FAQS = [
  {
    q: 'How does guest table lookup stay completely private?',
    a: 'Every couple receives a dedicated private URL excluded from search indexing. Rather than exposing the full guest spreadsheet, invitees type their name to retrieve only their matching party, assigned table number, and reserved seat count.',
  },
  {
    q: 'Can wedding planners import guests directly from Excel?',
    a: 'Yes. Inside the Weddings Studio, planners upload any .xlsx, .xls, or .csv sheet with Full Name, Table Number, Seat Count, and Group/Side columns, preview the seating counts, and publish the live couple portal in one click.',
  },
  {
    q: 'How do couples collect RSVPs, meal notes, and export reports?',
    a: 'Guests confirm Joyfully Accepts or Regretfully Declines up to their reserved seat allowance, add dietary preferences, and leave a personal note. Planners can inspect live stats or download an updated .xlsx RSVP report at any moment.',
  },
  {
    q: 'Do wedding guests need to download an app or create an account?',
    a: 'No. Every wedding invitation opens instantly in WhatsApp, iMessage, SMS, Chrome, or Safari with responsive stationery layouts, one-tap Google Maps directions, and private RSVP submission.',
  },
];

export default function WeddingsPortal() {
  const [selectedTheme, setSelectedTheme] = useState<WeddingDesignTheme>('ivory-letterpress');

  useEffect(() => {
    (window as any).__PW_DISABLE_ADSENSE__ = true;
    try {
      sessionStorage.setItem('pw_wedding_origin', '1');
    } catch {
      // ignore
    }
  }, []);

  useDocumentMetadata({
    title: 'Digital Wedding Invitations & RSVP Concierge | PreciousWishes Weddings',
    description:
      'Launch luxury private digital wedding invitations with Excel seating import, table number lookup, 4 curated stationery themes, and live RSVP exports.',
    keywords:
      'digital wedding invitations, wedding rsvp concierge, online wedding invitation website, excel guest seating lookup, custom wedding link',
    canonicalUrl: 'https://preciouswishes.com/weddings',
    structuredData: [
      {
        '@context': 'https://schema.org',
        '@type': 'SoftwareApplication',
        name: 'PreciousWishes Weddings Atelier',
        url: 'https://preciouswishes.com/weddings',
        applicationCategory: 'LifestyleApplication',
        operatingSystem: 'All',
        description:
          'Bespoke digital wedding invitation platform with couple vanity URLs, Excel seating table lookup, schedule timelines, and live RSVP management.',
        featureList: [
          'Dedicated private couple URL (preciouswishes.com/couplename)',
          'Four luxury stationery themes: Ivory Letterpress, Emerald Foil, Botanical Linen, Editorial Minimal',
          'Excel (.xlsx/.xls/.csv) guest list & seating table importer',
          'Private name-lookup RSVP with dietary notes & live Excel report export',
        ],
      },
      {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: WEDDING_FAQS.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
    noindex: false,
  });

  const activePalette = THEME_PREVIEW_STYLES[selectedTheme];
  const activeMeta =
    WEDDING_THEMES.find((t) => t.id === selectedTheme) || WEDDING_THEMES[0];

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-stone-900 font-sans flex flex-col">
      {/* Standalone Weddings Navbar (Zero links to e-card platform) */}
      <header className="sticky top-0 z-30 bg-[#FAF8F4]/95 backdrop-blur-md border-b border-stone-200/80">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link to="/weddings" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-[#0F261F] border border-[#C5A467]/60 flex items-center justify-center text-[#E3C587] shadow-2xs">
              <Heart size={16} />
            </div>
            <div>
              <span className="text-sm sm:text-base font-serif font-bold tracking-tight text-stone-900 block leading-none">
                Weddings Atelier
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#8B6B2E] font-medium">
                Digital Invitations &amp; Concierge
              </span>
            </div>
          </Link>

          <nav
            aria-label="Weddings Navigation"
            className="flex items-center gap-4 sm:gap-6 text-xs font-medium text-stone-600"
          >
            <a
              href="/weddings#themes"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('themes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="hidden sm:inline hover:text-stone-900 transition"
            >
              Stationery Themes
            </a>
            <a
              href="/weddings#features"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="hidden md:inline hover:text-stone-900 transition"
            >
              Excel &amp; RSVP Suite
            </a>
            <a
              href="/weddings#faq"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="hidden sm:inline hover:text-stone-900 transition"
            >
              FAQ
            </a>
            <Link
              to="/admin"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F261F] hover:bg-[#17382E] text-[#E3C587] text-xs font-semibold transition shadow-2xs"
            >
              <Lock size={13} />
              <span>Studio Sign In</span>
            </Link>
          </nav>
        </div>
      </header>

      <main className="flex-1">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 sm:px-6 pt-12 pb-14 sm:pt-20 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FAF6EE] border border-[#C5A467]/45 text-[#7A5D27] text-[11px] font-semibold uppercase tracking-[0.2em]">
                <Sparkles size={13} />
                <span>Private Couple Invitation Suite</span>
              </div>

              <h1 className="text-4xl sm:text-5xl font-serif font-bold tracking-tight text-stone-950 leading-[1.08]">
                Luxury Digital Wedding Invitations &amp; Guest Table Concierge
              </h1>

              <p className="text-sm sm:text-base text-stone-600 leading-relaxed max-w-xl">
                Publish a private celebration website for every couple—featuring tactile envelope unboxing, day-of schedule timelines, Google Maps venue directions, and an Excel-powered Table Finder &amp; RSVP concierge.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#0F261F] hover:bg-[#17382E] text-[#E3C587] text-xs sm:text-sm font-bold shadow-md transition"
                >
                  <Lock size={15} />
                  <span>Open Weddings Admin Studio</span>
                  <ArrowRight size={15} />
                </Link>
                <a
                  href="/weddings#themes"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('themes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-stone-800 text-xs sm:text-sm font-semibold transition"
                >
                  <span>Explore 4 Card Themes</span>
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-200/80 text-xs">
                <div>
                  <div className="font-serif font-bold text-lg text-stone-900">1-Click</div>
                  <div className="text-stone-500">Excel Guest Import</div>
                </div>
                <div>
                  <div className="font-serif font-bold text-lg text-stone-900">Private</div>
                  <div className="text-stone-500">Name Table Lookup</div>
                </div>
                <div>
                  <div className="font-serif font-bold text-lg text-stone-900">4 Themes</div>
                  <div className="text-stone-500">Bespoke Stationery</div>
                </div>
              </div>
            </div>

            {/* Live Sample Stationery Mockup */}
            <div className="lg:col-span-6">
              <div
                className={`rounded-[2rem] border-2 ${activePalette.outerBg} ${activePalette.border} p-6 sm:p-9 shadow-2xl transition-colors duration-300`}
              >
                <div
                  className={`rounded-[1.5rem] border ${activePalette.innerBorder} p-6 sm:p-8 text-center space-y-5`}
                >
                  <div
                    className={`text-[10px] font-semibold uppercase tracking-[0.28em] ${activePalette.accent}`}
                  >
                    Live Preview • {activeMeta.name}
                  </div>
                  <h2 className={`text-3xl sm:text-4xl font-serif font-bold ${activePalette.title}`}>
                    John &amp; Anna
                  </h2>
                  <div
                    className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full border text-xs font-medium ${activePalette.pill}`}
                  >
                    <Calendar size={13} />
                    <span>October 24, 2026 • Rosewood Conservatory</span>
                  </div>
                  <p className={`text-xs sm:text-sm leading-relaxed max-w-sm mx-auto ${activePalette.muted}`}>
                    Together with our families, we joyfully invite you to witness our vows and celebrate an evening of dinner and dancing.
                  </p>

                  {/* Mini Sample Table Finder Card */}
                  <div
                    className={`rounded-2xl border ${activePalette.innerBorder} p-4 text-left space-y-2.5 max-w-sm mx-auto`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span className={`font-semibold uppercase tracking-wider ${activePalette.accent}`}>
                        Guest Concierge Sample
                      </span>
                      <span className={`font-mono ${activePalette.muted}`}>/johnandanna</span>
                    </div>
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className={`font-medium ${activePalette.title}`}>
                        Guest: Alice Vance
                      </span>
                      <span className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${activePalette.pill}`}>
                        Table 4 • 2 Seats
                      </span>
                    </div>
                    <div
                      className={`w-full py-2 rounded-xl text-center text-[11px] font-semibold uppercase tracking-wider ${activePalette.button}`}
                    >
                      Joyfully Accepts &bull; Confirmed
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Theme Switcher Showcase */}
        <section id="themes" className="bg-white border-y border-stone-200/80 py-14 sm:py-18">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="max-w-2xl">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B6B2E]">
                Curated Aesthetics
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950 mt-1">
                Four Luxury Wedding Stationery Themes
              </h2>
              <p className="text-xs sm:text-sm text-stone-500 mt-1.5">
                Select any theme above or below to preview how couple invitations adapt typography, borders, envelope seals, and guest concierge cards.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {WEDDING_THEMES.map((theme) => {
                const isSelected = selectedTheme === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setSelectedTheme(theme.id)}
                    className={`text-left rounded-2xl p-5 border-2 transition cursor-pointer flex flex-col justify-between gap-4 ${
                      isSelected
                        ? 'border-[#0F261F] bg-[#FAF8F4] shadow-sm'
                        : 'border-stone-200 hover:border-stone-300 bg-white'
                    }`}
                  >
                    <div
                      className={`h-24 rounded-xl border ${theme.previewBg} ${theme.previewBorder} flex flex-col items-center justify-center p-3 text-center`}
                    >
                      <span className={`text-[9px] uppercase tracking-[0.22em] ${theme.previewAccent}`}>
                        Invitation
                      </span>
                      <span className={`font-serif font-bold text-base mt-0.5 ${theme.previewText}`}>
                        John &amp; Anna
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-serif font-bold text-stone-900">
                          {theme.name}
                        </h3>
                        {isSelected && <CheckCircle2 size={15} className="text-[#0F261F]" />}
                      </div>
                      <p className="text-xs text-stone-500 mt-1 leading-relaxed">
                        {theme.description}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Core Workflow & Features */}
        <section id="features" className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-10">
          <div className="max-w-2xl">
            <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B6B2E]">
              Seamless Event Operations
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950 mt-1">
              Built for Wedding Planners &amp; Discerning Couples
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-white rounded-3xl border border-stone-200/90 p-7 space-y-3 shadow-2xs">
              <div className="w-11 h-11 rounded-2xl bg-[#FAF6EE] border border-[#C5A467]/45 text-[#8B6B2E] flex items-center justify-center">
                <FileSpreadsheet size={20} />
              </div>
              <h3 className="text-lg font-serif font-bold text-stone-900">
                Excel Guest List Auto-Generator
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Drag and drop `.xlsx`, `.xls`, or `.csv` seating spreadsheets with Guest Name, Table Number, Reserved Seat Count, and Family/Side labels. Preview every seat before publishing.
              </p>
            </article>

            <article className="bg-white rounded-3xl border border-stone-200/90 p-7 space-y-3 shadow-2xs">
              <div className="w-11 h-11 rounded-2xl bg-[#FAF6EE] border border-[#C5A467]/45 text-[#8B6B2E] flex items-center justify-center">
                <Search size={20} />
              </div>
              <h3 className="text-lg font-serif font-bold text-stone-900">
                Private Table Lookup &amp; RSVP
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Guests look up only their own party by name to view their table assignment, reserved seat limit, dietary notes form, and couple wish box—without ever exposing the full guest list.
              </p>
            </article>

            <article className="bg-white rounded-3xl border border-stone-200/90 p-7 space-y-3 shadow-2xs">
              <div className="w-11 h-11 rounded-2xl bg-[#FAF6EE] border border-[#C5A467]/45 text-[#8B6B2E] flex items-center justify-center">
                <ShieldCheck size={20} />
              </div>
              <h3 className="text-lg font-serif font-bold text-stone-900">
                Clean Privacy &amp; Instant Export
              </h3>
              <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                Every couple page stays off public search indexes (`noindex`) and completely free of advertising scripts, while hosts export updated `.xlsx` seating &amp; catering reports anytime.
              </p>
            </article>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-white border-t border-stone-200/80 py-14 sm:py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 space-y-8">
            <div className="text-center space-y-1">
              <div className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B6B2E]">
                Common Questions
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-950">
                Weddings Platform FAQ
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {WEDDING_FAQS.map((item, idx) => (
                <div
                  key={idx}
                  className="rounded-2xl bg-[#FAF8F4] border border-stone-200/80 p-6 space-y-2"
                >
                  <h3 className="text-sm font-serif font-bold text-stone-900">{item.q}</h3>
                  <p className="text-xs text-stone-600 leading-relaxed">{item.a}</p>
                </div>
              ))}
            </div>

            <div className="rounded-3xl bg-[#0F261F] text-[#F5EFE2] p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[#D4AF6A]/50">
              <div className="space-y-1">
                <div className="text-xs uppercase tracking-[0.2em] text-[#E3C587] font-semibold">
                  Host &amp; Planner Access
                </div>
                <h3 className="text-xl font-serif font-bold">
                  Ready to publish a couple&apos;s invitation suite?
                </h3>
              </div>
              <Link
                to="/admin"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E3C587] hover:bg-[#EDD39C] text-[#0F261F] text-xs font-bold transition shrink-0"
              >
                <Users size={15} />
                <span>Sign In to Weddings Studio</span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      {/* Isolated Weddings Footer (Zero e-card links) */}
      <footer className="bg-stone-950 text-stone-400 border-t border-stone-800 py-8 px-4 sm:px-6 text-xs">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-stone-200 font-serif font-semibold">
            <Heart size={14} className="text-[#E3C587]" />
            <span>PreciousWishes Weddings Atelier</span>
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="/weddings#themes"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('themes')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="hover:text-white transition"
            >
              Stationery Themes
            </a>
            <a
              href="/weddings#features"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('features')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="hover:text-white transition"
            >
              Excel RSVP Workflow
            </a>
            <a
              href="/weddings#faq"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('faq')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="hover:text-white transition"
            >
              FAQ
            </a>
            <Link to="/admin" className="text-[#E3C587] hover:underline">
              Studio Login
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
