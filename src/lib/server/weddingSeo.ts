import { validateWeddingSlug } from '../weddingTypes';
import { getWeddingLookupBySlug } from './weddingDb';

function escapeHtml(raw: string): string {
  return (raw || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function replaceOrInjectMeta(html: string, attr: 'name' | 'property', key: string, content: string): string {
  const safe = escapeHtml(content);
  const pattern = new RegExp(`<meta\\s+${attr}=["']${key}["'][^>]*>`, 'i');
  const tag = `<meta ${attr}="${key}" content="${safe}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, () => tag);
  }
  return html.replace('</head>', () => `  ${tag}\n  </head>`);
}

function inferMimeTypeFromUrl(url: string): string {
  const lower = url.split('?')[0].toLowerCase();
  if (lower.endsWith('.webp')) return 'image/webp';
  if (lower.endsWith('.jpg') || lower.endsWith('.jpeg')) return 'image/jpeg';
  if (lower.endsWith('.png')) return 'image/png';
  if (lower.endsWith('.avif')) return 'image/avif';
  return 'image/webp';
}

function stripMainSiteTemplateTags(html: string): string {
  return html
    .replace(/<link rel="alternate"[^>]*llms\.txt[^>]*>\s*/i, '')
    .replace(/<meta name="google-adsense-account"[^>]*>\s*/i, '')
    .replace(/<meta name="developer"[^>]*>\s*/i, '')
    .replace(/<script id="json-ld-structured-data"[^>]*>.*?<\/script>\s*/is, '')
    .replace(/<link rel="preload"[^>]*href="\/logo\.webp"[^>]*>\s*/i, '');
}

/**
 * Resolves single-segment non-reserved URLs (e.g. /johnandanna) against Supabase
 * weddings and injects noindex, nofollow + clean invitation metadata & preloaded state.
 */
export async function maybeRenderWeddingHtml(
  cleanPath: string,
  template: string
): Promise<string | null> {
  const match = /^\/([a-z0-9][a-z0-9-]{1,62}[a-z0-9])\/?$/i.exec(cleanPath);
  if (!match) return null;

  const check = validateWeddingSlug(match[1]);
  if (!check.valid) return null;

  let lookup;
  try {
    lookup = await getWeddingLookupBySlug(check.slug);
  } catch {
    return null;
  }
  if (lookup.status === 'not_found') return null;

  let html = stripMainSiteTemplateTags(template);
  html = replaceOrInjectMeta(html, 'name', 'robots', 'noindex, nofollow');
  html = replaceOrInjectMeta(html, 'name', 'author', 'PreciousWishes Weddings');
  html = replaceOrInjectMeta(html, 'property', 'og:site_name', 'PreciousWishes Weddings');
  html = replaceOrInjectMeta(html, 'name', 'apple-mobile-web-app-title', 'PreciousWishes Weddings');

  if (lookup.status === 'paused') {
    const pausedTitle = `${lookup.couple_names || 'Wedding Invitation'} — Private Portal`;
    const pausedDesc = 'This wedding invitation is currently paused or private.';
    html = html.replace(/<title>.*?<\/title>/is, () => `<title>${escapeHtml(pausedTitle)}</title>`);
    html = replaceOrInjectMeta(html, 'name', 'description', pausedDesc);
    html = replaceOrInjectMeta(html, 'property', 'og:title', pausedTitle);
    html = replaceOrInjectMeta(html, 'property', 'og:description', pausedDesc);
    html = replaceOrInjectMeta(html, 'property', 'og:image:alt', pausedTitle);
    html = replaceOrInjectMeta(html, 'property', 'twitter:image:alt', pausedTitle);
    html = html.replace(
      '</head>',
      () => `  <script>window.__PW_DISABLE_ADSENSE__=true;</script>\n  </head>`
    );
    return html;
  }

  const wedding = lookup.wedding;
  const title = `${wedding.couple_names} — Wedding Invitation`;
  const description = wedding.event_date
    ? `You are warmly invited to celebrate the wedding of ${wedding.couple_names} on ${wedding.event_date}.`
    : `You are warmly invited to celebrate the wedding of ${wedding.couple_names}.`;

  html = html.replace(/<title>.*?<\/title>/is, () => `<title>${escapeHtml(title)}</title>`);
  html = replaceOrInjectMeta(html, 'name', 'description', description);
  html = replaceOrInjectMeta(html, 'property', 'og:title', title);
  html = replaceOrInjectMeta(html, 'property', 'og:description', description);
  html = replaceOrInjectMeta(html, 'property', 'twitter:title', title);
  html = replaceOrInjectMeta(html, 'property', 'twitter:description', description);
  html = replaceOrInjectMeta(html, 'property', 'og:image:alt', title);
  html = replaceOrInjectMeta(html, 'property', 'twitter:image:alt', title);

  let coverPreloadTag = '';
  if (wedding.cover_mode === 'image' && wedding.cover_image_url) {
    const safeCoverUrl = wedding.cover_image_url;
    const coverMime = inferMimeTypeFromUrl(safeCoverUrl);
    html = replaceOrInjectMeta(html, 'property', 'og:image', safeCoverUrl);
    if (safeCoverUrl.startsWith('https://')) {
      html = replaceOrInjectMeta(html, 'property', 'og:image:secure_url', safeCoverUrl);
    } else {
      html = html.replace(/<meta\s+property=["']og:image:secure_url["'][^>]*>\s*/i, '');
    }
    html = replaceOrInjectMeta(html, 'property', 'og:image:type', coverMime);
    html = html.replace(/<meta\s+property=["']og:image:(?:width|height)["'][^>]*>\s*/gi, '');
    html = replaceOrInjectMeta(html, 'property', 'twitter:image', safeCoverUrl);
    coverPreloadTag = `<link rel="preload" as="image" href="${escapeHtml(safeCoverUrl)}" fetchpriority="high" />`;
  } else {
    // Pattern default: reference weddings hero preview artwork instead of main e-cards banner
    const defaultWeddingOg = 'https://preciouswishes.com/assets/weddings/kandyan-couple-cartoon.webp';
    html = replaceOrInjectMeta(html, 'property', 'og:image', defaultWeddingOg);
    html = replaceOrInjectMeta(html, 'property', 'og:image:secure_url', defaultWeddingOg);
    html = replaceOrInjectMeta(html, 'property', 'og:image:type', 'image/webp');
    html = replaceOrInjectMeta(html, 'property', 'og:image:width', '1200');
    html = replaceOrInjectMeta(html, 'property', 'og:image:height', '896');
    html = replaceOrInjectMeta(html, 'property', 'twitter:image', defaultWeddingOg);
  }

  const safeJson = JSON.stringify(wedding).replace(/</g, '\\u003c');
  const scriptBlock = `${coverPreloadTag}<script>window.__PW_DISABLE_ADSENSE__=true;window.__PW_WEDDING__=${safeJson};</script>`;
  html = html.replace('</head>', () => `  ${scriptBlock}\n  </head>`);

  return html;
}
