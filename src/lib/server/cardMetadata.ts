import type { StoredCardRecord } from '../../types';

function escapeHtmlAttr(str: string): string {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

export function buildBaseOrigin(hostHeader?: string, protoHeader?: string): string {
  const rawHost = (hostHeader || 'preciouswishes.com').trim();
  const isLocal = rawHost.includes('localhost') || rawHost.includes('127.0.0.1');
  if (isLocal) {
    return `http://${rawHost}`;
  }
  const cleanHost = rawHost.toLowerCase() === 'www.preciouswishes.com' ? 'preciouswishes.com' : rawHost;
  const proto = protoHeader || 'https';
  return `${proto}://${cleanHost}`;
}

export function buildCardOgMetadata(
  slug: string,
  card: StoredCardRecord | null,
  origin: string
): {
  title: string;
  description: string;
  ogImage: string;
  canonicalUrl: string;
} {
  const recipient = (card?.recipientName || '').trim();
  const sender = (card?.senderName || '').trim();
  const occasion = (card?.occasion || '').trim();

  const rawOcc = occasion.toLowerCase();
  const isNewYearTitle = rawOcc === 'newyear' || rawOcc === 'new-year';

  let title = 'A special card just for you | PreciousWishes';
  if (isNewYearTitle) {
    title = `Happy New Year 2027${recipient ? ` for ${recipient}` : ''}${sender ? ` from ${sender}` : ''} | PreciousWishes`;
  } else if (recipient && sender) {
    title = `A special card for ${recipient} from ${sender} | PreciousWishes`;
  } else if (recipient) {
    title = `A special card for ${recipient} | PreciousWishes`;
  } else if (sender) {
    title = `${sender} sent you a special card | PreciousWishes`;
  }

  const occasionNoun =
    rawOcc === 'newyear' || rawOcc === 'new-year'
      ? 'New Year'
      : occasion && occasion !== 'general' && occasion !== 'custom'
        ? occasion.replace(/-/g, ' ')
        : 'greeting';

  const isNewYear = rawOcc === 'newyear' || rawOcc === 'new-year';
  const description = isNewYear
    ? `Tap to open this Happy New Year 2027 wish from ${sender || 'someone special'}.`
    : recipient
      ? `Tap to break the wax seal and open this personalized ${occasionNoun} card crafted for ${recipient}${sender ? ` by ${sender}` : ''}.`
      : 'Tap to break the wax seal, open your animated greeting card, and read the message waiting inside.';

  const ogParams = new URLSearchParams();
  ogParams.set('slug', slug);
  if (recipient) ogParams.set('r', recipient);
  if (sender) ogParams.set('s', sender);
  if (card?.themeId) ogParams.set('theme', card.themeId);
  if (occasion) ogParams.set('occ', isNewYear ? 'newyear' : occasion);

  return {
    title,
    description,
    ogImage: `${origin}/api/og?${ogParams.toString()}`,
    canonicalUrl: `${origin}/c/${encodeURIComponent(slug)}`,
  };
}

function replaceOrInsertMeta(
  html: string,
  attrName: 'name' | 'property',
  attrVal: string,
  content: string
): string {
  const safeContent = escapeHtmlAttr(content);
  const pattern = new RegExp(`<meta\\s+${attrName}="${attrVal}"[^>]*>`, 'i');
  const tag = `<meta ${attrName}="${attrVal}" content="${safeContent}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace('</head>', `    ${tag}\n  </head>`);
}

export function injectCardSeoHtml(
  rawHtml: string,
  slug: string,
  card: StoredCardRecord | null,
  origin: string
): string {
  const meta = buildCardOgMetadata(slug, card, origin);
  let html = rawHtml.replace(/<meta\s+name="google-adsense-account"[^>]*>\s*/i, '');

  if (!html.includes('<base href="')) {
    html = html.replace('<head>', '<head>\n    <base href="/" />');
  }

  const safeTitle = escapeHtmlAttr(meta.title);
  if (/<title>.*?<\/title>/is.test(html)) {
    html = html.replace(/<title>.*?<\/title>/is, `<title>${safeTitle}</title>`);
  } else {
    html = html.replace('</head>', `    <title>${safeTitle}</title>\n  </head>`);
  }

  html = replaceOrInsertMeta(html, 'name', 'description', meta.description);
  html = replaceOrInsertMeta(html, 'name', 'robots', 'noindex, nofollow');

  if (/<link rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />`);
  } else {
    html = html.replace('</head>', `    <link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />\n  </head>`);
  }

  html = replaceOrInsertMeta(html, 'property', 'og:site_name', 'PreciousWishes');
  html = replaceOrInsertMeta(html, 'property', 'og:type', 'website');
  html = replaceOrInsertMeta(html, 'property', 'og:url', meta.canonicalUrl);
  html = replaceOrInsertMeta(html, 'property', 'og:title', meta.title);
  html = replaceOrInsertMeta(html, 'property', 'og:description', meta.description);
  html = replaceOrInsertMeta(html, 'property', 'og:image', meta.ogImage);
  html = replaceOrInsertMeta(html, 'property', 'og:image:secure_url', meta.ogImage);
  html = replaceOrInsertMeta(html, 'property', 'og:image:width', '1200');
  html = replaceOrInsertMeta(html, 'property', 'og:image:height', '630');
  html = replaceOrInsertMeta(html, 'property', 'og:image:type', 'image/jpeg');
  html = replaceOrInsertMeta(html, 'property', 'og:image:alt', meta.title);

  html = html.replace(/<meta\s+property="twitter:[^"]*"[^>]*>\s*/gi, '');
  html = replaceOrInsertMeta(html, 'name', 'twitter:card', 'summary_large_image');
  html = replaceOrInsertMeta(html, 'name', 'twitter:url', meta.canonicalUrl);
  html = replaceOrInsertMeta(html, 'name', 'twitter:title', meta.title);
  html = replaceOrInsertMeta(html, 'name', 'twitter:description', meta.description);
  html = replaceOrInsertMeta(html, 'name', 'twitter:image', meta.ogImage);
  html = replaceOrInsertMeta(html, 'name', 'twitter:image:alt', meta.title);

  if (card) {
    // Escape '<' cleanly so inline JSON cannot break out of <script>
    const safeJson = JSON.stringify(card).replace(/</g, '\\u003c');
    const preloadScript = `\n    <script id="__PW_INITIAL_CARD__">window.__INITIAL_CARD__ = ${safeJson};</script>`;
    if (html.includes('id="__PW_INITIAL_CARD__"')) {
      html = html.replace(/<script id="__PW_INITIAL_CARD__"[^>]*>.*?<\/script>/is, preloadScript);
    } else {
      html = html.replace('</head>', `${preloadScript}\n  </head>`);
    }
  }

  return html;
}
