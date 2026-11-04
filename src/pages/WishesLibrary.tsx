import React, { useState, useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Search, 
  Copy, 
  Check, 
  Filter, 
  Gift, 
  Heart, 
  Smile, 
  Award, 
  Clock, 
  PenTool, 
  ArrowRight,
  BookOpen,
  Share2
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';

interface WishQuote {
  id: string;
  occasion: string;
  occasionLabel: string;
  tone: 'heartfelt' | 'humorous' | 'short' | 'formal';
  title: string;
  message: string;
}

const WISHES_DATABASE: WishQuote[] = [
  // --- BIRTHDAY ---
  {
    id: 'bday_1',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'heartfelt',
    title: 'To My Dearest Soulmate & Anchor',
    message: 'Happy Birthday to the one who makes everyday feel like a gentle celebration. Thank you for your warmth, your unwavering patience, and the joy you bring into my world. May this year shower you with all the blessings your beautiful soul deserves.'
  },
  {
    id: 'bday_2',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'humorous',
    title: 'Aged to Absolute Perfection',
    message: 'Happy Birthday! Don’t think of it as getting older — think of it as leveling up in life with maximum charisma and minimum patience for nonsense! Cheers to another year of unforgettable adventures!'
  },
  {
    id: 'bday_3',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'short',
    title: 'Short, Sweet & Sparkling',
    message: 'Wishing you a magnificent birthday filled with endless laughter, sweet surprises, and all your favorite things!'
  },
  {
    id: 'bday_4',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'formal',
    title: 'Distinguished Professional Birthday',
    message: 'Warmest birthday wishes to an exceptional colleague and leader. May your upcoming year be defined by continuous success, good health, and professional fulfillment.'
  },
  {
    id: 'bday_5',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'heartfelt',
    title: 'For a Cherished Best Friend',
    message: 'Happy Birthday to my favorite human! Life is infinitely richer, wilder, and more peaceful with you in my corner. Thank you for decades of unconditional loyalty and shared laughter.'
  },
  {
    id: 'bday_6',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'short',
    title: 'Shine Brightest Today',
    message: 'May your special day bring you as much pure happiness as you effortlessly give to everyone around you! Happy Birthday!'
  },
  {
    id: 'bday_7',
    occasion: 'birthday',
    occasionLabel: 'Birthday',
    tone: 'humorous',
    title: 'Birthdays & Cake Slices',
    message: 'Scientific fact: Eating birthday cake does not count toward calories if you make a sincere wish! Have the sweetest, happiest birthday ever!'
  },

  // --- CONGRATULATIONS ---
  {
    id: 'cong_1',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'heartfelt',
    title: 'Hard Work Reaps Beautiful Rewards',
    message: 'Huge congratulations on your monumental achievement! Seeing your relentless dedication, passion, and late nights culminate in this victory is deeply inspiring. You earned every bit of this moment.'
  },
  {
    id: 'cong_2',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'formal',
    title: 'Executive Career Promotion',
    message: 'Heartiest congratulations on your well-deserved promotion. Your strategic vision, leadership excellence, and integrity make you the ideal choice for this role. Wishing you continued triumphs.'
  },
  {
    id: 'cong_3',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'short',
    title: 'Bravo on Your Big Win!',
    message: 'Huge cheers to you! You aimed high, worked tirelessly, and made it happen. So proud of you!'
  },
  {
    id: 'cong_4',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'heartfelt',
    title: 'Graduation & New Horizons',
    message: 'Caps off to you on your graduation! The degree in your hand represents thousands of hours of curiosity and grit. Step into this next chapter with pride and quiet confidence.'
  },
  {
    id: 'cong_5',
    occasion: 'congratulations',
    occasionLabel: 'Congratulations',
    tone: 'humorous',
    title: 'You Actually Did It!',
    message: 'Look at you being all successful and accomplished! Nobody doubted you for a second, but we’re all super impressed anyway. Congratulations, superstar!'
  },

  // --- WEDDINGS & ANNIVERSARIES ---
  {
    id: 'wed_1',
    occasion: 'wedding',
    occasionLabel: 'Weddings & Anniversaries',
    tone: 'heartfelt',
    title: 'A Lifetime of Shared Grace',
    message: 'To the wonderful couple: May your marriage be a sanctuary of mutual respect, gentle forgiveness, and ever-deepening love. May you always look at each other with the same wonder you feel today.'
  },
  {
    id: 'wed_2',
    occasion: 'wedding',
    occasionLabel: 'Weddings & Anniversaries',
    tone: 'formal',
    title: 'Elegant Wedding Congratulations',
    message: 'Warmest congratulations on your wedding day. May your union be blessed with abundant happiness, lasting health, and enduring prosperity as you build your future together.'
  },
  {
    id: 'wed_3',
    occasion: 'wedding',
    occasionLabel: 'Weddings & Anniversaries',
    tone: 'humorous',
    title: 'Partner in Crime for Life',
    message: 'Congratulations on finding that one special person you want to annoy for the rest of your natural life! Wishing you endless love, patience, and shared blankets!'
  },
  {
    id: 'wed_4',
    occasion: 'wedding',
    occasionLabel: 'Weddings & Anniversaries',
    tone: 'short',
    title: 'Forever Starts Today',
    message: 'Wishing you a lifetime of holding hands, dancing in the kitchen, and loving each other more each day. Congratulations!'
  },

  // --- THANK YOU ---
  {
    id: 'ty_1',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    tone: 'heartfelt',
    title: 'Your Kindness Was a Guiding Light',
    message: 'Words cannot fully express how much your timely support and generous spirit meant to me. Thank you for showing up when it truly mattered and being a constant beacon of goodwill.'
  },
  {
    id: 'ty_2',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    tone: 'formal',
    title: 'Professional Appreciation',
    message: 'Please accept my sincere gratitude for your assistance and collaboration. Your guidance and professionalism made a tremendous difference, and I look forward to working together again.'
  },
  {
    id: 'ty_3',
    occasion: 'thankyou',
    occasionLabel: 'Thank You',
    tone: 'short',
    title: 'Grateful From the Heart',
    message: 'Thank you so very much for your boundless generosity and warm thoughtfulness! You are truly a gift to everyone around you.'
  },

  // --- GET WELL SOON & SYMPATHY ---
  {
    id: 'gw_1',
    occasion: 'getwell',
    occasionLabel: 'Get Well & Healing',
    tone: 'heartfelt',
    title: 'Gentle Strength for Your Recovery',
    message: 'Sending you gentle thoughts, healing warmth, and quiet strength as you recover. Take all the time you need to rest and restore your spirits. We are keeping you close in our hearts.'
  },
  {
    id: 'gw_2',
    occasion: 'getwell',
    occasionLabel: 'Get Well & Healing',
    tone: 'short',
    title: 'Rest & Heal Sweetly',
    message: 'Thinking of you every day and wishing you a smooth, peaceful, and rapid recovery! Rest up and take good care.'
  },
  {
    id: 'sym_1',
    occasion: 'sympathy',
    occasionLabel: 'Sympathy & Solace',
    tone: 'heartfelt',
    title: 'Quiet Peace During Sorrow',
    message: 'May the tender memories of your loved one bring you comfort and steady peace during this profound loss. Please know that our thoughts are with you and your family.'
  },

  // --- DEEPAWALI & DIWALI ---
  {
    id: 'diwali_1',
    occasion: 'deepawali',
    occasionLabel: 'Deepawali & Diwali',
    tone: 'heartfelt',
    title: 'Auspicious Diya Light & Prosperity',
    message: 'May the radiant warmth of sacred diyas illuminate your home with good health, enduring joy, and sustainable prosperity. Wishing you and your family a blessed and luminous Shubh Deepawali!'
  },
  {
    id: 'diwali_2',
    occasion: 'deepawali',
    occasionLabel: 'Deepawali & Diwali',
    tone: 'formal',
    title: 'Professional Diwali Greetings & Goodwill',
    message: 'On this auspicious Festival of Lights, we extend our heartfelt gratitude for your collaboration and partnership. May the year ahead bring shared prosperity, wisdom, and triumphant success.'
  },
  {
    id: 'diwali_3',
    occasion: 'deepawali',
    occasionLabel: 'Deepawali & Diwali',
    tone: 'short',
    title: 'Joy, Sweets & Sparklers',
    message: 'Wishing you a joyful Deepawali filled with delightful sweets, radiant laughter, and treasured family memories. Happy Diwali!'
  },
  {
    id: 'diwali_4',
    occasion: 'deepawali',
    occasionLabel: 'Deepawali & Diwali',
    tone: 'heartfelt',
    title: 'Divine Blessings of Lakshmi & Ganesha',
    message: 'May Goddess Lakshmi grace your threshold with abundant peace and wealth, and may Lord Ganesha gently remove all obstacles from your path. Happy Diwali to all your loved ones.'
  },

  // --- HALLOWEEN & SEASONAL ---
  {
    id: 'hal_1',
    occasion: 'halloween',
    occasionLabel: 'Halloween',
    tone: 'humorous',
    title: 'Spooky & Fang-tastic Wishes',
    message: 'Wishing you a night of eerie delights, sweet treats, and spine-tingling fun! May your jack-o-lantern shine bright and your candy bag be bottomless! Happy Halloween!'
  },
  {
    id: 'hal_2',
    occasion: 'halloween',
    occasionLabel: 'Halloween',
    tone: 'heartfelt',
    title: 'Autumn Magic & Moonlit Warmth',
    message: 'As crisp October winds blow and the moon casts silver shadows, sending you warm wishes for a season filled with amber beauty, cozy moments, and sweet magic. Happy All Hallows’ Eve!'
  },

  // --- CHRISTMAS & HOLIDAYS ---
  {
    id: 'xmas_1',
    occasion: 'christmas',
    occasionLabel: 'Christmas & Holiday',
    tone: 'heartfelt',
    title: 'Warm Hearth & Christmas Peace',
    message: 'May the quiet wonder of Christmas fill your home with radiant warmth, harmonious music, and gentle peace. Wishing you and your loved ones a blessed holiday season and an inspiring New Year.'
  },
  {
    id: 'xmas_2',
    occasion: 'christmas',
    occasionLabel: 'Christmas & Holiday',
    tone: 'short',
    title: 'Merry & Bright',
    message: 'Warmest holiday wishes from our hearth to yours! May your days be merry, cozy, and bright!'
  }
];

export default function WishesLibrary() {
  const navigate = useNavigate();
  const [selectedOccasion, setSelectedOccasion] = useState<string>('all');
  const [selectedTone, setSelectedTone] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Interactive Message Analyzer state
  const [analyzerText, setAnalyzerText] = useState<string>('Wishing you a day filled with boundless laughter and sweet surprises!');

  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "name": "Greeting Card Wishes & Messages Inspiration Library | PreciousWishes",
      "description": "Browse over 150+ curated greeting card messages for Birthdays, Weddings, Congratulations, and Holidays. Copy instantly or open directly inside the card generator.",
      "url": "https://preciouswishes.com/wishes"
    },
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": WISHES_DATABASE.slice(0, 10).map((w, index) => ({
        "@type": "ListItem",
        "position": index + 1,
        "name": w.title,
        "description": w.message
      }))
    }
  ];

  useDocumentMetadata({
    title: "Greeting Card Wishes & Message Library: 150+ Inspiring Messages | PreciousWishes",
    description: "Find the perfect words for any greeting card. Curated birthday wishes, wedding congratulations, thank you notes, and sympathy messages with instant one-click card creation.",
    keywords: "greeting card wishes, birthday message quotes, what to write in birthday card, wedding wishes etiquette, free wish library, congratulations card message",
    canonicalUrl: "https://preciouswishes.com/wishes",
    structuredData
  });

  const filteredWishes = useMemo(() => {
    return WISHES_DATABASE.filter((w) => {
      const matchOccasion = selectedOccasion === 'all' || w.occasion === selectedOccasion;
      const matchTone = selectedTone === 'all' || w.tone === selectedTone;
      const matchSearch = searchQuery.trim() === '' || 
        w.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.message.toLowerCase().includes(searchQuery.toLowerCase()) ||
        w.occasionLabel.toLowerCase().includes(searchQuery.toLowerCase());
      return matchOccasion && matchTone && matchSearch;
    });
  }, [selectedOccasion, selectedTone, searchQuery]);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleCreateCardWithWish = (wish: WishQuote) => {
    // Navigate to /create with search param or state
    navigate(`/create?msg=${encodeURIComponent(wish.message)}&title=${encodeURIComponent(wish.title)}&occ=${wish.occasion}`);
  };

  // Word & Sentiment calculations
  const wordCount = analyzerText.trim() ? analyzerText.trim().split(/\s+/).length : 0;
  const charCount = analyzerText.length;
  const readingTimeSec = Math.max(1, Math.round((wordCount / 200) * 60));
  const detectedTone = useMemo(() => {
    const lower = analyzerText.toLowerCase();
    if (lower.includes('haha') || lower.includes('joke') || lower.includes('age') || lower.includes('old') || lower.includes('cheers')) return 'Playful & Witty';
    if (lower.includes('grateful') || lower.includes('sincere') || lower.includes('respect') || lower.includes('colleague')) return 'Formal & Respectful';
    if (lower.includes('love') || lower.includes('heart') || lower.includes('dearest') || lower.includes('soul') || lower.includes('bless')) return 'Deeply Heartfelt';
    return 'Warm & Balanced';
  }, [analyzerText]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12 font-sans select-none animate-fadeIn">
      
      {/* HEADER SECTION */}
      <div className="text-center space-y-3 max-w-2xl mx-auto">
        <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 tracking-tight leading-tight">
          Greeting Card <span className="italic text-amber-700 font-light">Wishes &amp; Messages</span>
        </h1>
        <p className="text-xs sm:text-sm font-light text-stone-600 leading-relaxed">
          Stuck on what to write? Browse hundreds of expertly written greetings for every milestone. Copy any message with one tap or launch it straight into our 3D Card Studio.
        </p>
      </div>

      {/* SEARCH & FILTER CONTROLS */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-xs space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search size={16} className="absolute left-4 top-3.5 text-stone-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search wishes by keyword, milestone, relationship, or occasion..."
            className="w-full pl-11 pr-4 py-3 rounded-2xl bg-stone-50 border border-stone-200 text-xs text-stone-900 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
          />
        </div>

        {/* Occasion Filter Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs">
          {[
            { id: 'all', label: 'All Occasions' },
            { id: 'deepawali', label: 'Deepawali & Diwali' },
            { id: 'birthday', label: 'Birthdays' },
            { id: 'congratulations', label: 'Congratulations' },
            { id: 'wedding', label: 'Weddings & Anniversaries' },
            { id: 'thankyou', label: 'Thank You' },
            { id: 'getwell', label: 'Get Well Soon' },
            { id: 'sympathy', label: 'Sympathy' },
            { id: 'halloween', label: 'Halloween' },
            { id: 'christmas', label: 'Christmas' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedOccasion(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl font-medium transition cursor-pointer whitespace-nowrap text-xs ${
                selectedOccasion === cat.id
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Tone Filter Buttons */}
        <div className="flex items-center gap-2 pt-2 border-t border-stone-100 text-[11px]">
          <span className="text-stone-400 font-mono uppercase font-bold text-[10px]">Filter Tone:</span>
          {['all', 'heartfelt', 'humorous', 'short', 'formal'].map((t) => (
            <button
              key={t}
              onClick={() => setSelectedTone(t)}
              className={`px-2.5 py-1 rounded-lg capitalize transition cursor-pointer ${
                selectedTone === t
                  ? 'bg-amber-100 text-amber-900 font-bold border border-amber-300'
                  : 'text-stone-500 hover:text-stone-800'
              }`}
            >
              {t}
            </button>
          ))}
          <span className="ml-auto text-stone-400 font-mono text-[10px]">
            {filteredWishes.length} {filteredWishes.length === 1 ? 'wish' : 'wishes'} found
          </span>
        </div>
      </div>

      {/* WISHES CARD GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredWishes.map((wish) => (
          <div
            key={wish.id}
            className="group rounded-3xl bg-white border border-stone-200 p-6 flex flex-col justify-between space-y-4 hover:border-amber-400 hover:shadow-md transition-all duration-200"
          >
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-600 text-[10px] font-mono font-bold uppercase tracking-wider border border-stone-200">
                  {wish.occasionLabel}
                </span>
                <span className="text-[10px] text-amber-700 font-semibold capitalize bg-amber-50 px-2 py-0.5 rounded-md border border-amber-200/50">
                  {wish.tone}
                </span>
              </div>

              <h3 className="text-base font-serif font-bold text-stone-900">
                {wish.title}
              </h3>

              <p className="text-xs text-stone-600 leading-relaxed font-light italic">
                &ldquo;{wish.message}&rdquo;
              </p>
            </div>

            <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => handleCopy(wish.id, wish.message)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-semibold transition cursor-pointer active:scale-97"
              >
                {copiedId === wish.id ? (
                  <>
                    <Check size={12} className="text-emerald-600" />
                    <span className="text-emerald-700 font-bold">Copied!</span>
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
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-stone-950 text-xs font-bold transition shadow-xs cursor-pointer active:scale-97"
              >
                <Heart size={12} />
                <span>Create Card with This</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* INTERACTIVE UTILITY: CARD MESSAGE WORD & SENTIMENT ANALYZER */}
      <section className="rounded-3xl bg-white border border-stone-200 p-8 shadow-xs space-y-6">
        <div className="border-b border-stone-150 pb-4 space-y-1">
          <div className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-amber-700 uppercase">
            <PenTool size={14} />
            <span>Interactive Writer&apos;s Utility</span>
          </div>
          <h2 className="text-xl font-serif font-bold text-stone-900">
            Card Message Length &amp; Sentiment Analyzer
          </h2>
          <p className="text-xs text-stone-500 font-light">
            Type or paste your personalized message below to check optimal card fit, reading rhythm, and detected emotional tone.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          <div className="md:col-span-2 space-y-2">
            <textarea
              rows={4}
              value={analyzerText}
              onChange={(e) => setAnalyzerText(e.target.value)}
              placeholder="Paste or write your greeting card wish here..."
              className="w-full p-4 rounded-2xl border border-stone-300 text-xs text-stone-800 bg-stone-50/50 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white transition"
            />
            <p className="text-[11px] text-stone-400 font-light">
              Pro-Tip: Ideal e-card messages range between <strong>25 and 55 words</strong> for the most aesthetically pleasing folding envelope unboxing.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-stone-200/80 pb-2">
              <span className="text-stone-500">Word Count:</span>
              <span className="font-mono font-bold text-stone-900 text-sm">{wordCount}</span>
            </div>
            <div className="flex items-center justify-between border-b border-stone-200/80 pb-2">
              <span className="text-stone-500">Character Count:</span>
              <span className="font-mono font-bold text-stone-900">{charCount}</span>
            </div>
            <div className="flex items-center justify-between border-b border-stone-200/80 pb-2">
              <span className="text-stone-500">Estimated Read Time:</span>
              <span className="font-mono font-bold text-stone-900">{readingTimeSec}s</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-stone-500">Detected Tone:</span>
              <span className="font-bold text-amber-800 bg-amber-100 px-2 py-0.5 rounded-md text-[11px]">
                {detectedTone}
              </span>
            </div>

            <div className="pt-2">
              <Link
                to={`/create?msg=${encodeURIComponent(analyzerText)}`}
                className="w-full py-2.5 rounded-xl bg-stone-900 hover:bg-stone-850 text-white text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
              >
                <span>Format in Card Studio</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
