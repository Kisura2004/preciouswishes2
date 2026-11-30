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
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `  ${tag}\n  </head>`);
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

  let html = template;
  html = replaceOrInjectMeta(html, 'name', 'robots', 'noindex, nofollow');

  if (lookup.status === 'paused') {
    const pausedTitle = `${lookup.couple_names || 'Wedding Invitation'} — Private Portal`;
    const pausedDesc = 'This wedding invitation is currently paused or private.';
    html = html.replace(/<title>.*?<\/title>/is, `<title>${escapeHtml(pausedTitle)}</title>`);
    html = replaceOrInjectMeta(html, 'name', 'description', pausedDesc);
    html = replaceOrInjectMeta(html, 'property', 'og:title', pausedTitle);
    html = replaceOrInjectMeta(html, 'property', 'og:description', pausedDesc);
    html = html.replace(
      '</head>',
      `  <script>window.__PW_DISABLE_ADSENSE__=true;</script>\n  </head>`
    );
    return html;
  }

  const wedding = lookup.wedding;
  const title = `${wedding.couple_names} — Wedding Invitation`;
  const description = wedding.event_date
    ? `You are warmly invited to celebrate the wedding of ${wedding.couple_names} on ${wedding.event_date}.`
    : `You are warmly invited to celebrate the wedding of ${wedding.couple_names}.`;

  html = html.replace(/<title>.*?<\/title>/is, `<title>${escapeHtml(title)}</title>`);
  html = replaceOrInjectMeta(html, 'name', 'description', description);
  html = replaceOrInjectMeta(html, 'property', 'og:title', title);
  html = replaceOrInjectMeta(html, 'property', 'og:description', description);
  html = replaceOrInjectMeta(html, 'property', 'twitter:title', title);
  html = replaceOrInjectMeta(html, 'property', 'twitter:description', description);

  const safeJson = JSON.stringify(wedding).replace(/</g, '\\u003c');
  const scriptBlock = `<script>window.__PW_DISABLE_ADSENSE__=true;window.__PW_WEDDING__=${safeJson};</script>`;
  html = html.replace('</head>', `  ${scriptBlock}\n  </head>`);

  return html;
}
