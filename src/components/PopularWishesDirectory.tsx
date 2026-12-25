import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { OccasionIcon, getOccasionBadgeStyle } from './OccasionIcon';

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
    icon: <OccasionIcon id="birthday" size={18} strokeWidth={1.5} />,
    badge: 'Most Popular'
  },
  {
    id: 'congratulations',
    title: 'Congratulations & Milestone E-Cards',
    category: 'Milestones',
    slug: '/templates/congratulations',
    anchorText: 'Create Congratulations & Graduation Cards',
    description: 'Celebrate academic graduations, career promotions, new home purchases, and personal victories with triumphant fanfare.',
    icon: <OccasionIcon id="congratulations" size={18} strokeWidth={1.5} />,
    badge: 'Milestone'
  },
  {
    id: 'cheerup',
    title: 'Cheer Up a Friend & Virtual Sunshine Hugs',
    category: 'Encouragement',
    slug: '/cheer-people',
    anchorText: 'Cheer Up a Friend with Comforting Wishes',
    description: 'Deliver comforting sunshine vibes, peaceful acoustic chimes, and virtual hugs across the miles when loved ones need it most.',
    icon: <OccasionIcon id="cheerup" size={18} strokeWidth={1.5} />,
    badge: 'Comfort'
  },
  {
    id: 'wedding',
    title: 'Wedding & Romantic Anniversary Keepsakes',
    category: 'Romance',
    slug: '/templates/wedding',
    anchorText: 'Design Wedding & Anniversary Keepsakes',
    description: 'Commemorate vows, romantic milestones, and lifelong love stories with timeless serif typography and gentle harp melodies.',
    icon: <OccasionIcon id="wedding" size={18} strokeWidth={1.5} />
  },
  {
    id: 'christmas',
    title: 'Christmas & Festive Holiday Cards',
    category: 'Seasonal Special',
    slug: '/templates/holidays-christmas',
    anchorText: 'Send Animated Christmas Cards',
    description: 'Snowy 3D holiday envelopes, pine candlelight artwork, golden bells, and warm holiday melodies sent with short share links.',
    icon: <OccasionIcon id="christmas" size={18} strokeWidth={1.5} />,
    badge: 'Christmas Special'
  },
  {
    id: 'thankyou',
    title: 'Thank You & Appreciation Notes',
    category: 'Gratitude',
    slug: '/templates/thank-you',
    anchorText: 'Craft Thank You & Appreciation E-Cards',
    description: 'Express heartfelt thanks and sincere appreciation to mentors, colleagues, teachers, and compassionate friends.',
    icon: <OccasionIcon id="thankyou" size={18} strokeWidth={1.5} />
  },
  {
    id: 'getwell',
    title: 'Get Well Soon & Restorative Healing Notes',
    category: 'Comfort',
    slug: '/templates/get-well',
    anchorText: 'Send Get Well Soon & Restorative Wishes',
    description: 'Quiet restorative strength, gentle botanical watercolor art, and thoughtful healing wishes for loved ones recovering.',
    icon: <OccasionIcon id="getwell" size={18} strokeWidth={1.5} />
  },
  {
    id: 'goodluck',
    title: 'Good Luck & Daily Victory Affirmations',
    category: 'Encouragement',
    slug: '/good-luck-wishes',
    anchorText: 'Wish Friends Good Luck & Victory',
    description: 'Victory horns, sparkling golden laurels, and motivating affirmations for job interviews, exams, and new adventures.',
    icon: <OccasionIcon id="goodluck" size={18} strokeWidth={1.5} />
  },
  {
    id: 'wishes-library',
    title: 'Curated Wishes & Quotations Library',
    category: 'Resources',
    slug: '/wishes',
    anchorText: 'Explore Curated Wishes & Sentiments Library',
    description: 'Over 200+ human-crafted messages, literary quotes from Emily Dickinson and Mark Twain, and message length analyzer.',
    icon: <OccasionIcon id="wishes-library" size={18} strokeWidth={1.5} />,
    badge: 'Encyclopedia'
  },
  {
    id: 'wish-generator',
    title: 'Free Online Wish Maker & Generator',
    category: 'Instant Tools',
    slug: '/wish-generator',
    anchorText: 'Make Free Online Wishes in 5 Seconds',
    description: 'The effortless way to send daily love online. Pick an energetic vibe, enter recipient names, and share a 3D gift box instantly.',
    icon: <OccasionIcon id="custom" size={18} strokeWidth={1.5} />
  },
  {
    id: 'template-gallery',
    title: 'Card Templates Gallery & Atelier Presets',
    category: 'Design Studio',
    slug: '/templates',
    anchorText: 'Browse 50+ Aesthetic Card Templates',
    description: 'Explore curated layouts across floral watercolors, Canva editorial aesthetics, Studio Ghibli vibes, and wax seal envelopes.',
    icon: <OccasionIcon id="custom" size={18} strokeWidth={1.5} />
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
              <div className={`w-9 h-9 rounded-xl border ${getOccasionBadgeStyle(item.id).bg} ${getOccasionBadgeStyle(item.id).border} text-stone-700 group-hover:text-amber-800 group-hover:border-amber-300/80 group-hover:bg-amber-50/40 flex items-center justify-center shrink-0 transition`}>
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

