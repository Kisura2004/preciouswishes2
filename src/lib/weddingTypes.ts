export type WeddingDesignTheme =
  | 'kandyan'
  | 'traditional'
  | 'western'
  | 'military'
  | 'ivory-letterpress'
  | 'emerald-foil'
  | 'botanical-linen'
  | 'editorial-minimal';

export type WeddingRsvpStatus = 'pending' | 'attending' | 'declined';

export type WeddingCoverMode = 'pattern' | 'image';

export type WeddingHeroImageStyle = 'banner' | 'arch' | 'oval' | 'background';

export type WeddingHeadingFont = 'serif' | 'cinzel' | 'script' | 'sans';

export type WeddingBgTint = 'none' | 'ivory' | 'dark' | 'custom';

export interface WeddingPageCustomization {
  // Full-page background image
  page_bg_image_url?: string;
  page_bg_opacity?: number; // 10 - 100
  page_bg_blur?: number; // 0 - 16 px
  page_bg_tint?: WeddingBgTint;
  page_bg_tint_color?: string; // hex

  // Hero / couple featured photo on the invitation card
  hero_image_url?: string;
  hero_image_style?: WeddingHeroImageStyle;

  // Optional photo gallery strip (up to 6 images)
  gallery_images?: string[];

  // Optional typography & color overrides
  accent_color?: string; // hex
  card_bg_color?: string; // hex
  heading_color?: string; // hex
  heading_font?: WeddingHeadingFont;
  eyebrow_text?: string;

  // Section visibility toggles
  show_schedule?: boolean;
  show_venue_map?: boolean;
  show_dress_code?: boolean;
  show_gallery?: boolean;
}

export const WEDDING_HEADING_FONTS: Array<{
  id: WeddingHeadingFont;
  label: string;
  className: string;
}> = [
  { id: 'serif', label: 'Classic Serif', className: 'font-serif' },
  { id: 'cinzel', label: 'Royal Display', className: 'font-cinzel tracking-wide' },
  { id: 'script', label: 'Romantic Script', className: 'font-vibes font-normal tracking-normal' },
  { id: 'sans', label: 'Modern Sans', className: 'font-sans tracking-tight' },
];

export const DEFAULT_WEDDING_CUSTOMIZATION: Required<WeddingPageCustomization> = {
  page_bg_image_url: '',
  page_bg_opacity: 85,
  page_bg_blur: 0,
  page_bg_tint: 'none',
  page_bg_tint_color: '#181615',
  hero_image_url: '',
  hero_image_style: 'banner',
  gallery_images: [],
  accent_color: '',
  card_bg_color: '',
  heading_color: '',
  heading_font: 'serif',
  eyebrow_text: '',
  show_schedule: true,
  show_venue_map: true,
  show_dress_code: true,
  show_gallery: true,
};

const HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;

function cleanHexOrEmpty(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim();
  return HEX_COLOR_RE.test(trimmed) ? trimmed.toUpperCase() : '';
}

function cleanImageUrlClient(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim().slice(0, 1000);
  if (!trimmed) return '';
  if (/^\/(?!\/)/.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:' || parsed.protocol === 'http:') {
      return parsed.toString();
    }
  } catch {
    // ignore invalid URL
  }
  return '';
}

export function normalizeWeddingCustomization(raw?: unknown): WeddingPageCustomization {
  const src = raw && typeof raw === 'object' ? (raw as Record<string, unknown>) : {};
  const opacityNum = Number(src.page_bg_opacity);
  const blurNum = Number(src.page_bg_blur);
  const heroStyleRaw = String(src.hero_image_style || 'banner');
  const fontRaw = String(src.heading_font || 'serif');
  const tintRaw = String(src.page_bg_tint || 'none');

  const gallery = Array.isArray(src.gallery_images)
    ? src.gallery_images
        .map((u) => cleanImageUrlClient(u))
        .filter(Boolean)
        .slice(0, 6)
    : [];

  return {
    page_bg_image_url: cleanImageUrlClient(src.page_bg_image_url),
    page_bg_opacity: Number.isFinite(opacityNum)
      ? Math.max(10, Math.min(100, Math.round(opacityNum)))
      : 85,
    page_bg_blur: Number.isFinite(blurNum)
      ? Math.max(0, Math.min(16, Math.round(blurNum)))
      : 0,
    page_bg_tint: (['none', 'ivory', 'dark', 'custom'].includes(tintRaw)
      ? tintRaw
      : 'none') as WeddingBgTint,
    page_bg_tint_color: cleanHexOrEmpty(src.page_bg_tint_color) || '#181615',
    hero_image_url: cleanImageUrlClient(src.hero_image_url),
    hero_image_style: (['banner', 'arch', 'oval', 'background'].includes(heroStyleRaw)
      ? heroStyleRaw
      : 'banner') as WeddingHeroImageStyle,
    gallery_images: gallery,
    accent_color: cleanHexOrEmpty(src.accent_color),
    card_bg_color: cleanHexOrEmpty(src.card_bg_color),
    heading_color: cleanHexOrEmpty(src.heading_color),
    heading_font: (['serif', 'cinzel', 'script', 'sans'].includes(fontRaw)
      ? fontRaw
      : 'serif') as WeddingHeadingFont,
    eyebrow_text: typeof src.eyebrow_text === 'string' ? src.eyebrow_text.trim().slice(0, 80) : '',
    show_schedule: src.show_schedule !== false,
    show_venue_map: src.show_venue_map !== false,
    show_dress_code: src.show_dress_code !== false,
    show_gallery: src.show_gallery !== false,
  };
}

