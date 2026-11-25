import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Gift, Search, ArrowRight, Filter, X } from 'lucide-react';
import { OCCASIONS_LIST, QUICK_BUILD_TEMPLATES, TRENDING_TAGS } from '../data/templatesCatalog';
import { OccasionIcon } from '../components/OccasionIcon';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import ScrollFade from '../components/common/ScrollFade';
import Interactive3DTiltCard from '../components/common/Interactive3DTiltCard';
import { CardTemplatePreview } from '../components/CardTemplatePreview';
import { TemplatePreviewModal } from '../components/TemplatePreviewModal';
import { useSiteConfig } from '../context/SiteConfigContext';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';

export default function Templates() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState('all');
  const [selectedOccasionFilter, setSelectedOccasionFilter] = useState('all');
  const [previewTemplate, setPreviewTemplate] = useState<(typeof QUICK_BUILD_TEMPLATES)[0] | null>(null);

  useDocumentMetadata({
    title: "Free E-Card Generator & Wish Templates | Birthday Wishes & Greeting Cards",
    description: "Explore free e-card templates for birthday wishes, anniversaries, thank you notes, and holidays on PreciousWishes. Select any design to launch the editor canvas.",
    keywords: "free E card generator, free wish sender, free e card, free e wish, birthday wishes, greeting card templates, free e-cards"
  });

  const filteredTemplates = QUICK_BUILD_TEMPLATES.filter((tpl) => {
    const matchesOccasion = 
      selectedOccasionFilter === 'all' || 
      tpl.occasion === selectedOccasionFilter || 
      tpl.category === selectedOccasionFilter;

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
  });

  return (
    <div className="max-w-[1700px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-10 space-y-10 font-sans select-none animate-fadeIn">
      
      {/* HEADER PAGE SECTION */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-extralight tracking-tight text-stone-900 leading-tight">
          Greeting Card <span className="font-serif italic text-stone-950 font-light">Templates</span>
        </h1>
        <p className="text-sm font-light text-stone-500 leading-relaxed">
          Select any template below to launch the editor canvas instantly. Every design comes pre-loaded with beautiful typography, high-resolution photography, and comforting musical soundtracks.
        </p>
      </div>

      {/* QUICK BUILD TEMPLATES SECTION */}
      <div className="border border-stone-200/80 bg-white/90 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-stone-100 pb-5">
          <div>
            <h2 className="text-2xl font-serif text-stone-900">
              Featured Card Templates
            </h2>
            <p className="text-xs text-stone-500 font-light mt-1">
              Click "Use Template" on any card to open and edit it in the interactive canvas.
            </p>
          </div>

          <Link
            to="/create?mode=customize"
            className="text-xs font-bold text-stone-700 hover:text-stone-950 inline-flex items-center gap-1 transition shrink-0"
          >
            <span>Or start with a blank card</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        {/* SEARCH BAR & FILTERS */}
        <div className="space-y-4">
          <div className="relative max-w-2xl w-full">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
              <Search size={16} />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by keywords (e.g. ghibli, watercolor, sunflower, sakura, dog, coffee, wedding)..."
              className="w-full pl-10 pr-10 py-3 bg-stone-50 border border-stone-200 rounded-2xl text-xs text-stone-900 placeholder-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-400 focus:bg-white transition"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 hover:text-stone-800"
              >
                <X size={15} />
              </button>
            )}
          </div>

          {/* Occasion filter tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-xs font-bold text-stone-400 pr-2 shrink-0 flex items-center gap-1">
              <Filter size={12} />
              <span>Occasion:</span>
            </span>
            <button
              type="button"
              onClick={() => setSelectedOccasionFilter('all')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                selectedOccasionFilter === 'all'
                  ? 'bg-stone-900 text-white font-bold shadow-xs'
                  : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
              }`}
            >
              All Templates
            </button>

            {OCCASIONS_LIST.filter(o => o.id !== 'custom').map((occ) => (
              <button
                key={occ.id}
                type="button"
                onClick={() => setSelectedOccasionFilter(occ.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition cursor-pointer whitespace-nowrap ${
                  selectedOccasionFilter === occ.id
                    ? 'bg-stone-900 text-white font-bold shadow-xs'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
                }`}
              >
                <span>{occ.label}</span>
              </button>
            ))}
          </div>

          {/* Quick search tag shortcuts */}
          <div className="flex items-center gap-1.5 flex-wrap pt-1">
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider font-mono mr-1">Trending Tags:</span>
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
                  className={`text-[11px] px-2.5 py-1 rounded-lg border transition cursor-pointer ${
                    isActive
                      ? 'bg-amber-100 border-amber-400 text-amber-950 font-bold'
                      : 'bg-stone-50 hover:bg-stone-100 border-stone-200 text-stone-600'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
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
              <ScrollFade key={template.id} delayMs={(index % 4) * 60}>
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
                      <Link
                        to={`/create?template=${template.id}`}
                        className="flex-1 rounded-xl bg-amber-400 hover:bg-amber-300 text-stone-950 py-2.5 px-3 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <span>Use Template</span>
                        <ArrowRight size={12} />
                      </Link>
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

      {/* OCCASION CATEGORIES */}
      <div className="space-y-6 pt-4">
        <h2 className="text-2xl font-serif text-stone-900 text-center">
          Browse By Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
          {OCCASIONS_LIST.map((occ, index) => {
            const isCustom = occ.id === 'custom';
            return (
              <ScrollFade key={occ.id} delayMs={(index % 3) * 80}>
                <Interactive3DTiltCard maxTiltDeg={12} className="h-full">
                  <div className="group border border-stone-150 rounded-3xl bg-white p-6 flex flex-col justify-between items-start transition-all duration-200 hover:border-stone-300 hover:shadow-xl h-full relative overflow-hidden">
                    <div className="space-y-4 w-full">
                      <div className="h-12 w-12 rounded-2xl bg-amber-50 border border-amber-200/50 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
                        <OccasionIcon
                          id={occ.id}
                          size={22}
                          className="text-amber-700 pointer-events-none select-none"
                        />
                      </div>
                      
                      <div className="space-y-1.5">
                        <h3 className="text-base font-bold text-stone-950 flex items-center gap-2">
                          <span className="capitalize">{occ.label}</span>
                          {isCustom && <span className="text-[10px] font-mono text-stone-400 font-normal uppercase tracking-wider">· Blank</span>}
                        </h3>
                        <p className="text-xs text-stone-500 font-light leading-relaxed">
                          {isCustom 
                            ? "Start with a clean slate. Paint any custom background color, insert dozens of stamps, and write your own beautiful wishes."
                            : `Beautifully aligned designs and typography configurations curated specifically for celebrating ${occ.label} milestones.`
                          }
                        </p>
                      </div>
                    </div>

                    <div className="pt-6 flex gap-2 w-full z-10">
                      <Link
                        to={isCustom ? `/create?occasion=custom` : `/templates/${occ.id}`}
                        className="rounded-xl border border-stone-200 hover:border-stone-300 text-stone-750 px-4 py-2 text-[11px] font-bold transition flex-1 text-center bg-[#fdfdfd]"
                      >
                        View Page
                      </Link>
                      <Link
                        to={`/create?occasion=${occ.id}`}
                        className="rounded-xl bg-stone-900 text-white hover:bg-stone-850 px-4 py-2 text-[11px] font-bold transition flex-1 text-center shadow-xs inline-flex items-center justify-center gap-1"
                      >
                        <span>Design Now</span>
                      </Link>
                    </div>
                  </div>
                </Interactive3DTiltCard>
              </ScrollFade>
            );
          })}
        </div>
      </div>

      {/* POPULAR OCCASIONS DIRECTORY & INTERNAL LINKING */}
      <PopularWishesDirectory
        title="Popular Card Categories & Direct Wish Generators"
        subtitle="Looking for dedicated holiday designs or instant sentiment tools? Browse our top categories below:"
        limit={8}
      />

      {/* INNER FOOTNOTE ADVICE WITH SCROLL FADE */}
      <ScrollFade>
        <div className="bg-stone-50 border border-stone-200/50 rounded-3xl p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-left max-w-xl">
            <h4 className="text-xs font-bold text-stone-900 uppercase tracking-wide font-mono">Need a bespoke aesthetic?</h4>
            <p className="text-xs text-stone-500 font-light leading-relaxed">
              Every template inside our Studio remains 100% customizable. You can load a birthday layout and change it to graduation, swap colors, adjust ratios, delete elements, or reset to defaults in one tap.
            </p>
          </div>
          <Link
            to="/create"
            className="inline-flex items-center gap-1.5 rounded-full bg-stone-950 text-white hover:bg-stone-900 px-6 py-3.5 text-xs font-bold cursor-pointer transition active:scale-95 shadow-md shrink-0"
          >
            <span>Launch Blank Designer</span>
          </Link>
        </div>
      </ScrollFade>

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

