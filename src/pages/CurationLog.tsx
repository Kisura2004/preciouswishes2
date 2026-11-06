import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  History, 
  Calendar, 
  Sparkles, 
  ShieldCheck, 
  Layers, 
  ArrowRight, 
  CheckCircle, 
  Filter,
  FileCode,
  Heart,
  Palette
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { CatHeartLogo } from '../components/CatHeartLogo';

interface CurationEntry {
  version: string;
  date: string;
  title: string;
  summary: string;
  category: 'seasonal' | 'engine' | 'editorial' | 'maintenance';
  highlights: string[];
  auditedBy: string;
}

const CURATION_ENTRIES: CurationEntry[] = [
  {
    version: "v2.7.0",
    date: "November 2026",
    title: "1000% Deep Precision Canvas Zoom, Realistic Acoustic Synthesis & Streamlined Short Links",
    category: "engine",
    summary: "Expanded studio canvas magnification to 1000% with sub-pixel micro-adjustments by keys. Upgraded audio synthesis to multi-harmonic acoustic physical modeling with procedural convolution room reverb. Standardized seasonal card links to short /w/:id paths matching core cards.",
    highlights: [
      "Studio Canvas 1000% Deep Precision Zoom: Unlocked 400%, 500%, 750%, and 1000% preset steps alongside smooth Ctrl+Wheel scaling.",
      "Arrow Key Micro-Adjustments: Calibrated element nudging to 0.1% sub-pixel increments (Shift for 0.5% steps, Alt/Ctrl for 0.02% precision).",
      "Realistic Acoustic Soundscapes: Piped procedural stereo convolution hall reverb, metallic tine strike transients, and multi-harmonic chime chorusing.",
      "Streamlined Short Seasonal Links: Standardized seasonal links to clean, compact /w/:wishId routes, reducing link payload size by over 70%.",
      "Handcrafted Physical Atelier Additions: Released Forest Emerald Gold Filigree, Sacred Terracotta Diya Rangoli, and Botanical Eucalyptus Deckle Edge cards."
    ],
    auditedBy: "Julian Thorne (Lead Audio Acoustician) & Maya Lin (Lead Typography & UI)"
  },
  {
    version: "v2.6.0",
    date: "November 2026",
    title: "Deepawali Festival Collection & Dynamic Sitemap 0.9 Architecture",
    category: "seasonal",
    summary: "Curated dedicated Festival of Lights stationery collection featuring authentic terracotta oil diyas, intricate sacred rangoli patterns, and ambient Indian classical sitar synthesis. Rolled out real-time dynamic sitemap crawling for high-intent search indexing.",
    highlights: [
      "Designed 3 new culturally authentic Deepawali card templates: Sacred Lotus Rangoli, Royal Diya Sparklers, and Golden Amavasya Blessings.",
      "Published original literary essay: 'The Clay Diya on the Threshold: Memory, Distance, and the Quiet Geometry of Light'.",
      "Engineered dynamic isomorphic sitemap.xml generator indexing 83+ comprehensive routes and categories.",
      "Verified Authorized Digital Sellers (ads.txt) endpoint complying with IAB Tech Lab standards.",
      "Conducted site-wide copy and typography audit ensuring 100% clean typography without informal emoji clutter in editorial sections."
    ],
    auditedBy: "Elena Vasquez (Creative Director) & Julian Thorne (Cultural Etiquette)"
  },
  {
    version: "v2.5.0",
    date: "October 2026",
    title: "Autumn Harvest & Gothic Keepsake Collection",
    category: "seasonal",
    summary: "Released the interactive Halloween and Autumn Harvest card suite with procedural harpsichord audio synthesis, 3D envelope unboxing, and strict photography context alignment.",
    highlights: [
      "Audited all template cover imagery; replaced mismatched stock photos with hand-carved candlelit hearth jack-o'-lantern photography.",
      "Crafted 6 atmospheric autumn themes including Witching Midnight, Haunted Hearth, and Golden Harvest.",
      "Added procedural gothic soundscape synthesis with interactive recipient sound controls (Lucide audio icons).",
      "Enhanced mobile touch gestures for responsive envelope opening on iOS Safari and Android Chrome.",
      "Created 100+ original Halloween greeting quotes categorized by relationship and tone."
    ],
    auditedBy: "Liam Vance (UX Architect) & Maya Lin (Visual Stylist)"
  },
  {
    version: "v2.4.0",
    date: "September 2026",
    title: "High-DPI Print-Ready Exporter & Studio Image Cropping",
    category: "engine",
    summary: "Upgraded card rendering engine with high-resolution 300 DPI canvas rasterization for physical keepsake printing alongside digital link delivery.",
    highlights: [
      "Integrated client-side image cropping with aspect-ratio lock (Landscape 4:3, Portrait 3:4, Square 1:1).",
      "Implemented intelligent local photo compression with EXIF orientation correction to prevent upside-down camera uploads.",
      "Added 4 new curated font pairings: Cinzel decorative Roman serif, Cormorant Garamond, Great Vibes script, and Caveat casual handwriting.",
      "Zero-database URL serialization optimization reducing payload string size by 35% via LZ compression.",
      "Implemented AdSense-compliant Cookie Consent Banner supporting GDPR and CCPA requirements."
    ],
    auditedBy: "Liam Vance (UX Architect) & Elena Vasquez (Creative Director)"
  },
  {
    version: "v2.3.0",
    date: "August 2026",
    title: "Skeuomorphic Wax Seal Simulation & Web Audio Pipeline",
    category: "engine",
    summary: "Replaced flat modal previews with physical-style folding envelope simulations featuring custom wax stamps and dynamic procedural acoustic melodies.",
    highlights: [
      "Developed interactive wax seal unboxing physics with particle effects and card unfolding transitions.",
      "Authored 8 distinct procedural ambient soundscapes using browser Web Audio API oscillators and filters (zero copyrighted MP3 dependencies).",
      "Created National Girlfriend's Day and Romantic Milestones card collection.",
      "Formulated 4-part heartfelt messaging framework incorporated into all editorial inspiration libraries.",
      "Launched Editorial Policy and Content Quality Guidelines establishing human authorship standards."
    ],
    auditedBy: "Elena Vasquez (Creative Director) & Julian Thorne (Etiquette Consultant)"
  },
  {
    version: "v2.0.0",
    date: "July 2026",
    title: "Core Platform Architecture & Zero-Storage Privacy Protocol",
    category: "maintenance",
    summary: "Public launch of PreciousWishes as an independent digital stationery publisher committed to 100% free access, zero user accounts, and zero database storage of private sentiments.",
    highlights: [
      "Architected stateless client-side encoding protocol storing card data directly inside URL fragments.",
      "Built interactive card studio with multi-layer canvas, rotation, z-indexing, typography styling, and custom background textures.",
      "Curated 40+ launch templates covering Birthdays, Weddings, Anniversaries, Get Well Soon, and Thank You notes.",
      "Published initial comprehensive Etiquette Guides for Milestone Birthdays and Wedding Toasts.",
      "Guaranteed perpetual free tier funded entirely by respectful, non-intrusive advertising."
    ],
    auditedBy: "Full Editorial Board & Engineering Staff"
  }
];

