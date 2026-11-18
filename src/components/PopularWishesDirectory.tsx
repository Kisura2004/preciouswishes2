import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Heart, 
  Sparkles, 
  Gift, 
  Sun, 
  PartyPopper, 
  Award, 
  Smile, 
  Flame, 
  Feather, 
  Compass, 
  BookOpen, 
  Send,
  Coffee,
  Trees,
  ArrowRight
} from 'lucide-react';

export interface DirectoryItem {
  id: string;
  title: string;
  category: string;
  slug: string;
  description: string;
  anchorText: string;
  icon: React.ReactNode;
  badge?: string;
}

export const POPULAR_OCCASIONS_DIRECTORY: DirectoryItem[] = [
  {
    id: 'birthday',
    title: 'Birthday Greeting Cards',
    category: 'Celebration',
    slug: '/templates/birthday',
    anchorText: 'Send Birthday Cards & Wishes Online',
    description: 'Interactive 3D unboxing envelopes with popping confetti, celebratory fanfare melodies, and custom photo frames.',
    icon: <PartyPopper size={20} className="text-amber-500" />,
    badge: 'Most Popular'
  },
  {
    id: 'congratulations',
    title: 'Congratulations & Milestone E-Cards',
    category: 'Milestones',
    slug: '/templates/congratulations',
    anchorText: 'Create Congratulations & Graduation Cards',
    description: 'Celebrate academic graduations, career promotions, new home purchases, and personal victories with triumphant fanfare.',
    icon: <Award size={20} className="text-indigo-500" />,
    badge: 'Milestone'
  },
  {
    id: 'cheerup',
    title: 'Cheer Up a Friend & Virtual Sunshine Hugs',
    category: 'Encouragement',
    slug: '/cheerup-a-friend',
    anchorText: 'Cheer Up a Friend with Comforting Wishes',
    description: 'Deliver comforting sunshine vibes, peaceful acoustic chimes, and virtual hugs across the miles when loved ones need it most.',
    icon: <Sun size={20} className="text-amber-400" />,
    badge: 'Comfort'
  },
  {
    id: 'wedding',
    title: 'Wedding & Romantic Anniversary Keepsakes',
    category: 'Romance',
    slug: '/templates/wedding',
    anchorText: 'Design Wedding & Anniversary Keepsakes',
    description: 'Commemorate vows, romantic milestones, and lifelong love stories with timeless serif typography and gentle harp melodies.',
    icon: <Heart size={20} className="text-rose-500" />
  },
  {
    id: 'christmas',
    title: 'Christmas & Holiday Season Greetings',
    category: 'Festivals',
    slug: '/christmas-card',
    anchorText: 'Share Christmas & Holiday Greetings',
    description: 'Flickering warm fireplace aesthetics, snowy animations, golden bells, and cozy holiday carols delivered in one tap.',
    icon: <Trees size={20} className="text-emerald-500" />,
    badge: 'Seasonal'
  },
  {
    id: 'diwali',
    title: 'Deepawali & Diwali Festival of Lights',
    category: 'Festivals',
    slug: '/diwali-card',
    anchorText: 'Send Deepawali & Diwali Cards with Diyas',
    description: 'Flickering terracotta diyas, sacred rangoli mandalas, and sitar soundscapes spreading peace, prosperity, and joy.',
    icon: <Flame size={20} className="text-amber-600" />,
    badge: 'Festive'
  },
  {
    id: 'thankyou',
    title: 'Thank You & Appreciation Notes',
    category: 'Gratitude',
    slug: '/templates/thankyou',
    anchorText: 'Craft Thank You & Appreciation E-Cards',
    description: 'Express heartfelt thanks and sincere appreciation to mentors, colleagues, teachers, and compassionate friends.',
    icon: <Feather size={20} className="text-teal-500" />
  },
  {
    id: 'getwell',
    title: 'Get Well Soon & Restorative Healing Notes',
    category: 'Comfort',
    slug: '/templates/getwell',
    anchorText: 'Send Get Well Soon & Restorative Wishes',
    description: 'Quiet restorative strength, gentle botanical watercolor art, and thoughtful healing wishes for loved ones recovering.',
    icon: <Coffee size={20} className="text-emerald-600" />
  },
  {
    id: 'goodluck',
    title: 'Good Luck & Daily Victory Affirmations',
    category: 'Encouragement',
    slug: '/good-luck-wishes',
    anchorText: 'Wish Friends Good Luck & Victory',
    description: 'Victory horns, sparkling golden laurels, and motivating affirmations for job interviews, exams, and new adventures.',
    icon: <Sparkles size={20} className="text-amber-500" />
  },
  {
    id: 'wishes-library',
    title: 'Curated Wishes & Quotations Library',
    category: 'Resources',
    slug: '/wishes',
    anchorText: 'Explore Curated Wishes & Sentiments Library',
    description: 'Over 200+ human-crafted messages, literary quotes from Emily Dickinson and Mark Twain, and message length analyzer.',
    icon: <BookOpen size={20} className="text-sky-500" />,
    badge: 'Encyclopedia'
  },
  {
    id: 'wish-generator',
    title: 'Free Online Wish Maker & Generator',
    category: 'Instant Tools',
    slug: '/wish-generator',
    anchorText: 'Make Free Online Wishes in 5 Seconds',
    description: 'The effortless way to send daily love online. Pick an energetic vibe, enter recipient names, and share a 3D gift box instantly.',
    icon: <Gift size={20} className="text-rose-500" />
  },
  {
    id: 'template-gallery',
    title: 'Card Templates Gallery & Atelier Presets',
    category: 'Design Studio',
    slug: '/templates',
    anchorText: 'Browse 50+ Aesthetic Card Templates',
    description: 'Explore curated layouts across floral watercolors, Canva editorial aesthetics, Studio Ghibli vibes, and wax seal envelopes.',
    icon: <Compass size={20} className="text-indigo-500" />
  }
];

