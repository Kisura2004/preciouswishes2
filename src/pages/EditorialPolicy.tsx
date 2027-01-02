import React from 'react';
import { Link } from 'react-router-dom';
import { RefreshCw, Award, User } from 'lucide-react';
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
          Last Curated &amp; Reviewed: January 2027 · Editorial Version 2.9 · <a href="/curation" className="underline font-semibold text-stone-700 hover:text-amber-800">View Chronological Curation Log &rarr;</a>
        </p>
      </div>

      {/* AUTHOR BIO */}
      <section id="author-bio" className="rounded-3xl bg-white border border-stone-200 p-6 sm:p-8 space-y-4 scroll-mt-24 shadow-xs">
        <div className="flex items-center gap-3.5 border-b border-stone-100 pb-4">
          <div className="w-12 h-12 rounded-2xl bg-amber-100 border border-amber-300 flex items-center justify-center text-amber-900 font-serif font-bold text-lg shrink-0">
            KW
          </div>
          <div>
            <div className="flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-amber-800 font-bold">
              <User size={11} />
              <span>Author Bio</span>
            </div>
            <h2 className="text-lg font-serif font-bold text-stone-900">Kisura N. Wijeweera</h2>
            <p className="text-xs text-stone-500 font-mono">Founder, Developer &amp; Writer · [KISURA: add your city], Sri Lanka</p>
          </div>
        </div>
        <p className="text-sm text-stone-700 font-light leading-relaxed">
          Kisura N. Wijeweera is an independent software developer and designer in Sri Lanka who builds PreciousWishes, designs its card templates and writes the blog guides and wishes libraries. [KISURA: add 2 or 3 personal details about your background, studies or interests.]
        </p>
        <div className="flex flex-wrap gap-3 text-xs font-mono">
          <Link to="/about#creator" className="text-amber-800 font-semibold underline hover:text-amber-950">Read more on About</Link>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <a href="https://github.com/Kisura2004" target="_blank" rel="noopener noreferrer" className="text-stone-700 font-semibold underline hover:text-stone-950">GitHub</a>
          <span aria-hidden="true" className="text-stone-300">·</span>
          <a href="mailto:hello@preciouswishes.com" className="text-stone-700 font-semibold underline hover:text-stone-950">hello@preciouswishes.com</a>
        </div>
      </section>

      {/* WHO WRITES */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          1. Who Writes and Maintains PreciousWishes
        </h2>
        <p className="text-sm text-stone-700 font-light leading-relaxed">
          PreciousWishes is written, designed and maintained by one person: Kisura N. Wijeweera. There is no anonymous content farm or invented editorial staff. Every article, template, wish library and wording guide on the site is published directly by Kisura, with a focus on clear, warm, practical writing that sounds like something you would genuinely send to someone you care about.
        </p>
        <p className="text-sm text-stone-700 font-light leading-relaxed">
          For cultural and multilingual pages, such as the English, Sinhala and Tamil wishes libraries, clarity and natural phrasing matter more than word count. [KISURA: add a line on who helps double-check Sinhala or Tamil wording, if anyone, or say if you review it yourself.]
        </p>
      </section>

      {/* HOW CONTENT IS CHECKED */}
      <section className="rounded-3xl bg-amber-50/70 border border-amber-200/80 p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2">
          <RefreshCw size={18} className="text-amber-700" />
          <h2 className="text-base font-serif font-bold text-stone-900">
            2. How Content Is Checked Before Publishing
          </h2>
        </div>
        <p className="text-sm text-stone-700 font-light leading-relaxed">
          Before a new article, wish page or card template goes live, it goes through a straightforward manual checklist:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm text-stone-700 font-light leading-relaxed">
          <li><strong>Originality and plain wording:</strong> Articles and example messages are written from scratch without copying copyrighted poems or recycled text.</li>
          <li><strong>Accuracy of dates, links and facts:</strong> Occasion dates, pricing notes (such as PreciousWeddings at LKR 2,500 for up to 100 guests), and internal links are checked before release. No fake statistics, studies or invented testimonials are added.</li>
          <li><strong>Respect for sensitive occasions:</strong> Messages for sympathy, illness, gratitude and family milestones are reviewed for tone so they stay considerate, grounded and appropriate across cultures.</li>
          <li><strong>Device and link testing:</strong> Templates and shared <code>/c/</code> pages are tested on phone and desktop widths so text stays readable and audio and envelope animations work properly.</li>
        </ul>
      </section>

      {/* HOW OFTEN IT IS UPDATED */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          3. How Often Content Is Updated
        </h2>
        <p className="text-sm text-stone-700 font-light leading-relaxed">
          PreciousWishes is updated regularly rather than left static. Seasonal designs and guides are refreshed ahead of major occasions including New Year, Sinhala and Tamil New Year, Vesak, Thai Pongal, birthdays and wedding seasons. Outdated references, broken links and pricing changes are fixed when spotted or reported by readers.
        </p>
        <p className="text-sm text-stone-700 font-light leading-relaxed">
          [KISURA: confirm your real update schedule, for example how often you audit articles or publish new templates.]
        </p>
      </section>

      {/* ADVERTISING & COMMERCIAL TRANSPARENCY */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          4. Advertising Independence
        </h2>
        <p className="text-sm text-stone-700 font-light leading-relaxed">
          There are no ads on shared card pages, and PreciousWeddings invitations on <code>/weddings</code> remain ad-free. Public pages may display Google AdSense ads to support the free tools. Advertisers have no influence over card designs, wishes or editorial guidance.
        </p>
      </section>

      {/* CORRECTIONS POLICY */}
      <section className="space-y-3">
        <h2 className="text-lg font-serif font-bold text-stone-900">
          5. Corrections and Reader Feedback
        </h2>
        <p className="text-sm text-stone-700 font-light leading-relaxed">
          If you find a spelling error, an awkward translation, a broken link or outdated information, email <a href="mailto:hello@preciouswishes.com?subject=Editorial%20Correction" className="text-amber-800 font-semibold underline">hello@preciouswishes.com</a>. Valid corrections are reviewed and updated on the page directly.
        </p>
      </section>

      {/* PUBLIC CURATION & MAINTENANCE CHANGELOG */}
      <section id="curation-log" className="space-y-4 pt-4 border-t border-stone-200 scroll-mt-20">
        <div className="flex items-center gap-2">
          <RefreshCw size={18} className="text-amber-700" />
          <h2 className="text-lg font-serif font-bold text-stone-900">
            6. Public Curation &amp; Maintenance Log
          </h2>
        </div>
        <p className="text-xs text-stone-600 font-light leading-relaxed">
          Major updates to templates, guides and policies are recorded below:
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
