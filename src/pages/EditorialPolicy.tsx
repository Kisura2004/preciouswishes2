import React from 'react';
import { BookOpen, CheckCircle, ShieldCheck, RefreshCw, Award, Heart, Mail } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';

export default function EditorialPolicy() {
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Editorial Standards & Content Quality Guidelines | PreciousWishes",
      "description": "Learn about the curation process, editorial standards, and content maintenance behind PreciousWishes digital stationery.",
      "url": "https://preciouswishes.com/editorial-policy"
    }
  ];

  useDocumentMetadata({
    title: "Editorial Standards & Curation Guidelines | PreciousWishes",
    description: "Our commitment to quality, originality, ongoing curation, and factual accuracy across all greeting card templates, wishes, and etiquette guides.",
    keywords: "editorial standards, content curation guidelines, ongoing maintenance, quality assurance, preciouswishes editorial",
    canonicalUrl: "https://preciouswishes.com/editorial-policy",
    structuredData
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 font-sans text-stone-750 leading-relaxed animate-fadeIn">
      
      {/* HEADER */}
      <div className="border-b border-stone-200 pb-8 space-y-3">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-stone-100 border border-stone-200 text-stone-700 text-[10px] font-mono font-bold uppercase tracking-wider">
          <Award size={12} className="text-amber-700" />
          <span>Publishing Quality Standards</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-stone-900 tracking-tight">
          Editorial Policy &amp; Content Curation Standards
        </h1>
        <p className="text-xs text-stone-500 font-mono">
          Last Curated &amp; Reviewed: October 2026 • Editorial Version 2.4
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
              30 days prior to global celebrations (Halloween, Christmas, New Year, Mother&apos;s Day, Valentine&apos;s Day), our team designs fresh seasonal templates, curated wish messages, and ambient music tracks.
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
          PreciousWishes participates in third-party advertising programs (such as <strong>Google AdSense</strong>) to keep all greeting tools, envelope animations, and downloads 100% free for everyone. Our editorial team operates independently from our commercial ad serving. Advertisers have zero influence over our card designs, etiquette advice, or article conclusions. We never accept payment in exchange for positive reviews or deceptive sponsored links.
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
          To submit a correction or suggest an occasion template, please contact our editorial desk at <a href="mailto:preciouswishes.contactus@gmail.com?subject=Editorial%20Correction" className="text-amber-700 font-semibold underline">preciouswishes.contactus@gmail.com</a>.
        </p>
      </section>

    </div>
  );
}
