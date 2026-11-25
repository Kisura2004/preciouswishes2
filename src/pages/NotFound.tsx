import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Home, 
  Search, 
  Sparkles, 
  Gift, 
  PartyPopper, 
  Award, 
  Sun, 
  Heart, 
  Flame, 
  Trees, 
  Feather, 
  BookOpen, 
  ArrowRight,
  Compass,
  HelpCircle,
  Mail,
  Leaf
} from 'lucide-react';
import { useDocumentMetadata } from '../hooks/useDocumentMetadata';
import { CatHeartLogo } from '../components/CatHeartLogo';

export default function NotFound() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  useDocumentMetadata({
    title: "Page Not Found (404) - Explore Free Greeting Cards",
    description: "The page you are looking for has moved or does not exist. Browse our free digital greeting cards, 3D birthday wishes, and heartfelt e-cards.",
    noindex: true // Google guidelines recommend 404 pages not be indexed as content
  });

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/templates?q=${encodeURIComponent(searchQuery.trim())}`);
    } else {
      navigate('/templates');
    }
  };

  const topCategories = [
    {
      title: 'Birthday Cards & Wishes',
      slug: '/templates/birthday',
      description: 'Popping confetti, fanfare music, and personalized photo frames.',
      icon: <PartyPopper size={20} className="text-amber-500" />
    },
    {
      title: 'Congratulations & Graduations',
      slug: '/templates/congratulations',
      description: 'Celebrate career victories, graduations, and achievements.',
      icon: <Award size={20} className="text-indigo-500" />
    },
    {
      title: 'Cheer Up a Friend',
      slug: '/cheerup-a-friend',
      description: 'Comforting sunshine vibes, peaceful chimes, and virtual hugs.',
      icon: <Sun size={20} className="text-amber-400" />
    },
    {
      title: 'Wedding & Anniversary Keepsakes',
      slug: '/templates/wedding',
      description: 'Commemorate enduring love stories with gentle harp soundscapes.',
      icon: <Heart size={20} className="text-rose-500" />
    },
    {
      title: 'Thanksgiving & Autumn Cards',
      slug: '/thanksgiving',
      description: 'Cozy 35mm autumn photography, gratitude notes, and acoustic folk melodies.',
      icon: <Leaf size={20} className="text-amber-700" />
    },
    {
      title: 'Deepawali & Diwali Wishes',
      slug: '/diwali-card',
      description: 'Flickering terracotta diyas, sacred rangolis, and festive sitar.',
      icon: <Flame size={20} className="text-amber-600" />
    },
    {
      title: 'Thank You & Appreciation',
      slug: '/templates/thankyou',
      description: 'Express sincere gratitude to mentors, friends, and helpers.',
      icon: <Feather size={20} className="text-teal-500" />
    },
    {
      title: 'Curated Wishes & Quotes Library',
      slug: '/wishes',
      description: 'Browse 200+ heartfelt sentiments and literary quotes.',
      icon: <BookOpen size={20} className="text-sky-500" />
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-12 sm:py-16 px-4 sm:px-6 lg:px-8 space-y-12 font-sans select-none animate-fadeIn text-stone-900">
      
      {/* 1. 404 HERO BANNER */}
      <div className="text-center space-y-5 max-w-xl mx-auto">
        <div className="mx-auto w-20 h-20 rounded-3xl bg-amber-50 border border-amber-200/80 flex items-center justify-center shadow-xs">
          <CatHeartLogo size={48} />
        </div>

        <div className="space-y-2">
          <span className="text-[11px] font-mono font-bold tracking-widest text-amber-800 uppercase bg-amber-100/70 px-3 py-1 rounded-full border border-amber-200/80">
            Error 404 • Destination Not Found
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-stone-950 tracking-tight leading-tight">
            Looks Like This Card Has Flown Away
          </h1>
          <p className="text-xs sm:text-sm text-stone-550 leading-relaxed font-light">
            We couldn't locate the exact page you requested. It might have been updated, relocated, or expired. Don't worry — all our greeting card studios, presets, and wishes are right here.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Link 
            to="/"
            className="inline-flex items-center gap-2 rounded-full bg-stone-950 hover:bg-stone-900 text-white px-6 py-3 text-xs font-bold transition shadow-xs active:scale-97 cursor-pointer"
          >
            <Home size={14} className="text-amber-400" />
            <span>Return to Homepage</span>
          </Link>
          <Link 
            to="/quick"
            className="inline-flex items-center gap-2 rounded-full bg-amber-400 hover:bg-amber-300 text-stone-950 px-6 py-3 text-xs font-bold transition shadow-xs active:scale-97 cursor-pointer"
          >
            <Sparkles size={14} />
            <span>Open Quick Wish Creator</span>
          </Link>
          <Link 
            to="/templates"
            className="inline-flex items-center gap-2 rounded-full bg-white hover:bg-stone-100 border border-stone-200 text-stone-800 px-6 py-3 text-xs font-bold transition shadow-2xs active:scale-97 cursor-pointer"
          >
            <Compass size={14} />
            <span>Explore All Templates</span>
          </Link>
        </div>
      </div>

      {/* 2. DIRECTORY SEARCH BAR */}
      <div className="max-w-lg mx-auto bg-white p-3 rounded-2xl border border-stone-200/90 shadow-2xs">
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
          <div className="relative flex-1">
            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search cards (e.g. birthday, wedding, diwali)..."
              className="w-full pl-9 pr-3 py-2 text-xs text-stone-800 placeholder-stone-400 bg-stone-50 border border-stone-200 rounded-xl focus:outline-none focus:bg-white focus:border-stone-900 transition"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition cursor-pointer shrink-0"
          >
            Search
          </button>
        </form>
      </div>

      {/* 3. POPULAR OCCASIONS RECOVERY DIRECTORY (BOT & USER HUB) */}
      <section aria-label="Explore popular card categories" className="rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-stone-150 pb-4">
          <h2 className="text-lg sm:text-xl font-serif font-bold text-stone-900 tracking-tight">
            Explore Popular Greeting Card Categories
          </h2>
          <p className="text-xs text-stone-500 font-light mt-0.5">
            Click any category below to immediately browse handcrafted digital cards and sentiments:
          </p>
        </div>

        <nav aria-label="Top categories navigation" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {topCategories.map((cat) => (
            <Link
              key={cat.slug}
              to={cat.slug}
              className="group p-4 rounded-2xl bg-stone-50/80 hover:bg-white border border-stone-200/80 hover:border-amber-400 transition-all duration-200 flex flex-col justify-between space-y-3 shadow-3xs hover:shadow-xs cursor-pointer"
            >
              <div className="space-y-2">
                <div className="w-9 h-9 rounded-xl bg-white border border-stone-200 flex items-center justify-center group-hover:scale-105 transition-transform">
                  {cat.icon}
                </div>
                <h3 className="text-xs font-serif font-bold text-stone-900 group-hover:text-amber-800 transition-colors leading-snug">
                  {cat.title}
                </h3>
                <p className="text-[11px] text-stone-550 font-light leading-relaxed line-clamp-2">
                  {cat.description}
                </p>
              </div>

              <div className="pt-2 border-t border-stone-200/60 flex items-center justify-between text-[11px] font-semibold text-amber-800 group-hover:text-amber-950">
                <span>Browse Cards</span>
                <ArrowRight size={12} className="transform group-hover:translate-x-0.5 transition-transform" />
              </div>
            </Link>
          ))}
        </nav>
      </section>

      {/* 4. HELP & SUPPORT NOTICE */}
      <div className="rounded-2xl bg-stone-100/70 border border-stone-200/80 p-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-600">
        <div className="flex items-center gap-3">
          <HelpCircle size={18} className="text-stone-400 shrink-0" />
          <p className="font-light">
            Looking for a specific recipient card link? Card URLs contain embedded state parameters. If the link was cut off, ask the sender to resend the full URL.
          </p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <Link to="/faq" className="underline font-semibold hover:text-stone-950">Help FAQ</Link>
          <span className="text-stone-300">•</span>
          <Link to="/contact" className="underline font-semibold hover:text-stone-950">Contact Support</Link>
        </div>
      </div>

    </div>
  );
}
