import { CardDesign } from '../types';
import { BATCH_1_TEMPLATES } from './batch1Templates';
import { BATCH_2_TEMPLATES } from './batch2Templates';
import { BATCH_3_TEMPLATES } from './batch3Templates';
import { BATCH_4_TEMPLATES } from './batch4Templates';
import { BATCH_5_TEMPLATES } from './batch5Templates';
import { BATCH_6_TEMPLATES } from './batch6Templates';
import { BATCH_7_TEMPLATES } from './batch7Templates';
import { BATCH_8_TEMPLATES } from './batch8Templates';
import { BATCH_9_TEMPLATES } from './batch9Templates';
import { BATCH_10_CHRISTMAS_TEMPLATES } from './batch10ChristmasTemplates';

export const OCCASIONS_LIST = [
  { id: 'holidays', label: 'Seasonal & Holidays', icon: 'new-year', description: 'New Year keepsakes and seasonal greetings' },
  { id: 'birthday', label: 'Birthday', icon: 'birthday', description: 'Warm birthday wishes for loved ones' },
  { id: 'thank-you', label: 'Thank You', icon: 'thankyou', description: 'Express heartfelt gratitude & appreciation' },
  { id: 'congratulations', label: 'Congratulations', icon: 'congratulations', description: 'Cheer for big wins & milestones' },
  { id: 'wedding', label: 'Wedding & Marriage', icon: 'wedding', description: 'Blessings for the happy couple' },
  { id: 'anniversary', label: 'Anniversary & Love', icon: 'anniversary', description: 'Celebrate love and lasting milestones' },
  { id: 'graduation', label: 'Graduation', icon: 'graduation', description: 'Honor academic success' },
  { id: 'get-well', label: 'Get Well Soon', icon: 'getwell', description: 'Comforting wishes for a speedy recovery' },
  { id: 'sympathy', label: 'Sympathy & Solace', icon: 'getwell', description: 'Comforting words of solace and remembrance' },
  { id: 'good-luck', label: 'Good Luck', icon: 'goodluck', description: 'Best wishes for new journeys' },
  { id: 'family-days', label: "Mother's & Father's Day", icon: 'mothersday', description: "Honor mothers, fathers, and family champions" },
  { id: 'custom', label: 'Blank Canvas', icon: 'custom', description: 'Design completely from scratch' }
] as const;

export const TRENDING_TAGS = [
  'New Year 2027',
  'Cozy & Warm',
  'Editorial Minimal',
  'Botanical & Floral',
  'Dark Gold Foil',
  'Vintage Postcard',
  'Bold Typography',
  'Short & Funny',
  'Heartfelt'
] as const;

export const FONTS_LIST = [
  { id: 'font-serif', label: 'Classic Serif (Cormorant)', styleName: 'font-serif' },
  { id: 'font-sans', label: 'Clean Sans (Jakarta)', styleName: 'font-sans' },
  { id: 'font-cinzel', label: 'Roman Display (Cinzel)', styleName: 'font-cinzel' },
  { id: 'font-vibes', label: 'Elegant Script (Great Vibes)', styleName: 'font-vibes' },
  { id: 'font-dancing', label: 'Handwritten Script (Dancing)', styleName: 'font-dancing' },
  { id: 'font-pacifico', label: 'Playful Retro (Pacifico)', styleName: 'font-pacifico' },
  { id: 'font-josefin', label: 'Modern Geometric (Josefin)', styleName: 'font-josefin' },
  { id: 'font-caveat', label: 'Casual Handwriting (Caveat)', styleName: 'font-caveat' },
  { id: 'font-courier', label: 'Typewriter (Courier)', styleName: 'font-courier' }
];

export interface QuickTemplate {
  id: string;
  title: string;
  category: string;
  occasion: string;
  description: string;
  tag: string;
  tags?: string[];
  keywords: string[];
  layoutVariant?: any;
  tone?: any;
  particleEffect?: any;
  headline?: string;
  defaultMessage?: string;
  image?: string;
  design: CardDesign;
}

// Keep all 8 legacy Christmas template definitions in code so existing /c/ links continue to open and play,
// while excluding them from every visible picker, gallery, and category listing.
export const LEGACY_CHRISTMAS_TEMPLATE_IDS = new Set<string>([
  'christmas-nordic-evergreen-ribbon',
  'christmas-candlelit-evergreen-pines',
  'christmas-midnight-emerald-noel',
  'xmas-pine-candlelight',
  'xmas-oxblood-letterpress',
  'newyear-winter-corner',
  'xmas-crimson-velvet-ribbon',
  'xmas-nordic-cocoa-hearth',
]);

