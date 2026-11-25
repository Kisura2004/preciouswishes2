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
  ArrowRight,
  Leaf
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
    id: 'thanksgiving',
    title: 'Thanksgiving & Cozy Autumn Greetings',
    category: 'Seasonal Special',
    slug: '/thanksgiving',
    anchorText: 'Send Thanksgiving & Gratitude Cards',
    description: 'Heirloom linen tablescapes, spiced cider 35mm film art, pressed oak botanicals, and acoustic folk melodies in a 3D wax-seal envelope.',
    icon: <Leaf size={20} className="text-amber-700" />,
    badge: 'Thanksgiving Special'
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
  title = 'Explore More Occasions',
  subtitle = 'Discover handcrafted 3D greeting cards with soothing music and instant short links.',
  limit = 4,
  className = ''
}) => {
  // Filter out current category/slug if provided so links encourage internal exploration
  const items = POPULAR_OCCASIONS_DIRECTORY.filter((item) => {
    if (currentSlug && item.slug.toLowerCase() === currentSlug.toLowerCase()) return false;
    if (currentCategory && item.id.toLowerCase() === currentCategory.toLowerCase()) return false;
    return true;
  }).slice(0, Math.min(limit, 4));

  return (
    <section
      aria-label="Related greeting card occasions and digital wishes"
      className={`rounded-3xl bg-white border border-stone-200/90 p-6 sm:p-8 shadow-xs space-y-5 my-6 font-sans ${className}`}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div className="space-y-1 max-w-xl">
          <h2 className="text-xl sm:text-2xl font-serif text-stone-900 tracking-tight leading-tight">
            {title}
          </h2>
          <p className="text-xs text-stone-500 font-light leading-relaxed">
            {subtitle}
          </p>
        </div>
        <Link
          to="/templates"
          className="text-xs font-bold text-amber-800 hover:text-amber-950 inline-flex items-center gap-1 shrink-0"
        >
          <span>All Templates</span>
          <ArrowRight size={12} />
        </Link>
      </div>

      <nav aria-label="Popular occasions navigation" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
        {items.map((item) => (
          <Link
            key={item.id}
            to={item.slug}
            className="group bg-stone-50/70 hover:bg-white border border-stone-200/80 hover:border-amber-400 rounded-2xl p-4 flex flex-col justify-between transition-all duration-200 shadow-2xs hover:shadow-sm cursor-pointer gap-3"
          >
            <div className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-xl bg-white border border-stone-200/80 flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                {item.icon}
              </div>
              <div className="min-w-0">
                <h3 className="text-xs font-serif font-bold text-stone-900 group-hover:text-amber-700 transition-colors leading-snug line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-[11px] text-stone-500 font-light line-clamp-1 mt-0.5">
                  {item.category}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] font-semibold text-amber-800 group-hover:text-amber-950 pt-2 border-t border-stone-200/50">
              <span className="truncate">{item.anchorText}</span>
              <ArrowRight size={12} className="transform group-hover:translate-x-0.5 transition-transform shrink-0 ml-1" />
            </div>
          </Link>
        ))}
      </nav>
    </section>
  );
};

export default PopularWishesDirectory;

