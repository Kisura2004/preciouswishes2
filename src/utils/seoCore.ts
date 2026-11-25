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
 * Format any meta description cleanly between 140 and 160 characters with a clear CTA.
 */
export function formatSeoDescription(rawDesc: string): string {
  const MIN_LEN = 140;
  const MAX_LEN = 160;

  let desc = (rawDesc || '').trim().replace(/\s+/g, ' ');
  if (!desc) {
    desc =
      'Create personalized birthday cards, congratulations wishes, and 3D folding greeting cards with music.';
  }

  const standardCtas = [
    'Create and send your free card now!',
    'Design and send your custom card now!',
    'Send your free personalized wish now!',
    'Create your free greeting card now!',
    'Start personalizing your card today!',
    'Design your custom card today!',
    'Send free wishes to loved ones today!',
  ];

  const hasCta =
    /(now|today|start|send|create|browse|design|explore|customize)\s*[!.]?$/i.test(desc) ||
    /(now!|today!|start now|send now|create now)/i.test(desc);

  if (desc.length >= MIN_LEN && desc.length <= MAX_LEN && hasCta) {
    return desc;
  }

  const defaultCta = 'Create your free card now!';

  if (desc.length > MAX_LEN) {
    const maxBody = MAX_LEN - defaultCta.length - 1;
    let body = desc.substring(0, maxBody);
    const lastSpace = body.lastIndexOf(' ');
    if (lastSpace > 85) body = body.substring(0, lastSpace);
    body = body.replace(/[,;:\-–—|/&.]+$/, '').trim();
    let result = `${body}. ${defaultCta}`;
    if (result.length > MAX_LEN) {
      result = result.substring(0, MAX_LEN - 1) + '!';
    }
    return result;
  }

  for (const cta of standardCtas) {
    const candidate = desc.endsWith('.') ? `${desc} ${cta}` : `${desc}. ${cta}`;
    if (candidate.length >= MIN_LEN && candidate.length <= MAX_LEN) {
      return candidate;
    }
  }

  const extendedCtas = [
    'Design and share your personalized card today!',
    'Start customizing your free digital greeting card now!',
    'Create and send your personalized digital wish card now!',
    'Choose your favorite design and send free wishes today!',
  ];

  for (const cta of extendedCtas) {
    const candidate = desc.endsWith('.') ? `${desc} ${cta}` : `${desc}. ${cta}`;
    if (candidate.length >= MIN_LEN && candidate.length <= MAX_LEN) {
      return candidate;
    }
  }

  let result = desc.endsWith('.') ? `${desc} ${defaultCta}` : `${desc}. ${defaultCta}`;
  if (result.length > MAX_LEN) result = result.substring(0, MAX_LEN - 1) + '!';
  return result;
}