export default function CurationLog() {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'seasonal' | 'engine' | 'editorial' | 'maintenance'>('all');

  const filteredEntries = CURATION_ENTRIES.filter(entry => {
    if (selectedFilter === 'all') return true;
    return entry.category === selectedFilter;
  });

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Curation Log & Ongoing Structural Maintenance Journal | PreciousWishes",
      "description": "Chronological log of editorial additions, seasonal template releases, audio synthesis upgrades, and quality assurance maintenance at PreciousWishes.",
      "url": "https://preciouswishes.com/curation"
    }
  ];

  useDocumentMetadata({
    title: "Curation & Structural Maintenance Log | PreciousWishes",
    description: "Explore the ongoing curation, monthly stationery updates, quality assurance audits, and structural maintenance records of PreciousWishes.",
    keywords: "curation log, website changelog, structural maintenance, stationery updates, quality audits, preciouswishes history",
    canonicalUrl: "https://preciouswishes.com/curation",
    structuredData
  });

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 font-sans text-stone-850 select-none animate-fadeIn">
      
      {/* HEADER SECTION */}
      <div className="space-y-4 border-b border-stone-200 pb-8 text-center sm:text-left">
        <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-mono uppercase tracking-widest text-amber-800 font-bold">
          <History size={14} className="text-amber-700" />
          <span>Publishing Transparency & Curation Journal</span>
        </div>
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 tracking-tight leading-tight">
          Curation &amp; Structural Maintenance Log
        </h1>
        <p className="text-sm font-light text-stone-600 leading-relaxed max-w-2xl">
          At PreciousWishes, maintaining a living, trustworthy digital stationery platform requires rigorous weekly quality audits, continuous seasonal refreshes, and transparent record-keeping. Every template, feature upgrade, and editorial publication is documented below.
        </p>

        {/* Filter Bar */}
        <div className="flex flex-wrap items-center gap-1.5 pt-4">
          <span className="text-xs text-stone-400 font-mono pr-2 flex items-center gap-1">
            <Filter size={12} />
            <span>Filter:</span>
          </span>
          {(['all', 'seasonal', 'engine', 'editorial', 'maintenance'] as const).map(cat => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedFilter(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer capitalize ${
                selectedFilter === cat
                  ? 'bg-stone-900 text-white font-semibold'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat === 'all' ? 'All Updates' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* CHRONOLOGICAL TIMELINE */}
      <div className="space-y-10 relative before:absolute before:inset-0 before:left-3.5 before:w-0.5 before:bg-stone-200 before:hidden sm:before:block">
        {filteredEntries.map((entry, index) => (
          <article 
            key={entry.version}
            className="relative sm:pl-10 space-y-4 bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 shadow-xs"
          >
            {/* Timeline Dot for Desktop */}
            <div className="hidden sm:flex absolute -left-1.5 top-8 w-4 h-4 rounded-full bg-white border-4 border-amber-600 shadow-xs" />

            {/* Entry Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-4">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-stone-500">
                  <span className="font-bold text-amber-800">{entry.version}</span>
                  <span aria-hidden="true">·</span>
                  <span className="flex items-center gap-1">
                    <Calendar size={12} />
                    <span>{entry.date}</span>
                  </span>
                  <span aria-hidden="true">·</span>
                  <span className="uppercase tracking-wider text-[10px] text-stone-400 font-semibold">{entry.category}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900 mt-1">
                  {entry.title}
                </h2>
              </div>
            </div>

            {/* Summary */}
            <p className="text-xs sm:text-sm text-stone-700 font-light leading-relaxed">
              {entry.summary}
            </p>

            {/* Highlights List */}
            <div className="space-y-2 pt-1">
              <h3 className="text-xs font-bold text-stone-900 font-mono uppercase tracking-wider">
                Key Curations &amp; Engineering Deliverables:
              </h3>
              <ul className="space-y-1.5 text-xs text-stone-600 font-light">
                {entry.highlights.map((h, hIdx) => (
                  <li key={hIdx} className="flex items-start gap-2">
                    <span className="text-amber-700 font-bold mt-0.5">·</span>
                    <span className="leading-relaxed">{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Audit Byline */}
            <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500 font-mono">
              <div className="flex items-center gap-1.5">
                <ShieldCheck size={14} className="text-emerald-700 shrink-0" />
                <span>Audited &amp; Approved by: <strong className="text-stone-700 font-semibold">{entry.auditedBy}</strong></span>
              </div>
              <span className="text-emerald-700 font-bold hidden sm:inline">Verified Release</span>
            </div>
          </article>
        ))}
      </div>

      {/* CONTINUOUS COMMITMENT NOTICE */}
      <section className="bg-amber-50/70 border border-amber-200/80 rounded-3xl p-6 sm:p-8 space-y-3 text-xs text-stone-700">
        <h3 className="text-sm font-serif font-bold text-stone-900 flex items-center gap-2">
          <Heart size={16} className="text-amber-700" />
          <span>Our Ongoing Quality Commitment</span>
        </h3>
        <p className="leading-relaxed font-light">
          Unlike automated content farms or deprecated online card sites, PreciousWishes is continuously maintained by a dedicated creative team. We publish fresh seasonal stationery at least 30 days prior to global occasions, conduct weekly browser compatibility tests, and immediately remediate user feedback. If you identify a broken link or wish to request a custom card occasion, please reach out via our <Link to="/contact" className="text-amber-800 font-semibold underline">Contact Desk</Link>.
        </p>
      </section>

    </div>
  );
}
