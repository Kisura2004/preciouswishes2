import React, { useState } from 'react';
import { HelpCircle, Search, ChevronDown, ChevronUp } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';
import { FAQ_ITEMS } from '../data/faqItems';

export default function FAQ() {
  const [search, setSearch] = useState('');
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  const faqs = FAQ_ITEMS;

  // Schema.org FAQPage & BreadcrumbList structured data for rich snippets in Google Search
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": faqs.map(faq => ({
        "@type": "Question",
        "name": faq.q,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.a
        }
      }))
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://preciouswishes.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Support FAQ",
          "item": "https://preciouswishes.com/faq"
        }
      ]
    }
  ];

  useDocumentMetadata({
    title: "Frequently Asked Questions & FAQs",
    description: "Find answers about designing custom e-cards, adding background audio, sharing short links, and privacy. Explore our FAQs and create your card today!",
    keywords: "ecard faq, digital card help, ecard questions, how to send ecard, free ecard support, preciouswishes help",
    canonicalUrl: "https://preciouswishes.com/faq",
    structuredData
  });

  const filteredFaqs = faqs.filter(f => 
    f.q.toLowerCase().includes(search.toLowerCase()) || 
    f.a.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 font-sans select-none animate-fadeIn">
      
      {/* HEADER */}
      <div className="text-center space-y-3">
        <HelpCircle className="mx-auto text-stone-300" size={32} />
        <h1 className="text-4xl sm:text-5xl font-extralight tracking-tight text-stone-900 leading-tight">
          Support <span className="font-serif italic font-light text-stone-950">Help Center</span>
        </h1>
        <p className="text-sm font-light text-stone-500 max-w-lg mx-auto leading-relaxed">
          Search our comprehensive list of guides, troubleshooting, and design practices.
        </p>
      </div>

      {/* SEARCH BAR */}
      <div className="relative max-w-md mx-auto">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-stone-400" size={14} />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search questions (e.g. music, upload, cost)..."
          className="w-full rounded-2xl border border-stone-200/80 bg-white pl-11 pr-4 py-3 text-xs outline-none focus:border-stone-900 focus:shadow-xs transition"
        />
      </div>

      {/* ACCORDION ITEMS */}
      <div className="space-y-4">
        {filteredFaqs.length > 0 ? (
          filteredFaqs.map((faq, idx) => {
            const isOpen = activeIdx === idx;
            return (
              <div 
                key={idx} 
                className="border border-stone-150 rounded-2xl bg-white hover:border-stone-250 transition-all overflow-hidden"
              >
                <button
                  onClick={() => setActiveIdx(isOpen ? null : idx)}
                  className="w-full px-5 py-4 flex items-center justify-between text-left font-sans gap-4"
                >
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono font-bold text-stone-600 uppercase tracking-widest">{faq.cat}</span>
                    <h2 className="text-xs sm:text-sm font-bold text-stone-950">{faq.q}</h2>
                  </div>
                  <div className="text-stone-500 shrink-0">
                    {isOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-1 border-t border-stone-50 animate-fadeIn">
                    <p className="text-xs text-stone-605 leading-relaxed font-light">{faq.a}</p>
                  </div>
                )}
              </div>
            );
          })
        ) : (
          <div className="text-center py-12 text-stone-400 italic text-xs">
            No matching frequently asked questions found. Please try general terms like "music".
          </div>
        )}
      </div>

      {/* POPULAR OCCASIONS & CATEGORIES DIRECTORY */}
      <PopularWishesDirectory
        title="Ready to Create or Send a Card?"
        subtitle="Now that you know how our 3D folding envelopes and procedural music work, explore popular card templates:"
        limit={8}
      />

    </div>
  );
}