interface PopularWishesDirectoryProps {
  currentSlug?: string;
  currentCategory?: string;
  title?: string;
  subtitle?: string;
  limit?: number;
  className?: string;
}

export const PopularWishesDirectory: React.FC<PopularWishesDirectoryProps> = ({
  currentSlug,
  currentCategory,
  title = 'Popular Greeting Card Occasions & Digital Wishes',
  subtitle = 'Discover handcrafted digital greeting cards with interactive 3D envelope physics, procedural audio soundscapes, and instant shareable links. 100% free with zero paywalls.',
  limit = 8,
  className = ''
}) => {
  // Filter out current category/slug if provided so links encourage internal exploration
  const items = POPULAR_OCCASIONS_DIRECTORY.filter((item) => {
    if (currentSlug && item.slug.toLowerCase() === currentSlug.toLowerCase()) return false;
    if (currentCategory && item.id.toLowerCase() === currentCategory.toLowerCase()) return false;
    return true;
  }).slice(0, limit);

  return (
    <section 
      aria-label="Related greeting card occasions and digital wishes" 
      className={`rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-10 shadow-xs space-y-8 my-8 font-sans ${className}`}
    >
      {/* SECTION HEADER */}
      <div className="space-y-3 max-w-2xl">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 border border-amber-200/80 text-[10px] font-mono font-bold uppercase tracking-wider text-amber-900">
          <Sparkles size={12} className="text-amber-600" />
          <span>Internal Discovery Hub</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 tracking-tight leading-tight">
          {title}
        </h2>
        <p className="text-xs sm:text-sm text-stone-550 font-light leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* CRAWLABLE GRID WITH DESCRIPTIVE KEYWORD ANCHORS */}
      <nav aria-label="Popular occasions navigation" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        {items.map((item) => (
          <Link
            key={item.id}
            to={item.slug}
            className="group relative bg-stone-50/70 hover:bg-white border border-stone-200/80 hover:border-amber-400 rounded-2xl p-5 flex flex-col justify-between transition-all duration-200 shadow-2xs hover:shadow-md cursor-pointer"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="w-10 h-10 rounded-xl bg-white border border-stone-200/80 flex items-center justify-center shadow-3xs group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>
                {item.badge && (
                  <span className="text-[9px] font-mono font-bold uppercase tracking-wider bg-amber-100/80 text-amber-900 px-2 py-0.5 rounded-full border border-amber-200/60">
                    {item.badge}
                  </span>
                )}
              </div>

              <div>
                <span className="text-[10px] font-mono text-stone-400 uppercase tracking-widest block mb-0.5">
                  {item.category}
                </span>
                <h3 className="text-sm font-serif font-bold text-stone-900 group-hover:text-amber-700 transition-colors leading-snug">
                  {item.title}
                </h3>
              </div>

              <p className="text-[11px] text-stone-550 font-light leading-relaxed line-clamp-3">
                {item.description}
              </p>
            </div>

            <div className="pt-4 border-t border-stone-200/60 mt-4 flex items-center justify-between text-xs font-semibold text-amber-700 group-hover:text-amber-900">
              <span className="underline decoration-amber-300 group-hover:decoration-amber-600 transition-colors">
                {item.anchorText}
              </span>
              <ArrowRight size={13} className="transform group-hover:translate-x-1 transition-transform shrink-0 ml-1" />
            </div>
          </Link>
        ))}
      </nav>

      {/* QUICK KEYWORD TOPIC CLOUD */}
      <div className="pt-4 border-t border-stone-150 flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-400 mr-1">
          Explore Keyword Hubs:
        </span>
        <Link to="/birthday-card-generator" className="px-3 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-medium transition">
          Birthday Card Generator
        </Link>
        <Link to="/congratulations-card-generator" className="px-3 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-medium transition">
          Congratulations Card Generator
        </Link>
        <Link to="/cheerup-a-friend" className="px-3 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-medium transition">
          Cheer Up a Friend Wishes
        </Link>
        <Link to="/wish-generator" className="px-3 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-medium transition">
          Free Online Wish Maker
        </Link>
        <Link to="/wishes" className="px-3 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-medium transition">
          Wishes Library &amp; Quotes
        </Link>
        <Link to="/templates" className="px-3 py-1 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-medium transition">
          All Card Templates
        </Link>
        <Link to="/quick" className="px-3 py-1 rounded-full bg-amber-100 hover:bg-amber-200 text-amber-900 text-[11px] font-bold transition">
          5-Second Quick Wish
        </Link>
      </div>
    </section>
  );
};

export default PopularWishesDirectory;

