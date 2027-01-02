import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Filter, X } from 'lucide-react';
import { OCCASIONS_LIST, QUICK_BUILD_TEMPLATES, TRENDING_TAGS } from '../data/templatesCatalog';
import { OccasionIcon, getOccasionBadgeStyle } from '../components/OccasionIcon';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import ScrollFade from '../components/common/ScrollFade';
import Interactive3DTiltCard from '../components/common/Interactive3DTiltCard';
import { CardTemplatePreview } from '../components/CardTemplatePreview';
import { TemplatePreviewModal } from '../components/TemplatePreviewModal';

export default function Templates() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [showStyleTags, setShowStyleTags] = useState(false);
  const [selectedOccasionFilter, setSelectedOccasionFilter] = useState('all');
  const [previewTemplate, setPreviewTemplate] = useState<(typeof QUICK_BUILD_TEMPLATES)[0] | null>(null);

  useDocumentMetadata({
    title: "Free Greeting Card Templates Gallery",
    description: "Browse curated digital greeting card templates for birthdays, weddings, anniversaries, and holidays with music. Choose your template and send wishes now!",
    keywords: "free E card generator, free wish sender, free e card, free e wish, birthday wishes, greeting card templates, free e-cards",
    structuredData: [
      {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
          { "@type": "ListItem", "position": 2, "name": "Templates Gallery", "item": "https://preciouswishes.com/templates" }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": "Free Greeting Card Templates Gallery",
        "description": "Browse handcrafted 3D folding digital greeting card templates with music across 15+ life milestone categories.",
        "url": "https://preciouswishes.com/templates"
      },
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        "name": "PreciousWishes Free Digital Greeting Card Templates Studio",
        "image": "https://preciouswishes.com/preview-banner.png",
        "applicationCategory": "DesignApplication",
        "operatingSystem": "Web Browser",
        "isAccessibleForFree": true,
        "provider": { "@type": "Organization", "name": "PreciousWishes", "url": "https://preciouswishes.com" },
        "offers": {
          "@type": "Offer",
          "price": "0",
          "priceCurrency": "USD",
          "availability": "https://schema.org/InStock"
        }
      },
      {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": [
          {
            "@type": "Question",
            "name": "Is PreciousWishes free to use?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Standard 3D greeting cards, Quick Wish and Doodles are free with zero sign-up and no ads on shared card pages. PreciousWeddings (/weddings) offers bespoke digital wedding invitations at LKR 2,500 for up to 100 guests. More than 100 guests? Message us on WhatsApp."
            }
          },
          {
            "@type": "Question",
            "name": "Do recipients need an app or account?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "No. Recipients simply tap your short link on WhatsApp, iMessage, SMS, or email to open the interactive 3D card directly in their browser."
            }
          },
          {
            "@type": "Question",
            "name": "How is card privacy handled?",
            "acceptedAnswer": {
              "@type": "Answer",
              "text": "Personal shared card links require no accounts, store card data solely to render your private unlisted link (marked noindex), and are never sold or publicly indexed."
            }
          }
        ]
      },
      {
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Greeting Card Categories",
        "itemListElement": OCCASIONS_LIST.filter(o => o.id !== 'custom').map((occ, idx) => ({
          "@type": "ListItem",
          "position": idx + 1,
          "name": occ.label,
          "url": `https://preciouswishes.com/templates/${occ.id}`
        }))
      }
    ]
  });

  const filteredTemplates = useMemo(() => QUICK_BUILD_TEMPLATES.filter((tpl) => {
    const matchesOccasion =
      selectedOccasionFilter === 'all' ||
      (selectedOccasionFilter === 'pinterest-atelier' && tpl.id.startsWith('pinterest-')) ||
      tpl.occasion === selectedOccasionFilter ||
      tpl.category === selectedOccasionFilter ||
      (selectedOccasionFilter === 'holidays' && (tpl.occasion === 'new-year' || tpl.category === 'holidays-christmas'));

    const searchableText = [
      tpl.title || '',
      tpl.category || '',
      tpl.occasion || '',
      tpl.tag || '',
      (tpl.tags || []).join(' '),
      (tpl.keywords || []).join(' '),
      tpl.defaultMessage || '',
      tpl.description || ''
    ].join(' ').toLowerCase();

    const matchesTag =
      selectedTag === 'all' ||
      (tpl.tags && tpl.tags.some(t => t.toLowerCase() === selectedTag.toLowerCase())) ||
      (tpl.tag && tpl.tag.toLowerCase() === selectedTag.toLowerCase()) ||
      searchableText.includes(selectedTag.toLowerCase());

    if (!searchQuery.trim()) return matchesOccasion && matchesTag;

    const rawQuery = searchQuery.toLowerCase().trim();
    return matchesOccasion && matchesTag && searchableText.includes(rawQuery);
  }), [selectedOccasionFilter, selectedTag, searchQuery]);

  return (
    <div className="max-w-[1700px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-10 space-y-10 font-sans select-none animate-fadeIn">

      {/* HEADER PAGE SECTION */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extralight tracking-tight text-stone-900 leading-tight">
          Greeting Card <span className="font-serif italic text-stone-950 font-light">Templates</span>
        </h1>
        <p className="text-sm font-light text-stone-500 leading-relaxed">
          Pick a design and customize it in seconds.
        </p>
      </div>

      {/* QUICK BUILD TEMPLATES SECTION */}
      <div className="border border-stone-200/80 bg-white/90 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-100 pb-5">
          <div>
            <h2 className="text-2xl font-serif text-stone-900">
              Featured Card Templates
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs shrink-0">
            <Link
              to="/quick"
              className="font-bold text-amber-800 hover:text-amber-950 inline-flex items-center gap-1 transition"
            >
              <span>In a hurry? 10s Quick Wish</span>
              <ArrowRight size={13} />
            </Link>
            <button
              type="button"
              onClick={() => navigate('/create?mode=customize')}
              className="font-bold text-stone-700 hover:text-stone-950 inline-flex items-center gap-1 transition cursor-pointer"
            >
              <span>Start from a blank card</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>

        {/* SEARCH BAR & FILTERS */}
        <div className="space-y-3.5">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2.5 max-w-3xl">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
                <Search size={16} />
              </div>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search occasions or styles (e.g. birthday, new year, minimal, floral)..."
                className="w-full pl-10 pr-10 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:bg-white transition"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 hover:text-stone-800 cursor-pointer"
                >
                  <X size={15} />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowStyleTags((prev) => !prev)}
              className={`px-4 py-3 rounded-2xl border text-xs font-bold transition cursor-pointer shrink-0 ${showStyleTags || selectedTag !== 'all'
                ? 'bg-amber-50 border-amber-300 text-amber-950'
                : 'bg-white border-stone-200 text-stone-700 hover:bg-stone-50'
                }`}
            >
              {showStyleTags ? 'Hide Style Tags' : `Filter by Style${selectedTag !== 'all' ? `: ${selectedTag}` : ''}`}
            </button>
          </div>

          {/* Occasion filter tabs */}
          <div className="flex items-center gap-2 flex-wrap pb-1">
            <span className="text-xs font-bold text-stone-400 pr-2 shrink-0 flex items-center gap-1">
              <Filter size={12} />
              <span>Occasion:</span>
            </span>
            <button
              type="button"
              onClick={() => setSelectedOccasionFilter('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer whitespace-nowrap ${selectedOccasionFilter === 'all'
                ? 'bg-stone-900 text-white font-bold shadow-xs'
                : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
                }`}
            >
              All Templates
            </button>
            <button
              type="button"
              onClick={() => setSelectedOccasionFilter('pinterest-atelier')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer whitespace-nowrap border ${selectedOccasionFilter === 'pinterest-atelier'
                ? 'bg-amber-600 text-white border-amber-700 shadow-xs'
                : 'bg-amber-50 hover:bg-amber-100 text-amber-900 border-amber-200'
                }`}
            >
              Pinterest Atelier (New)
            </button>

            {OCCASIONS_LIST.filter(o => o.id !== 'custom').map((occ) => (
              <button
                key={occ.id}
                type="button"
                onClick={() => setSelectedOccasionFilter(occ.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition cursor-pointer whitespace-nowrap ${selectedOccasionFilter === occ.id
                  ? 'bg-stone-900 text-white font-bold shadow-xs'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                  }`}
              >
                <OccasionIcon id={occ.id} size={14} strokeWidth={1.6} className="shrink-0 pointer-events-none select-none opacity-80" />
                <span>{occ.label}</span>
              </button>
            ))}
          </div>

          {/* Optional style tags drawer (collapsed by default to keep page calm) */}
          {showStyleTags && (
            <div className="flex items-center gap-1.5 flex-wrap pt-1 animate-fadeIn">
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-wider font-mono mr-1">Styles:</span>
              {TRENDING_TAGS.map((tag) => {
                const isActive = selectedTag.toLowerCase() === tag.toLowerCase() || searchQuery.toLowerCase() === tag.toLowerCase();
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => {
                      if (selectedTag.toLowerCase() === tag.toLowerCase()) {
                        setSelectedTag('all');
                        setSearchQuery('');
                      } else {
                        setSelectedOccasionFilter('all');
                        setSelectedTag(tag);
                        setSearchQuery(tag);
                      }
                    }}
                    className={`text-[11px] px-2.5 py-1 rounded-lg border transition cursor-pointer ${isActive
                      ? 'bg-amber-100 border-amber-400 text-amber-950 font-bold'
                      : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-600'
                      }`}
                  >
                    {tag}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* TEMPLATES GRID - 4 Columns for larger cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8 pt-2">
          {filteredTemplates.length === 0 ? (
            <div className="col-span-full text-center py-12 space-y-3 bg-stone-50 rounded-2xl border border-stone-200">
              <p className="text-sm font-bold text-stone-700">No matching card templates found</p>
              <p className="text-xs text-stone-500 font-light">Try searching for keywords like "minimal", "candlelight", "wildflower", "espresso", or "champagne".</p>
              <button
                onClick={() => { setSearchQuery(''); setSelectedTag('all'); setSelectedOccasionFilter('all'); }}
                className="mt-2 text-xs font-bold text-amber-600 hover:text-amber-700 underline"
              >
                Reset Search Filters
              </button>
            </div>
          ) : (
            filteredTemplates.map((template, index) => (
              <ScrollFade key={template.id} delayMs={index < 8 ? 0 : (index % 4) * 60} immediate={index < 8}>
                <Interactive3DTiltCard className="h-full">
                  <div className="flex flex-col justify-between group relative h-full bg-white rounded-2xl border border-stone-200/90 overflow-hidden hover:border-amber-400 hover:shadow-xl transition duration-300">
                    <div className="space-y-4">
                      {/* Full-bleed seamless card preview */}
                      <div className="w-full overflow-hidden bg-stone-100 border-b border-stone-100">
                        <CardTemplatePreview
                          title={template.title}
                          templateId={template.id}
                          headline={template.headline}
                          message={template.defaultMessage}
                          image={template.image}
                          design={template.design}
                          fullPreview={true}
                          priority={false}
                          onClick={() => setPreviewTemplate(template)}
                          className="rounded-none border-0 shadow-none hover:shadow-none"
                        />
                      </div>

                      <div className="px-5 py-3 space-y-1.5">
                        <div className="flex justify-between items-center gap-2">
                          <span className="text-[11px] font-mono font-bold text-amber-900 tracking-wider">
                            No. {String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-[11px] font-medium text-stone-500 uppercase tracking-wide">
                            {template.occasion}
                          </span>
                        </div>

                        <h3 className="text-sm font-serif font-bold text-stone-900 group-hover:text-amber-800 transition line-clamp-1">
                          {template.title}
                        </h3>
                      </div>
                    </div>

                    <div className="p-5 pt-3 flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => navigate(`/create?template=${template.id}`)}
                        className="flex-1 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 py-2.5 px-3 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <span>Use Template</span>
                        <ArrowRight size={12} />
                      </button>
                      <button
                        type="button"
                        onClick={() => setPreviewTemplate(template)}
                        className="rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 py-2.5 px-3 text-xs font-bold text-stone-700 transition cursor-pointer"
                      >
                        Preview
                      </button>
                    </div>
                  </div>
                </Interactive3DTiltCard>
              </ScrollFade>
            ))
          )}
        </div>
      </div>

      {/* COMPACT OCCASION CATEGORIES & MINIMALIST BOTTOM SECTION */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 sm:p-8 space-y-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-xl sm:text-2xl font-serif text-stone-900">
              Browse By Category
            </h2>
            <p className="text-xs text-stone-500 font-light mt-0.5">
              Explore cards by occasion.
            </p>
          </div>
          <Link
            to="/create"
            className="text-xs font-bold text-amber-800 hover:text-amber-950 inline-flex items-center gap-1 shrink-0"
          >
            <span>Launch Blank Designer</span>
            <ArrowRight size={12} />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {OCCASIONS_LIST.map((occ) => {
            const isCustom = occ.id === 'custom';
            const badge = getOccasionBadgeStyle(occ.id);
            const inner = (
              <>
                <div className="flex items-center gap-3 min-w-0">
                  <div className={`h-9 w-9 rounded-xl border ${badge.bg} ${badge.border} text-stone-700 group-hover:text-amber-800 group-hover:border-amber-300/80 group-hover:bg-amber-50/40 flex items-center justify-center shrink-0 transition`}>
                    <OccasionIcon
                      id={occ.id}
                      size={18}
                      strokeWidth={1.5}
                      className="pointer-events-none select-none"
                    />
                  </div>
                  <span className="text-xs font-bold text-stone-900 truncate capitalize group-hover:text-amber-800 transition">
                    {occ.label}
                  </span>
                </div>
                <ArrowRight size={12} className="text-stone-400 group-hover:text-amber-700 shrink-0" />
              </>
            );
            return isCustom ? (
              <button
                key={occ.id}
                type="button"
                onClick={() => navigate('/create?occasion=custom')}
                className="group bg-stone-50/70 hover:bg-white border border-stone-200/80 hover:border-amber-400 rounded-2xl p-3.5 flex items-center justify-between gap-2 transition cursor-pointer text-left"
              >
                {inner}
              </button>
            ) : (
              <Link
                key={occ.id}
                to={`/templates/${occ.id}`}
                className="group bg-stone-50/70 hover:bg-white border border-stone-200/80 hover:border-amber-400 rounded-2xl p-3.5 flex items-center justify-between gap-2 transition"
              >
                {inner}
              </Link>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2 pt-3 border-t border-stone-100 text-xs text-stone-600">
          <span className="font-mono text-[10px] uppercase tracking-wider text-stone-400">Generators:</span>
          <Link to="/greeting-card-generator" className="hover:text-stone-950 underline underline-offset-2">Greeting Card Generator</Link>
          <Link to="/birthday-card-generator" className="hover:text-stone-950 underline underline-offset-2">Birthday Card Generator</Link>
          <Link to="/congratulations-card-generator" className="hover:text-stone-950 underline underline-offset-2">Congratulations Card Generator</Link>
          <Link to="/wish-generator" className="hover:text-stone-950 underline underline-offset-2">Wish Generator</Link>
          <Link to="/wish-friends" className="hover:text-stone-950 underline underline-offset-2">Wish Friends</Link>
          <Link to="/good-luck-wishes" className="hover:text-stone-950 underline underline-offset-2">Good Luck Wishes</Link>
        </div>
      </div>

      {/* FULL TEMPLATE PREVIEW MODAL */}
      <TemplatePreviewModal
        template={previewTemplate}
        onClose={() => setPreviewTemplate(null)}
        onCustomize={(tpl) => {
          setPreviewTemplate(null);
          navigate(`/create?template=${tpl.id}`);
        }}
      />

    </div>
  );
}

