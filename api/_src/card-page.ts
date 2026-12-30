import fs from 'fs';
import path from 'path';
import { getCardBySlug } from '../../src/lib/server/cardDb';
import { getBellevueCardBySlug, BELLEVUE_OCCASIONS } from '../../src/lib/server/bellevueApiHandlers';
import { buildBaseOrigin, injectCardSeoHtml } from '../../src/lib/server/cardMetadata';

let cachedTemplateHtml: string | null = null;

async function getIndexHtmlTemplate(origin: string): Promise<string> {
  if (cachedTemplateHtml) return cachedTemplateHtml;

  const candidates = [
    path.join(process.cwd(), 'dist', 'spa.html'),
    path.join(process.cwd(), 'dist', 'index.html'),
    path.join(process.cwd(), 'index.html'),
  ];

  for (const candidate of candidates) {
    try {
      if (fs.existsSync(candidate)) {
        const content = fs.readFileSync(candidate, 'utf8');
        if (content.includes('<div id="root">')) {
          cachedTemplateHtml = content;
          return content;
        }
      }
    } catch {
      // ignore local fs lookup errors on serverless
    }
  }

  // Fallback for serverless environments where dist/spa.html is served statically from CDN
  let res = await fetch(`${origin}/spa.html`);
  if (!res.ok) {
    res = await fetch(`${origin}/index.html`);
  }
  if (!res.ok) {
    throw new Error(`Unable to fetch base SPA template (${res.status})`);
  }
  const fetched = await res.text();
  cachedTemplateHtml = fetched;
  return fetched;
}

