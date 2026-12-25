export const SEO_BRAND_NAME = 'PreciousWishes';
export const SEO_TITLE_SUFFIX = ` | ${SEO_BRAND_NAME}`;
export const BASE_APEX_URL = 'https://preciouswishes.com';
export const DEFAULT_OG_IMAGE = `${BASE_APEX_URL}/preview-banner.png`;
export const ENVELOPE_OG_IMAGE = `${BASE_APEX_URL}/og-envelope.png`;
export const DEFAULT_KEYWORDS =
  'free greeting card, wish maker, birthday card generator, online wishes, e-cards with music, 3D greeting cards, send wishes online';

/**
 * Format any title to guarantee clean page title with a single brand suffix.
 */
export function formatSeoTitle(rawTitle: string): string {
  const SUFFIX = SEO_TITLE_SUFFIX;

  const clean = (rawTitle || '')
    .replace(/\s*[|–—-]\s*Precious\s*Wishes/gi, '')
    .replace(/\s*[|–—-]\s*PreciousWishes/gi, '')
    .replace(/\s*[|–—-]\s*Precious/gi, '')
    .replace(/\|+$/, '')
    .trim();

  if (!clean) {
    return `Free Greeting Card & Wish Maker${SUFFIX}`;
  }

  if (clean.endsWith(SUFFIX.trim())) {
    return clean;
  }

  return `${clean}${SUFFIX}`;
}

/**
 * Format any meta description cleanly at word boundaries (<= 160 chars) with zero mid-word cuts.
 */
export function formatSeoDescription(rawDesc: string): string {
  const MIN_LEN = 130;
  const MAX_LEN = 160;

  const desc = (rawDesc || '').trim().replace(/\s+/g, ' ');
  if (!desc) {
    return 'Create personalized birthday cards, congratulations wishes, and 3D folding greeting cards with music and private share links.';
  }

  // Already within clean target bounds — return verbatim
  if (desc.length <= MAX_LEN && desc.length >= MIN_LEN) {
    return desc;
  }

  // Too long: trim strictly at a complete sentence or word boundary (never mid-word)
  if (desc.length > MAX_LEN) {
    const slice = desc.slice(0, MAX_LEN - 1);
    const lastPeriod = Math.max(slice.lastIndexOf('. '), slice.lastIndexOf('! '), slice.lastIndexOf('? '));
    if (lastPeriod >= 100) {
      return slice.slice(0, lastPeriod + 1).trim();
    }
    const lastSpace = slice.lastIndexOf(' ');
    const trimmed = (lastSpace >= 80 ? slice.slice(0, lastSpace) : slice)
      .replace(/[,;:\-–—|/&]+$/, '')
      .trim();
    return /[.!?]$/.test(trimmed) ? trimmed : `${trimmed}.`;
  }

  // Slightly short: only append a concise CTA if it fits cleanly without truncation
  const shortCtas = [
    'Start customizing now.',
    'Share yours today.',
    'Try it free today.',
  ];
  for (const cta of shortCtas) {
    const candidate = /[.!?]$/.test(desc) ? `${desc} ${cta}` : `${desc}. ${cta}`;
    if (candidate.length >= MIN_LEN && candidate.length <= MAX_LEN) {
      return candidate;
    }
  }

  return desc;
}