const ALL_RAW_TEMPLATES: QuickTemplate[] = [
  ...BATCH_10_CHRISTMAS_TEMPLATES,
  ...BATCH_9_TEMPLATES,
  ...BATCH_8_TEMPLATES,
  ...BATCH_4_TEMPLATES,
  ...BATCH_7_TEMPLATES,
  ...BATCH_5_TEMPLATES,
  ...BATCH_6_TEMPLATES,
  ...BATCH_1_TEMPLATES,
  ...BATCH_2_TEMPLATES,
  ...BATCH_3_TEMPLATES,
] as unknown as QuickTemplate[];

export const ALL_TEMPLATES_INCLUDING_LEGACY: QuickTemplate[] = ALL_RAW_TEMPLATES;

const NEW_YEAR_BATCH_4 = BATCH_4_TEMPLATES.filter(
  (t) => !LEGACY_CHRISTMAS_TEMPLATE_IDS.has(t.id) && (t.occasion === 'new-year' || t.category === 'holidays-christmas')
);
const OTHER_BATCH_4 = BATCH_4_TEMPLATES.filter(
  (t) => !LEGACY_CHRISTMAS_TEMPLATE_IDS.has(t.id) && t.occasion !== 'new-year' && t.category !== 'holidays-christmas'
);

// Active visible templates only (zero Christmas templates in pickers/listings)
export const QUICK_BUILD_TEMPLATES: QuickTemplate[] = [
  ...NEW_YEAR_BATCH_4,
  ...BATCH_9_TEMPLATES,
  ...BATCH_8_TEMPLATES,
  ...BATCH_7_TEMPLATES.filter((t) => !LEGACY_CHRISTMAS_TEMPLATE_IDS.has(t.id)),
  ...BATCH_5_TEMPLATES,
  ...BATCH_6_TEMPLATES,
  ...BATCH_1_TEMPLATES,
  ...BATCH_2_TEMPLATES,
  ...BATCH_3_TEMPLATES,
  ...OTHER_BATCH_4,
] as unknown as QuickTemplate[];

export function findTemplateById(id?: string | null): QuickTemplate | undefined {
  if (!id) return undefined;
  return ALL_TEMPLATES_INCLUDING_LEGACY.find((t) => t.id === id);
}

function normalizeOccasionForLookup(occ?: string | null): string {
  const k = (occ || '').toLowerCase().trim();
  if (k === 'thankyou' || k === 'thank-you') return 'thank-you';
  if (k === 'getwell' || k === 'get-well') return 'get-well';
  if (k === 'goodluck' || k === 'good-luck') return 'good-luck';
  if (k === 'newyear' || k === 'new-year' || k === 'holiday' || k === 'holidays' || k === 'holidays-christmas' || k === 'christmas') {
    return 'new-year';
  }
  if (k === 'mothersday' || k === 'mothers-day' || k === 'fathersday' || k === 'fathers-day' || k === 'family-days') {
    return 'family-days';
  }
  return k;
}

/**
 * Finds the default active template for an occasion.
 * Never returns a legacy Christmas template.
 */
export function getDefaultTemplateForOccasion(occasion?: string | null): QuickTemplate {
  const norm = normalizeOccasionForLookup(occasion);
  if (norm === 'new-year') {
    return (
      QUICK_BUILD_TEMPLATES.find((t) => t.id === 'newyear-2027-letterpress') ||
      QUICK_BUILD_TEMPLATES[0]
    );
  }
  const exact = QUICK_BUILD_TEMPLATES.find(
    (t) =>
      normalizeOccasionForLookup(t.occasion) === norm ||
      normalizeOccasionForLookup(t.category) === norm
  );
  if (exact) return exact;
  // Safe neutral fallback (never Christmas)
  return (
    QUICK_BUILD_TEMPLATES.find((t) => normalizeOccasionForLookup(t.occasion) === 'thank-you') ||
    QUICK_BUILD_TEMPLATES.find((t) => normalizeOccasionForLookup(t.occasion) === 'birthday') ||
    QUICK_BUILD_TEMPLATES[0]
  );
}
