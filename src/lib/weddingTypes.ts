export type WeddingDesignTheme =
  | 'ivory-letterpress'
  | 'emerald-foil'
  | 'botanical-linen'
  | 'editorial-minimal';

export type WeddingRsvpStatus = 'pending' | 'attending' | 'declined';

export interface WeddingScheduleItem {
  id?: string;
  time: string;
  title: string;
  description: string;
}

export interface WeddingRecord {
  id: string;
  slug: string;
  couple_names: string;
  event_date: string;
  event_time: string;
  venue_name: string;
  venue_address: string;
  venue_map_url: string;
  dress_code: string;
  welcome_message: string;
  schedule: WeddingScheduleItem[];
  design_theme: WeddingDesignTheme;
  is_active: boolean;
  created_at: string;
}

export interface WeddingGuestRecord {
  id: string;
  wedding_id: string;
  full_name: string;
  table_number: string;
  seat_count: number;
  guest_group: string;
  rsvp_status: WeddingRsvpStatus;
  attending_count: number;
  dietary_notes: string;
  guest_message: string;
  rsvp_updated_at: string | null;
}

export interface WeddingStatsSummary {
  totalGuests: number;
  totalReservedSeats: number;
  attendingParties: number;
  attendingHeads: number;
  declinedParties: number;
  pendingParties: number;
}

export interface WeddingWithStats extends WeddingRecord {
  stats: WeddingStatsSummary;
}

export interface WeddingThemeMeta {
  id: WeddingDesignTheme;
  name: string;
  subtitle: string;
  description: string;
  previewBg: string;
  previewBorder: string;
  previewAccent: string;
  previewText: string;
}

export const WEDDING_THEMES: WeddingThemeMeta[] = [
  {
    id: 'ivory-letterpress',
    name: 'Ivory Letterpress',
    subtitle: 'Warm cotton paper & gold hairline framing',
    description: 'Timeless ivory stationery embossed with classical serif typography and champagne gold rules.',
    previewBg: 'bg-[#FAF6EE]',
    previewBorder: 'border-[#C5A467]/60',
    previewAccent: 'text-[#8B6B2E]',
    previewText: 'text-[#2C241E]',
  },
  {
    id: 'emerald-foil',
    name: 'Emerald Foil',
    subtitle: 'Deep botanical emerald-noir & champagne foil',
    description: 'Candlelit estate aesthetic on rich dark spruce linen with luminous metallic gold double borders.',
    previewBg: 'bg-[#0F261F]',
    previewBorder: 'border-[#D4AF6A]/65',
    previewAccent: 'text-[#E3C587]',
    previewText: 'text-[#F5EFE2]',
  },
  {
    id: 'botanical-linen',
    name: 'Botanical Linen',
    subtitle: 'Soft natural weave & monochrome olive sprig',
    description: 'Calm garden estate invitation pairing fine-line botanical illustration with airy linen textures.',
    previewBg: 'bg-[#F4F3EE]',
    previewBorder: 'border-[#737C67]/45',
    previewAccent: 'text-[#4F5B42]',
    previewText: 'text-[#252B21]',
  },
  {
    id: 'editorial-minimal',
    name: 'Editorial Minimal',
    subtitle: 'Pure gallery stock & modern asymmetry',
    description: 'Modern architectural typography bathed in generous negative space with razor-thin obsidian borders.',
    previewBg: 'bg-white',
    previewBorder: 'border-stone-900',
    previewAccent: 'text-stone-600',
    previewText: 'text-stone-950',
  },
];

// Existing static e-wish routes, SEO aliases, API prefixes & reserved words that couple slugs may NEVER shadow
export const RESERVED_WEDDING_SLUGS = new Set<string>([
  '',
  'about',
  'admin',
  'ads',
  'android-chrome',
  'anniversary-cards',
  'anniversary-wishes',
  'api',
  'apology',
  'apple-touch-icon',
  'assets',
  'baby',
  'baby-cards',
  'birthday-card-generator',
  'birthday-cards',
  'birthday-wishes',
  'blog',
  'c',
  'card',
  'cards',
  'cheer-people',
  'cheerup-a-friend',
  'christmas',
  'christmas-card',
  'christmas-cards',
  'christmas-wish',
  'congratulations-card-generator',
  'congratulations-cards',
  'congratulations-wishes',
  'contact',
  'create',
  'curation',
  'curation-log',
  'editorial-policy',
  'faq',
  'father-day',
  'fathers-day',
  'fathersday',
  'favicon',
  'gallery',
  'get-well-cards',
  'get-well-wishes',
  'girlfriend',
  'girlfriend-day',
  'girlfriends-day',
  'good-luck-wishes',
  'google',
  'greeting-card-generator',
  'index',
  'llms',
  'llms-full',
  'logo',
  'manifest',
  'mother-day',
  'mothers-day',
  'mothers-day-cards',
  'mothersday',
  'new-baby',
  'og-envelope',
  'open',
  'preview-banner',
  'pricing',
  'privacy',
  'privacy-policy',
  'quick',
  'quick-wish',
  'robots',
  'send-wish',
  'site',
  'sitemap',
  'sympathy-cards',
  'sympathy-wishes',
  'templates',
  'terms',
  'terms-of-service',
  'thank-you-cards',
  'thank-you-wishes',
  'v',
  'view',
  'w',
  'wedding',
  'wedding-cards',
  'wedding-wishes',
  'weddings',
  'wish',
  'wish-friends',
  'wish-generator',
  'wishes',
  'xmas',
  '404',
  // Retired e-wish seasonal slugs (kept separate so they never shadow e-wish 404s)
  'diwali',
  'easter',
  'halloween',
  'hanukkah',
  'holi',
  'new-year',
  'newyear',
  'ramadan',
  'thanksgiving',
  'valentines',
  'valentines-day',
]);

export const RETIRED_EWISH_SLUGS = new Set<string>([
  'diwali',
  'easter',
  'halloween',
  'hanukkah',
  'holi',
  'new-year',
  'newyear',
  'ramadan',
  'thanksgiving',
  'valentines',
  'valentines-day',
]);

export function autoSlugFromCoupleNames(coupleNames: string): string {
  return (coupleNames || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/\+/g, 'and')
    .replace(/[^a-z0-9]/g, '')
    .slice(0, 64);
}

export function sanitizeWeddingSlug(rawSlug: string): string {
  return (rawSlug || '')
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9-]/g, '')
    .replace(/-+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

export function validateWeddingSlug(rawSlug: string): {
  valid: boolean;
  slug: string;
  error?: string;
} {
  const slug = sanitizeWeddingSlug(rawSlug);
  if (!slug || slug.length < 3) {
    return {
      valid: false,
      slug,
      error: 'Slug must be at least 3 lowercase letters or digits (e.g. johnandanna).',
    };
  }
  if (!/^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/.test(slug)) {
    return {
      valid: false,
      slug,
      error: 'Slug may only contain lowercase letters, numbers, and interior hyphens.',
    };
  }
  if (RESERVED_WEDDING_SLUGS.has(slug)) {
    return {
      valid: false,
      slug,
      error: `The slug "/${slug}" is reserved by PreciousWishes. Choose another couple URL.`,
    };
  }
  return { valid: true, slug };
}
