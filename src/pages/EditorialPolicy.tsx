import React from 'react';
import { RefreshCw, Award } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';

export default function EditorialPolicy() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Editorial Standards & Content Quality Guidelines",
      "description": "Learn about the curation process, editorial standards, and content maintenance behind PreciousWishes digital stationery.",
      "url": "https://preciouswishes.com/editorial-policy"
    }
  ];

  useDocumentMetadata({
    title: "Editorial Standards & Curation Guidelines",
    description: "Our commitment to quality, originality, ongoing curation, and factual accuracy across all greeting card templates, wishes, and etiquette guides.",
    keywords: "editorial standards, content curation guidelines, ongoing maintenance, quality assurance, preciouswishes editorial",
    canonicalUrl: "https://preciouswishes.com/editorial-policy",
    structuredData
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 font-sans text-stone-750 leading-relaxed animate-fadeIn">
      
      {/* HEADER */}
      <div className="border-b border-stone-200 pb-8 space-y-3">
        <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-amber-800 font-bold">
          <Award size={14} className="text-amber-700" />
          <span>Publishing Standards & Editorial Integrity</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
          Editorial Policy &amp; Content Curation Standards
        </h1>
        <p className="text-xs text-stone-500 font-mono">
          Last Curated &amp; Reviewed: December 2026 · Editorial Version 2.8 · <a href="/curation" className="underline font-semibold text-stone-700 hover:text-amber-800">View Chronological Curation Log &rarr;</a>
        </p>
      </div>

      {/* CORE MISSION */}
      <section className="space-y-4">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          1. Our Publishing Mission
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          PreciousWishes was established to provide thoughtful, beautifully crafted, and culturally resonant digital stationery that elevates how human beings share milestone well-wishes across distances. We hold our content to the highest standards of emotional sincerity, literary refinement, visual elegance, and ethical integrity.
        </p>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Every template, greeting message, audio soundscape, and educational article published on PreciousWishes is created and curated by human designers and writers passionate about interpersonal communication.
        </p>
      </section>

      {/* ONGOING CURATION & STRUCTURAL MAINTENANCE */}
      <section className="rounded-3xl bg-amber-50/70 border border-amber-200/80 p-8 space-y-4">
        <div className="flex items-center gap-2">
          <RefreshCw size={18} className="text-amber-700" />
          <h2 className="text-base font-serif font-bold text-stone-900">
            2. Ongoing Curation &amp; Structural Maintenance Protocol
          </h2>
        </div>
        <p className="text-xs text-stone-700 font-light leading-relaxed">
          To ensure an active, trusted, and up-to-date web presence, our editorial and engineering team maintains a structured maintenance schedule:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-2xl bg-white border border-amber-200/60 space-y-1.5">
            <h4 className="font-bold text-stone-900">Weekly Quality Audits</h4>
            <p className="text-stone-600 font-light text-[11px] leading-relaxed">
              We routinely test all 3D envelope physics, Web Audio synthesizer compatibility across modern browsers, link serialization, and responsiveness on mobile viewports.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-amber-200/60 space-y-1.5">
            <h4 className="font-bold text-stone-900">Seasonal Holiday Refreshes</h4>
            <p className="text-stone-600 font-light text-[11px] leading-relaxed">
              30 days prior to global celebrations (Christmas, New Year, Mother&apos;s Day, Valentine&apos;s Day), our team designs fresh seasonal templates, curated wish messages, and ambient music tracks.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-amber-200/60 space-y-1.5">
            <h4 className="font-bold text-stone-900">Broken Link &amp; Asset Checks</h4>
            <p className="text-stone-600 font-light text-[11px] leading-relaxed">
              We monitor automated site crawler logs to prevent 404 errors, dead external citations, or deprecated code assets, maintaining a pristine user experience.
            </p>
          </div>
          <div className="p-4 rounded-2xl bg-white border border-amber-200/60 space-y-1.5">
            <h4 className="font-bold text-stone-900">Community Feedback Integration</h4>
            <p className="text-stone-600 font-light text-[11px] leading-relaxed">
              Suggestions submitted via our Contact portal are reviewed weekly by our lead designer to expand stickers, fonts, and occasion categories.
            </p>
          </div>
        </div>
      </section>

      {/* ORIGINALITY & ANTI-PLAGIARISM */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          3. Originality &amp; Anti-Plagiarism Standards
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          All editorial articles, greeting card text inspirations, and guides are written from scratch with original research and practical experience. We do not aggregate low-quality scraped web text or reproduce third-party copyrighted poems without appropriate attribution or fair use rights.
        </p>
      </section>

      {/* INCLUSIVITY & CULTURAL RESPECT */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          4. Cultural Inclusivity &amp; Sensitive Occasions
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Greetings encompass deeply sensitive human moments, such as sympathy, bereavement, chronic illness, and major life transitions. Our editorial team writes with respect, empathy, and cultural consciousness, avoiding toxic positivity, insensitive phrasing, or harmful stereotypes.
        </p>
      </section>

      {/* ADVERTISING & COMMERCIAL TRANSPARENCY */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          5. Advertising Independence &amp; Commercial Ethics
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          PreciousWishes participates in third-party advertising programs (such as <strong>Google AdSense</strong>) to keep all greeting tools, envelope animations, and downloads completely free for everyone. Our editorial team operates independently from our commercial ad serving. Advertisers have zero influence over our card designs, etiquette advice, or article conclusions. We never accept payment in exchange for positive reviews or deceptive sponsored links.
        </p>
      </section>

      {/* CORRECTIONS POLICY */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          6. Corrections &amp; Feedback Policy
        </h2>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          We welcome reader corrections regarding factual errors, historical milestone dates, or technical glitches. When an error is identified, we promptly update the affected article with transparent revision notes.
        </p>
        <p className="text-xs text-stone-600 font-light">
          To submit a correction or suggest an occasion template, please contact our editorial desk at <a href="mailto:hello@preciouswishes.com?subject=Editorial%20Correction" className="text-amber-700 font-semibold underline">hello@preciouswishes.com</a>.
        </p>
      </section>

      {/* PUBLIC CURATION & MAINTENANCE CHANGELOG */}
      <section id="curation-log" className="space-y-4 pt-4 border-t border-stone-200 scroll-mt-20">
        <div className="flex items-center gap-2">
          <RefreshCw size={18} className="text-amber-700" />
          <h2 className="text-lg font-serif font-bold text-stone-900">
            7. Public Curation &amp; Structural Maintenance Log (2026)
          </h2>
        </div>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          We document all active site updates, template refreshes, accessibility audits, and editorial additions to demonstrate transparent, ongoing stewardship of the PreciousWishes digital ecosystem:
        </p>

        <div className="space-y-3 text-xs">
          <div className="p-4 rounded-2xl bg-white border border-amber-200/90 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-stone-500">
              <span className="font-bold text-stone-900">December 7, 2026 • Editorial &amp; Studio Release v2.8</span>
              <span className="bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-md border border-emerald-200">Active</span>
            </div>
            <p className="text-stone-700 font-light leading-relaxed text-[11px]">
              <strong>Pinterest Atelier Batch 8 &amp; Simplified Canvas UX:</strong> Published 8 new bespoke stationery templates (Pressed Wildflower Herbarium, Sunlit Vinyl &amp; Espresso, Amalfi Citrus Majolica, Art Deco Emerald Champagne, Midnight Celestial Constellation, Nordic Hygge Comfort, Kintsugi Sakura Solace, and Parisian Linen Wedding). Streamlined the Card Studio navigation and added direct headline &amp; 2-click inline text editing alongside full homepage SSR pre-rendering.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-stone-200/80 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-stone-500">
              <span className="font-bold text-stone-900">October 26, 2026 • Quality Release v2.4</span>
              <span className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md">Curated</span>
            </div>
            <p className="text-stone-700 font-light leading-relaxed text-[11px]">
              <strong>Structural Optimization &amp; Standards Compliance:</strong> Replaced decorative AI-style sparkle glyphs with human-crafted stationery seals. Streamlined homepage architecture by eliminating redundant occasion grids in favor of real-time category filtering. Added comprehensive routing aliases (/privacy, /terms, /curation) to guarantee zero 404 dead ends across crawler paths.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-stone-200/80 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-stone-500">
              <span className="font-bold text-stone-900">October 20, 2026 • Editorial Expansion</span>
              <span className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md">Curated</span>
            </div>
            <p className="text-stone-700 font-light leading-relaxed text-[11px]">
              <strong>Wishes Library &amp; Sentiment Analyzer:</strong> Added 40+ verified milestone messages across career promotions, academic honors, and wedding anniversaries. Integrated real-time readability and tone analysis directly inside the inspirational message library.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white border border-stone-200/80 shadow-2xs space-y-1">
            <div className="flex items-center justify-between text-[11px] font-mono text-stone-500">
              <span className="font-bold text-stone-900">September 15, 2026 • Engine Optimization</span>
              <span className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded-md">Performance</span>
            </div>
            <p className="text-stone-700 font-light leading-relaxed text-[11px]">
              <strong>Mobile Physics &amp; Web Audio:</strong> Enhanced 60fps canvas hardware acceleration and pinch-to-zoom card gestures. Upgraded procedural chimes to dynamically adapt frequency bands based on recipient device speaker profiles.
            </p>
          </div>
        </div>
      </section>

    </div>
  );
}