export function getWeddingHeadingFontClass(font?: WeddingHeadingFont): string {
  const found = WEDDING_HEADING_FONTS.find((f) => f.id === font);
  return found ? found.className : 'font-serif';
}

export const DIETARY_OPTIONS = [
  { value: 'None', label: 'None (No Restriction)' },
  { value: 'Meat', label: 'Meat (Non-Vegetarian)' },
  { value: 'Fish', label: 'Fish (Pescatarian)' },
  { value: 'Vegetarian', label: 'Vegetarian' },
  { value: 'Vegan', label: 'Vegan' },
  { value: 'Halal', label: 'Halal' },
  { value: 'Other', label: 'Other' },
] as const;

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
  cover_mode?: WeddingCoverMode;
  cover_image_url?: string;
  dietary_enabled?: boolean;
  customization?: WeddingPageCustomization;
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
  traditionNote: string;
  attireGuide: string;
  scheduleHighlights: string[];
  previewBg: string;
  previewBorder: string;
  previewAccent: string;
  previewText: string;
}

export const WEDDING_THEMES: WeddingThemeMeta[] = [
  {
    id: 'kandyan',
    name: 'Kandyan Heritage',
    subtitle: 'Crimson Velvet, Antique Gold & Nekath Precision',
    description:
      'Rooted in Kandyan royal court attire, with deep maroon velvet and hand-gilded gold accents designed around Poruwa rituals and auspicious Nekath timings.',
    traditionNote:
      'Guided by astrologically timed Nekath milestones, Magul Bera drummers welcome the groom before ascending the carved Poruwa right foot first for betel offerings, Ran Nulsulan finger-binding, and Jayamangala Gatha.',
    attireGuide: 'Kandyan Osariya with Nalalpata / Nilame Mulunduma or National Dress',
    scheduleHighlights: [
      'Auspicious Magul Bera welcome & Poruwa Nekath',
      'Jayamangala Gatha & sacred water blessing',
      'Traditional Kiribath offering, oil lamp & banquet',
    ],
    previewBg: 'bg-[#5A1221]',
    previewBorder: 'border-[#D4AF6A]/65',
    previewAccent: 'text-[#F0D594]',
    previewText: 'text-[#FFF9EF]',
  },
  {
    id: 'traditional',
    name: 'Traditional Classic',
    subtitle: 'Sandalwood Ivory, Brass Oil Lamp & Family Blessings',
    description:
      'Warm temple-ivory parchment and heirloom brass tones honoring multi-generational Sri Lankan Poruwa, Ashtaka, and Homecoming celebrations.',
    traditionNote:
      'Built for sacred family blessings: lighting the multi-tiered Karthu Pahan brass oil lamp, welcoming both families with betel leaves and traditional Kiribath, and celebrating Gedara Yaama (Homecoming).',
    attireGuide: 'Traditional Saree, National Dress, Verti / Kurta, or Formal Sri Lankan Attire',
    scheduleHighlights: [
      'Karthu Pahan brass oil lamp lighting',
      'Poruwa / cultural blessings & family gift exchange',
      'Reception feast & Homecoming (Gedara Yaama)',
    ],
    previewBg: 'bg-[#FAF5E9]',
    previewBorder: 'border-[#B88635]/55',
    previewAccent: 'text-[#8C5E14]',
    previewText: 'text-[#2A2218]',
  },
  {
    id: 'western',
    name: 'Western Elegance',
    subtitle: 'Alabaster Silk, Champagne Foliage & Garden Vows',
    description:
      'Crisp editorial stock and soft sage framing tailored for Colombo cathedral aisles, Cinnamon Gardens estates, and sunlit coastal receptions.',
    traditionNote:
      'Structured gracefully around aisle processionals, vows and ring exchange, marriage register signing, lawn cocktails, speeches, cake cutting, and first-dance celebrations.',
    attireGuide: 'Gowns, Tailored Suits, Lounge Wear, or Tropical Cocktail Attire',
    scheduleHighlights: [
      'Church / garden aisle vows & register signing',
      'Lawn cocktails & family portrait hour',
      'Seated dinner, speeches, cake cutting & dancing',
    ],
    previewBg: 'bg-white',
    previewBorder: 'border-stone-300',
    previewAccent: 'text-[#4F5D4E]',
    previewText: 'text-stone-950',
  },
  {
    id: 'military',
    name: 'Military Honour',
    subtitle: 'Regimental Navy, Ceremonial Dress White & Brass Sabres',
    description:
      'Distinguished midnight navy and ceremonial brass accents crafted for Sri Lanka Army, Navy, and Air Force commissioned officer weddings.',
    traditionNote:
      'Combines morning Poruwa or civil registration with the grand Sabre Arch (Guard of Honour), where fellow officers raise crossed swords over the couple through the final blade salute and sword cake-cutting.',
    attireGuide: 'No. 1 Ceremonial Uniform, Service Dress, Lounge Suit, or Evening Saree',
    scheduleHighlights: [
      'Morning Poruwa / ceremony arrival',
      'Guard of Honour & Sabre Arch ballroom entrance',
      'Sword cake-cutting, Officer’s Mess toast & dinner',
    ],
    previewBg: 'bg-[#0C1829]',
    previewBorder: 'border-[#D4B062]/60',
    previewAccent: 'text-[#E5C67E]',
    previewText: 'text-[#F5F1E8]',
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
  'doodle',
  'doodles',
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
  'holiday-cards',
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
  'wedding-invitations',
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