async function sendNotFound(res: any, origin: string) {
  let notFoundHtml = '';
  const nfCandidates = [
    path.join(process.cwd(), 'dist', '404.html'),
    path.join(process.cwd(), '404.html'),
  ];
  for (const candidate of nfCandidates) {
    try {
      if (fs.existsSync(candidate)) {
        notFoundHtml = fs.readFileSync(candidate, 'utf8');
        break;
      }
    } catch {
      // ignore
    }
  }
  if (!notFoundHtml) {
    try {
      const nfRes = await fetch(`${origin}/404.html`);
      if (nfRes.ok) notFoundHtml = await nfRes.text();
    } catch {
      // ignore
    }
  }
  if (!notFoundHtml) {
    notFoundHtml = '<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Page Not Found (404) | PreciousWishes</title></head><body><h1>Page Not Found (404)</h1><p>The page you are looking for does not exist.</p><a href="/">Return Home</a></body></html>';
  } else if (/<meta\s+name="robots"/i.test(notFoundHtml)) {
    notFoundHtml = notFoundHtml.replace(/<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />');
  } else {
    notFoundHtml = notFoundHtml.replace('</head>', '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-cache');
  return res.status(404).send(notFoundHtml);
}

export default async function handler(req: any, res: any) {
  try {
    const slug = String(req.query?.slug || '').trim();
    const mode = String(req.query?.mode || '').trim().toLowerCase();
    const origin = buildBaseOrigin(
      req.headers?.['x-forwarded-host'] || req.headers?.host,
      req.headers?.['x-forwarded-proto']
    );

    if (mode === 'doodles-seo') {
      let doodleHtml = '';
      const doodleCandidates = [
        path.join(process.cwd(), 'dist', 'doodles-seo.html'),
        path.join(process.cwd(), 'doodles-seo.html'),
      ];
      for (const candidate of doodleCandidates) {
        try {
          if (fs.existsSync(candidate)) {
            doodleHtml = fs.readFileSync(candidate, 'utf8');
            break;
          }
        } catch {
          // ignore
        }
      }
      if (!doodleHtml) {
        for (const urlPath of ['/doodles-seo.html', '/doodles-seo']) {
          try {
            const dRes = await fetch(`${origin}${urlPath}`);
            if (dRes.ok) {
              doodleHtml = await dRes.text();
              break;
            }
          } catch {
            // ignore
          }
        }
      }
      if (!doodleHtml) {
        doodleHtml = await getIndexHtmlTemplate(origin);
      }
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache, s-maxage=300, stale-while-revalidate=600');
      return res.status(200).send(doodleHtml);
    }

    if (mode === '404') {
      return await sendNotFound(res, origin);
    }

    if (mode === 'bellevue') {
      const [templateHtml, blvCard] = await Promise.all([
        getIndexHtmlTemplate(origin),
        slug ? getBellevueCardBySlug(slug) : Promise.resolve(null),
      ]);
      if (!blvCard) {
        return await sendNotFound(res, origin);
      }
      const occMeta = BELLEVUE_OCCASIONS[blvCard.occasion] || BELLEVUE_OCCASIONS.welcome;
      const safeGuest = blvCard.guestName.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
      const pageTitle = `For ${safeGuest} | Bellevue Chalets by Pushella`;
      const pageDesc = `${occMeta.ogLabel} from Bellevue Chalets by Pushella, Ambewela. Tap to open your personal greeting card.`;
      const ogImg = `${origin}/api/og?brand=bellevue&r=${encodeURIComponent(blvCard.guestName)}&occ=bellevue-${encodeURIComponent(blvCard.occasion)}`;
      const canonical = `${origin}/bellevuechalets/${encodeURIComponent(blvCard.slug)}`;
      const safeJson = JSON.stringify(blvCard).replace(/</g, '\\u003c');

      let html = templateHtml;
      if (!html.includes('<base href="')) {
        html = html.replace('<head>', '<head>\n    <base href="/" />');
      }
      html = html
        .replace(/<meta name="google-adsense-account"[^>]*>\s*/i, '')
        .replace(/<title>.*?<\/title>/is, `<title>${pageTitle}</title>`)
        .replace(/<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />')
        .replace(/<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${pageDesc}" />`)
        .replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`)
        .replace('</head>', `
    <meta property="og:site_name" content="Bellevue Chalets by Pushella" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${pageTitle}" />
    <meta property="og:description" content="${pageDesc}" />
    <meta property="og:image" content="${ogImg}" />
    <meta property="og:image:secure_url" content="${ogImg}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="twitter:card" content="summary_large_image" />
    <meta property="twitter:title" content="${pageTitle}" />
    <meta property="twitter:description" content="${pageDesc}" />
    <meta property="twitter:image" content="${ogImg}" />
    <script id="__PW_INITIAL_BELLEVUE__">window.__INITIAL_BELLEVUE_CARD__ = ${safeJson};</script>
  </head>`);
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.setHeader('Cache-Control', 'no-cache');
      return res.status(200).send(html);
    }

    const [templateHtml, card] = await Promise.all([
      getIndexHtmlTemplate(origin),
      slug ? getCardBySlug(slug) : Promise.resolve(null),
    ]);

    const hasInlineCardPayload = Boolean(req.query?.card || req.query?.s || req.query?.sender || req.query?.tid);
    if (slug && !card && mode !== 'doodles' && mode !== 'handwritten' && !hasInlineCardPayload) {
      return await sendNotFound(res, origin);
    }

    let finalHtml = injectCardSeoHtml(templateHtml, slug, card, origin);
    if (mode === 'doodles' || mode === 'handwritten') {
      // Guarantee private doodle share links return noindex, nofollow in raw HTML
      if (/<meta\s+name="robots"/i.test(finalHtml)) {
        finalHtml = finalHtml.replace(
          /<meta\s+name="robots"[^>]*>/i,
          '<meta name="robots" content="noindex, nofollow" />'
        );
      } else {
        finalHtml = finalHtml.replace(
          '</head>',
          '    <meta name="robots" content="noindex, nofollow" />\n  </head>'
        );
      }
      finalHtml = finalHtml
        .replace(/<title>.*?<\/title>/is, '<title>Someone sent you a Doodle | PreciousWishes</title>')
        .replace(
          /<meta\s+property="og:title"[^>]*>/i,
          '<meta property="og:title" content="Someone sent you a Doodle | PreciousWishes" />'
        )
        .replace(
          /<meta\s+property="og:description"[^>]*>/i,
          '<meta property="og:description" content="Tap to reveal this cheerful doodle and song." />'
        );
    }

    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'no-cache, s-maxage=60, stale-while-revalidate=300');
    return res.status(200).send(finalHtml);
  } catch (err: any) {
    console.error('[api/card-page] Error rendering card metadata:', err);
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    return res
      .status(200)
      .send('<!doctype html><html><head><meta http-equiv="refresh" content="0;url=/"></head><body></body></html>');
  }
}
