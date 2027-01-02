import React, { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, Copy, Check, Heart, PenTool, ArrowRight } from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { PopularWishesDirectory } from '../components/PopularWishesDirectory';
import {
  ENGLISH_WISHES_DATABASE,
  ENGLISH_WISH_GROUPS,
  EnglishWishItem,
} from '../data/wishesLibraryData';

export default function WishesLibrary() {
  const navigate = useNavigate();
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [selectedTone, setSelectedTone] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [includeAuthorAttribution, setIncludeAuthorAttribution] = useState<boolean>(false);
  const [analyzerText, setAnalyzerText] = useState<string>(
    'Wishing you a slow, sunny day filled with good food and laughter.'
  );

  const totalCount = ENGLISH_WISHES_DATABASE.length;

  const structuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Greeting Card Wishes and Messages | PreciousWishes',
      description: `Browse ${totalCount} ready-to-use English greeting card messages for birthdays, thank you notes, congratulations, get well wishes, anniversaries and New Year.`,
      url: 'https://preciouswishes.com/wishes',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ItemList',
      numberOfItems: totalCount,
      itemListElement: ENGLISH_WISHES_DATABASE.slice(0, 12).map((w, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: w.title,
        description: w.message,
      })),
    },
  ];

  useDocumentMetadata({
    title: 'Greeting Card Wishes and Messages',
    description: `Browse ${totalCount} English greeting card messages for birthdays, thank you notes, congratulations, get well wishes, anniversaries and New Year. Copy or send as a free card.`,
    keywords:
      'greeting card wishes, birthday messages, thank you messages, congratulations wishes, get well wishes, anniversary messages, New Year 2027 wishes',
    canonicalUrl: 'https://preciouswishes.com/wishes',
    structuredData,
  });

  const filteredWishes = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return ENGLISH_WISHES_DATABASE.filter((w) => {
      const matchOccasion = selectedOccasion === 'all' || w.occasion === selectedOccasion;
      const matchTone = selectedTone === 'all' || w.tone === selectedTone;
      const matchSearch =
        !q ||
        w.title.toLowerCase().includes(q) ||
        w.message.toLowerCase().includes(q) ||
        w.occasionLabel.toLowerCase().includes(q) ||
        (w.source || '').toLowerCase().includes(q);
      return matchOccasion && matchTone && matchSearch;
    });
  }, [selectedOccasion, selectedTone, searchQuery]);

  const handleCopy = (id: string, wish: EnglishWishItem) => {
    const textToCopy = wish.message + (includeAuthorAttribution && wish.source ? `\n\n(${wish.source})` : '');
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCreateCardWithWish = (wish: EnglishWishItem) => {
    const finalMsg = wish.message + (includeAuthorAttribution && wish.source ? `\n\n(${wish.source})` : '');
    const occParam = wish.occasion === 'thankyou' ? 'thank-you' : wish.occasion === 'getwell' ? 'get-well' : wish.occasion;
    navigate(`/create?msg=${encodeURIComponent(finalMsg)}&title=${encodeURIComponent(wish.title)}&occ=${encodeURIComponent(occParam)}`);
  };

  const wordCount = analyzerText.trim() ? analyzerText.trim().split(/\s+/).length : 0;
  const charCount = analyzerText.length;
  const readingTimeSec = Math.max(1, Math.round((wordCount / 200) * 60));
  const detectedTone = useMemo(() => {
    const lower = analyzerText.toLowerCase();
    if (lower.includes('cake') || lower.includes('joke') || lower.includes('thermostat') || lower.includes('cheers')) return 'Playful and Witty';
    if (lower.includes('grateful') || lower.includes('sincere') || lower.includes('colleague') || lower.includes('partnership')) return 'Formal and Respectful';
    if (lower.includes('love') || lower.includes('heart') || lower.includes('care') || lower.includes('bless')) return 'Heartfelt';
    return 'Warm and Balanced';
  }, [analyzerText]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10 font-sans">
      <div className="text-center space-y-4 max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 tracking-tight leading-tight">
          Greeting Card <span className="italic text-amber-700 font-light">Wishes and Messages</span>
        </h1>
        <p className="text-xs sm:text-sm font-light text-stone-600 leading-relaxed">
          Browse {totalCount} natural English messages for birthdays, thank you notes, congratulations, get well wishes, anniversaries and New Year. Copy any message or open it inside our free card studio.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
          <Link
            to="/wishes/sinhala"
            className="px-4 py-2 rounded-full bg-white border border-stone-200 hover:border-amber-400 text-xs font-semibold text-stone-800 transition"
          >
            Sinhala Wishes Hub
          </Link>
          <Link
            to="/wishes/tamil"
            className="px-4 py-2 rounded-full bg-white border border-stone-200 hover:border-amber-400 text-xs font-semibold text-stone-800 transition"
          >
            Tamil Wishes Hub
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
        <div className="relative">
          <Search size={16} className="absolute left-4 top-3.5 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search wishes by keyword, occasion or author..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          <button
            type="button"
            onClick={() => setSelectedOccasion('all')}
            className={`px-3.5 py-1.5 rounded-xl font-medium transition cursor-pointer whitespace-nowrap text-xs ${
              selectedOccasion === 'all' ? 'bg-stone-900 text-white shadow-xs' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            All Occasions ({totalCount})
          </button>
          {ENGLISH_WISH_GROUPS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedOccasion(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl font-medium transition cursor-pointer whitespace-nowrap text-xs ${
                selectedOccasion === cat.id ? 'bg-stone-900 text-white shadow-xs' : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-stone-100 text-[11px]">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-stone-500 font-mono uppercase font-bold text-[10px]">Tone:</span>
            {['all', 'heartfelt', 'humorous', 'short', 'formal'].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setSelectedTone(t)}
                className={`px-2.5 py-1 rounded-lg capitalize transition cursor-pointer ${
                  selectedTone === t
                    ? 'bg-amber-100 text-amber-900 font-bold border border-amber-300'
                    : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5 bg-amber-50/70 border border-amber-200/80 rounded-xl px-3 py-1.5 self-start sm:self-auto">
            <span className="text-xs font-medium text-stone-700">Include quote author on card:</span>
            <button
              type="button"
              role="switch"
              aria-checked={includeAuthorAttribution}
              onClick={() => setIncludeAuthorAttribution(!includeAuthorAttribution)}
              className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full transition-colors duration-200 ease-in-out border ${
                includeAuthorAttribution ? 'bg-amber-700 border-amber-800' : 'bg-stone-300 border-stone-400'
              }`}
            >
              <span
                aria-hidden="true"
                className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow-xs transition duration-200 ease-in-out ${
                  includeAuthorAttribution ? 'translate-x-5' : 'translate-x-0.5'
                }`}
              />
            </button>
            <span className="font-bold text-[10px] uppercase font-mono w-7 text-stone-700">
              {includeAuthorAttribution ? 'ON' : 'OFF'}
            </span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredWishes.map((wish) => (
          <article
            key={wish.id}
            className="group rounded-3xl bg-white border border-stone-200 p-6 flex flex-col justify-between space-y-4 hover:border-amber-400 hover:shadow-md transition-all duration-200"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-stone-500">
                  {wish.occasionLabel}
                </span>
                <span className="text-[10px] text-amber-800 font-mono tracking-wider uppercase font-semibold">
                  {wish.tone}
                </span>
              </div>

              <h2 className="text-base font-serif font-bold text-stone-900">{wish.title}</h2>

              {wish.source && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-medium bg-amber-50 text-amber-900 border border-amber-200">
                    <span>Source:</span>
                    <strong className="font-bold">{wish.source}</strong>
                  </span>
                </div>
              )}

              <p className="text-xs sm:text-sm text-stone-700 leading-relaxed font-light italic">
                &ldquo;{wish.message}&rdquo;
                {includeAuthorAttribution && wish.source && (
                  <span className="block mt-1 font-serif font-semibold text-stone-900 not-italic">
                    ({wish.source})
                  </span>
                )}
              </p>
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleCopy(wish.id, wish)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition cursor-pointer"
              >
                {copiedId === wish.id ? (
                  <>
                    <Check size={12} className="text-emerald-700" />
                    <span className="text-emerald-800 font-bold">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy size={12} className="text-stone-500" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCreateCardWithWish(wish)}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 text-xs font-bold transition shadow-xs cursor-pointer"
              >
                <Heart size={12} />
                <span>Create Card with This</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      <section className="rounded-3xl bg-white border border-stone-200 p-8 shadow-xs space-y-6">
        <div className="border-b border-stone-100 pb-4 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-700 uppercase">
            <PenTool size={14} />
            <span>Message Helper</span>
          </div>
          <h2 className="text-xl font-serif font-bold text-stone-900">
            Card Message Length and Tone Checker
          </h2>
          <p className="text-xs text-stone-600 font-light">
            Paste your note below to check word count, reading rhythm and detected tone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-2 space-y-2">
            <textarea
              rows={4}
              value={analyzerText}
              onChange={(e) => setAnalyzerText(e.target.value)}
              placeholder="Write your greeting card message here..."
              className="w-full p-4 rounded-2xl border border-stone-300 text-xs text-stone-800 bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
            />
            <p className="text-[11px] text-stone-500 font-light">
              Tip: messages between <strong>25 and 55 words</strong> sit cleanly inside a portrait folding card.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-stone-200/80 pb-2">
              <span className="text-stone-600">Words</span>
              <span className="font-mono font-bold text-stone-900 text-sm">{wordCount}</span>
            </div>
            <div className="flex items-center justify-between border-b border-stone-200/80 pb-2">
              <span className="text-stone-600">Characters</span>
              <span className="font-mono font-bold text-stone-900">{charCount}</span>
            </div>
            <div className="flex items-center justify-between border-b border-stone-200/80 pb-2">
              <span className="text-stone-600">Read time</span>
              <span className="font-mono font-bold text-stone-900">{readingTimeSec}s</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-600">Tone</span>
              <span className="font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md text-[11px]">
                {detectedTone}
              </span>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => navigate(`/create?msg=${encodeURIComponent(analyzerText)}`)}
                className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Open in Card Studio</span>
                <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </section>

      <PopularWishesDirectory
        title="Turn any message into a folding card"
        subtitle="Pick an occasion below to open your words inside a free digital card with a private WhatsApp link."
        limit={8}
      />
    </div>
  );
}
