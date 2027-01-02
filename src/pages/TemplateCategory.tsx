import React, { useState, useMemo } from 'react';
import { useParams, Link, useNavigate, Navigate } from 'react-router-dom';
import NotFound from './NotFound';
import { 
  ArrowLeft, 
  Copy, 
  Check, 
  HelpCircle, 
  ChevronDown, 
  ChevronUp, 
  Sparkles, 
  BookOpen, 
  Send,
  Search,
  X
} from 'lucide-react';
import { OCCASIONS_LIST, QUICK_BUILD_TEMPLATES } from '../data/templatesCatalog';
import { CATEGORY_CONTENT, CategoryContent } from '../data/categoryContent';
import { OccasionIcon, getOccasionBadgeStyle } from '../components/OccasionIcon';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { CardTemplatePreview } from '../components/CardTemplatePreview';
import { TemplatePreviewModal } from '../components/TemplatePreviewModal';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';

export default function TemplateCategory() {
  const { category } = useParams();
  const navigate = useNavigate();

  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);
  const [activeTone, setActiveTone] = useState<string>('all');
  const [wishSearch, setWishSearch] = useState<string>('');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [previewTemplate, setPreviewTemplate] = useState<(typeof QUICK_BUILD_TEMPLATES)[0] | null>(null);

  const CANONICAL_CATEGORY_MAP: Record<string, string> = {
    birthday: 'birthday',
    'thank-you': 'thank-you',
    thankyou: 'thank-you',
    congratulations: 'congratulations',
    baby: 'congratulations',
    'new-baby': 'congratulations',
    wedding: 'wedding',
    anniversary: 'anniversary',
    girlfriend: 'anniversary',
    'girlfriend-day': 'anniversary',
    'girlfriends-day': 'anniversary',
    graduation: 'graduation',
    'get-well': 'get-well',
    getwell: 'get-well',
    sympathy: 'sympathy',
    apology: 'sympathy',
    'good-luck': 'good-luck',
    goodluck: 'good-luck',
    'holidays-christmas': 'holidays',
    christmas: 'holidays',
    holiday: 'holidays',
    holidays: 'holidays',
    'family-days': 'family-days',
    mothersday: 'family-days',
    'mothers-day': 'family-days',
    'mother-day': 'family-days',
    fathersday: 'family-days',
    'fathers-day': 'family-days',
    'father-day': 'family-days',
  };

  // Extract from path if loaded on direct SEO route (e.g. /birthday-cards or /birthday-wishes)
  const pathname = typeof window !== 'undefined' 
    ? window.location.pathname.replace(/^\//, '').replace(/-(cards|wishes)$/, '').toLowerCase() 
    : '';
  const rawParam = (category || pathname).toLowerCase();
  const isKnownCategory = Boolean(CANONICAL_CATEGORY_MAP[rawParam]);
  if (category && !isKnownCategory) {
    return <NotFound />;
  }
  const occId = CANONICAL_CATEGORY_MAP[rawParam] || 'birthday';

  if (category && rawParam !== occId && CANONICAL_CATEGORY_MAP[rawParam]) {
    return <Navigate to={`/templates/${occId}`} replace />;
  }

  const content: CategoryContent = CATEGORY_CONTENT[occId] || CATEGORY_CONTENT.birthday;
  const occasionData = OCCASIONS_LIST.find(o => o.id === occId) || { 
    id: occId, 
    label: content.title, 
    icon: occId, 
    description: content.tagline 
  };

  const rawPath = typeof window !== 'undefined' ? window.location.pathname.replace(/\/+$/, '') : '';
  const canonicalPath = `/templates/${occId}`;
  const canonicalUrl = `https://preciouswishes.com${canonicalPath}`;
  const isAliasRoute = Boolean(rawPath && rawPath !== canonicalPath);

  // Structured Schema.org data for Google Search Indexing
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": content.title,
      "description": content.metaDescription,
      "url": canonicalUrl
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      "itemListElement": [
        { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://preciouswishes.com/" },
        { "@type": "ListItem", "position": 2, "name": "Templates", "item": "https://preciouswishes.com/templates" },
        { "@type": "ListItem", "position": 3, "name": content.title, "item": canonicalUrl }
      ]
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "mainEntity": content.faqs.map(faq => ({
        "@type": "Question",
        "name": faq.question,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": faq.answer
        }
      }))
    }
  ];

  const resolvedMetaTitle =
    rawPath === '/birthday-wishes'
      ? 'Birthday Wishes & 3D E-Cards Maker | PreciousWishes'
      : rawPath === '/templates/birthday'
      ? '3D Birthday Card Templates: Free Online E-Cards | PreciousWishes'
      : content.metaTitle;

  const resolvedH1 =
    rawPath === '/birthday-wishes'
      ? 'Birthday Wishes & 3D E-Card Maker'
      : rawPath === '/templates/birthday'
      ? 'Birthday Greeting Card Templates'
      : content.title;

  useDocumentMetadata({
    title: resolvedMetaTitle,
    description: content.metaDescription,
    keywords: content.keywords,
    canonicalUrl,
    noindex: isAliasRoute,
    structuredData
  });

  const handleCopyText = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedIndex(id);
    setTimeout(() => {
      setCopiedIndex(null);
    }, 2000);
  };

  const handleUseInCard = (text: string) => {
    navigate(`/create?occasion=${occId}&msg=${encodeURIComponent(text)}`);
  };

  // Filtered wishes based on tone and search
  const filteredWishes = useMemo(() => {
    return content.wishes.filter(w => {
      const matchesTone = activeTone === 'all' || w.tone === activeTone;
      if (!wishSearch.trim()) return matchesTone;
      return matchesTone && w.text.toLowerCase().includes(wishSearch.toLowerCase().trim());
    });
  }, [content.wishes, activeTone, wishSearch]);

  const tonePills = [
    { id: 'all', label: 'All Messages' },
    { id: 'heartfelt', label: 'Heartfelt & Warm' },
    { id: 'playful', label: 'Playful & Fun' },
    { id: 'short', label: 'Short & Sweet' },
    { id: 'poetic', label: 'Poetic & Deep' },
    { id: 'professional', label: 'Professional' }
  ];

  return (
    <div className="max-w-[1700px] w-full mx-auto px-4 sm:px-6 lg:px-10 xl:px-14 py-10 space-y-14 font-sans select-none animate-fadeIn">
      
      {/* BREADCRUMB & BACK NAVIGATION */}
      <nav className="flex items-center justify-between text-xs text-stone-500">
        <Link 
          to="/templates"
          className="font-bold hover:text-stone-900 inline-flex items-center gap-1.5 transition"
        >
          <ArrowLeft size={13} />
          <span>All Card Categories</span>
        </Link>
        <span className="font-mono text-[10px] text-stone-400">
          Home / Templates / <strong className="text-stone-700 capitalize">{occId}</strong>
        </span>
      </nav>

      {/* HERO SECTION */}
      <section className="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-10 shadow-xs flex flex-col md:flex-row items-center gap-8">
        <div className={`h-20 w-20 sm:h-24 sm:w-24 rounded-3xl border ${getOccasionBadgeStyle(occId).bg} ${getOccasionBadgeStyle(occId).border} text-stone-800 flex items-center justify-center shrink-0 shadow-xs`}>
          <OccasionIcon
            id={occId}
            size={40}
            strokeWidth={1.35}
            className="pointer-events-none select-none"
          />
        </div>
        
        <div className="space-y-3 flex-1 text-center md:text-left">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-mono font-bold uppercase tracking-wider">
            <Sparkles size={11} className="text-amber-600" />
            <span>Curated {occasionData.label} Atelier</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extralight tracking-tight text-stone-950 font-serif leading-tight">
            {resolvedH1}
          </h1>
          <p className="text-sm text-stone-600 font-light leading-relaxed max-w-2xl">
            {content.tagline}
          </p>
          <div className="pt-2 flex flex-wrap gap-3 justify-center md:justify-start">
            <button
              type="button"
              onClick={() => navigate(`/create?occasion=${occId}`)}
              className="py-2.5 px-6 rounded-xl bg-stone-950 hover:bg-stone-900 text-white font-bold text-xs transition shadow-3xs flex items-center gap-1.5 cursor-pointer"
            >
              <span>Launch {occasionData.label} Canvas</span>
              <Send size={12} className="text-amber-400" />
            </button>
            <a
              href="#wishes-library"
              className="py-2.5 px-5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 font-bold text-xs transition border border-stone-200/80 cursor-pointer"
            >
              Browse {content.wishes.length} Wishes
            </a>
          </div>
        </div>
      </section>

      {/* EDITORIAL ESSAY & CULTURAL CONTEXT */}
      <section className="bg-stone-50/70 border border-stone-200/70 rounded-3xl p-6 sm:p-8 space-y-4">
        <div className="flex items-center gap-2 border-b border-stone-200/80 pb-3">
          <BookOpen size={16} className="text-amber-600" />
          <h2 className="text-base font-serif font-bold text-stone-900">
            About {content.title}: Etiquette & Emotional Significance
          </h2>
        </div>
        <div className="space-y-3.5 text-xs text-stone-600 leading-relaxed font-light">
          <p className="leading-relaxed">
            Explore free interactive 3D {occasionData.label.toLowerCase()} card templates crafted for effortless customization in the PreciousWishes Studio. Personalize typography, cotton-paper textures, curated stickers, and acoustic melodies, then share your animated wax-seal envelope via an instant short link with zero sign-up or fees.
          </p>
          {content.editorialIntro.map((paragraph, pIdx) => (
            <p key={pIdx} className="leading-relaxed">
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* MATCHING TEMPLATES SHOWCASE */}
      {(() => {
        const rawMatching = QUICK_BUILD_TEMPLATES.filter((t) => {
          if (occId === 'holidays') {
            return (
              t.occasion === 'new-year' ||
              t.occasion === 'holidays' ||
              t.category === 'holidays-christmas' ||
              t.category === 'holidays'
            );
          }
          return (
            t.occasion === occId ||
            t.category === occId ||
            t.keywords.some((kw) => kw.toLowerCase().includes(occId))
          );
        });
        const matching =
          occId === 'holidays'
            ? (() => {
                const priorityIds = ['newyear-2027-letterpress', 'newyear-2027-coupe'];
                const picked = rawMatching
                  .filter((t) => priorityIds.includes(t.id))
                  .sort((a, b) => priorityIds.indexOf(a.id) - priorityIds.indexOf(b.id));
                const rest = rawMatching.filter((t) => !priorityIds.includes(t.id));
                return [...picked, ...rest];
              })()
            : rawMatching;
        if (matching.length === 0) return null;
        return (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-2 border-b border-stone-200/80 pb-3">
              <div>
                <h2 className="text-xl font-serif font-bold text-stone-950">
                  Featured {occasionData.label} Templates
                </h2>
                <p className="text-xs text-stone-500 font-light mt-0.5">
                  Click any template to open it directly in the interactive 3D editor canvas.
                </p>
              </div>
              <Link
                to="/templates"
                className="text-xs font-bold text-amber-700 hover:text-amber-900 transition flex items-center gap-1"
              >
                <span>View all templates</span>
                <span>&rarr;</span>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 sm:gap-8">
              {matching.map((tpl, idx) => (
                <div
                  key={tpl.id}
                  className="bg-white border border-stone-200/90 rounded-2xl overflow-hidden flex flex-col justify-between hover:border-amber-400 hover:shadow-xl transition group"
                >
                  <div className="space-y-3">
                    <div className="w-full overflow-hidden bg-stone-100 border-b border-stone-100">
                      <CardTemplatePreview
                        title={tpl.title}
                        templateId={tpl.id}
                        headline={tpl.headline}
                        message={tpl.defaultMessage}
                        image={tpl.image}
                        design={tpl.design}
                        fullPreview={true}
                        priority={false}
                        onClick={() => setPreviewTemplate(tpl)}
                        className="rounded-none border-0 shadow-none hover:shadow-none"
                      />
                    </div>
                    <div className="px-4 py-2.5 space-y-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="font-mono font-bold text-amber-900">
                          No. {String(idx + 1).padStart(2, '0')}
                        </span>
                        <span className="text-stone-400 capitalize">{tpl.occasion}</span>
                      </div>
                      <h3 className="text-xs font-serif font-bold text-stone-900 group-hover:text-amber-800 transition line-clamp-1">
                        {tpl.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-4 pt-2 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => navigate(`/create?template=${tpl.id}`)}
                      className="flex-1 py-2 bg-amber-400 hover:bg-amber-300 text-stone-950 rounded-xl text-xs font-bold transition cursor-pointer shadow-3xs"
                    >
                      Use Template
                    </button>
                    <button
                      type="button"
                      onClick={() => setPreviewTemplate(tpl)}
                      className="py-2 px-3 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-bold transition cursor-pointer"
                    >
                      Preview
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        );
      })()}

      {/* INTERACTIVE WISHES & QUOTES INSPIRATION LIBRARY */}
      <section id="wishes-library" className="space-y-6 pt-4">
        <div className="border-b border-stone-200/80 pb-3 flex flex-col sm:flex-row justify-between sm:items-end gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md bg-rose-50 text-rose-700 text-[10px] font-mono font-bold uppercase mb-1">
              <span>Handcrafted Messages ({content.wishes.length})</span>
            </div>
            <h2 className="text-2xl font-serif font-bold text-stone-950">
              Curated {occasionData.label} Wishes &amp; Quotes
            </h2>
            <p className="text-xs text-stone-500 font-light mt-0.5">
              Copy any message or click &quot;Use in Card&quot; to load it directly onto your canvas.
            </p>
          </div>

          {/* Search Wishes Input */}
          <div className="relative w-full sm:w-64">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              placeholder="Search wishes..."
              value={wishSearch}
              onChange={(e) => setWishSearch(e.target.value)}
              className="w-full pl-8 pr-7 py-1.5 rounded-xl border border-stone-200 text-xs bg-stone-50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            {wishSearch && (
              <button
                type="button"
                onClick={() => setWishSearch('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700"
              >
                <X size={12} />
              </button>
            )}
          </div>
        </div>

        {/* Tone Filter Pills */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {tonePills.map((pill) => (
            <button
              key={pill.id}
              type="button"
              onClick={() => setActiveTone(pill.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                activeTone === pill.id
                  ? 'bg-stone-900 text-white shadow-3xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {pill.label}
            </button>
          ))}
        </div>

        {/* Wishes Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {filteredWishes.length === 0 ? (
            <div className="col-span-full text-center py-10 bg-stone-50 rounded-2xl border border-dashed border-stone-200 text-xs text-stone-500">
              No wishes found matching your search. Try resetting your tone filter.
            </div>
          ) : (
            filteredWishes.map((w) => {
              const isCopied = copiedIndex === w.id;
              return (
                <div
                  key={w.id}
                  className="p-4 rounded-2xl bg-white border border-stone-200/80 hover:border-amber-400 hover:shadow-sm transition flex flex-col justify-between gap-3 text-left"
                >
                  <div className="space-y-2">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-stone-100 text-stone-600 inline-block">
                      {w.tone}
                    </span>
                    <p className="text-xs text-stone-800 font-normal leading-relaxed italic">
                      &quot;{w.text}&quot;
                    </p>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => handleCopyText(w.text, w.id)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-bold transition flex items-center gap-1 cursor-pointer border ${
                        isCopied 
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-300' 
                          : 'bg-stone-50 hover:bg-stone-100 text-stone-700 border-stone-200'
                      }`}
                      title="Copy to clipboard"
                    >
                      {isCopied ? <Check size={12} className="text-emerald-600" /> : <Copy size={12} />}
                      <span>{isCopied ? 'Copied!' : 'Copy'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleUseInCard(w.text)}
                      className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-stone-950 text-xs font-bold transition flex items-center gap-1 cursor-pointer shadow-3xs"
                      title="Open card creator with this wish"
                    >
                      <Sparkles size={12} />
                      <span>Use in Card</span>
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </section>

      {/* EXPERT WRITING & ETIQUETTE GUIDE */}
      <section className="bg-stone-50 border border-stone-200/80 rounded-3xl p-6 sm:p-8 space-y-6">
        <div className="space-y-1 border-b border-stone-200 pb-3">
          <h2 className="text-xl font-serif font-bold text-stone-950">
            {occasionData.label} Etiquette &amp; Writing Protocol
          </h2>
          <p className="text-xs text-stone-500 font-light">
            Follow these practical guidelines for writing a thoughtful {occasionData.label.toLowerCase()} note:
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {content.etiquetteTips.map((tip, idx) => (
            <div key={idx} className="p-4 bg-white rounded-2xl border border-stone-200/60 space-y-1.5 shadow-2xs">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded">
                  0{idx + 1}
                </span>
                <h3 className="text-xs font-bold text-stone-900">{tip.title}</h3>
              </div>
              <p className="text-xs text-stone-600 font-light leading-relaxed pl-7">
                {tip.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* OCCASION-SPECIFIC GUIDANCE (700 TO 900 WORD EDITORIAL SECTION WITH PLACEHOLDERS) */}
      {content.extendedGuide && (
        <section className="bg-white border border-stone-200/90 rounded-3xl p-6 sm:p-8 space-y-5">
          <div className="border-b border-stone-200 pb-3 space-y-1">
            <h2 className="text-xl font-serif font-bold text-stone-950">
              {content.extendedGuide.heading}
            </h2>
            <p className="text-xs text-stone-600 font-light leading-relaxed">
              {content.extendedGuide.intro}
            </p>
          </div>
          <div className="space-y-4">
            {content.extendedGuide.sections.map((sec, idx) => (
              <div key={idx} className="p-4 rounded-2xl bg-amber-50/50 border border-amber-200/70 space-y-1.5">
                <h3 className="text-sm font-serif font-bold text-stone-900">{sec.title}</h3>
                <p className="text-xs text-stone-700 leading-relaxed font-light">{sec.body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FREQUENTLY ASKED QUESTIONS (FAQ) ACCORDION */}
      <section className="space-y-4">
        <div className="border-b border-stone-200 pb-3 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-serif font-bold text-stone-950">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-stone-500 font-light mt-0.5">
              Everything you need to know about designing, sending, and sharing {occasionData.label} cards.
            </p>
          </div>
          <HelpCircle size={20} className="text-stone-400" />
        </div>

        <div className="space-y-2.5">
          {content.faqs.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="bg-white border border-stone-200/90 rounded-2xl overflow-hidden transition"
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between gap-3 cursor-pointer hover:bg-stone-50 transition"
                >
                  <span className="text-xs font-bold text-stone-900">{faq.question}</span>
                  {isOpen ? <ChevronUp size={14} className="text-stone-500 shrink-0" /> : <ChevronDown size={14} className="text-stone-500 shrink-0" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-stone-600 leading-relaxed font-light border-t border-stone-100 pt-2 animate-fadeIn">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* RELATED CATEGORIES DIRECTORY (MINIMALIST) */}
      <PopularWishesDirectory
        currentCategory={occId}
        title="Explore Related Occasions"
        subtitle="Browse more digital cards with 3D folding envelopes and soothing acoustic soundtracks."
        limit={4}
      />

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