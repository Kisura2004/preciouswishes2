import fs from 'fs';
import path from 'path';
import { getCardBySlug } from '../../src/lib/server/cardDb';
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

    if (mode === 'christmas') {
      const sub = String(req.query?.sub || '').trim().toLowerCase();
      if (sub === 'handwritten') {
        let hwHtml = '';
        const hwCandidates = [
          path.join(process.cwd(), 'dist', 'handwritten-seo.html'),
          path.join(process.cwd(), 'handwritten-seo.html'),
        ];
        for (const candidate of hwCandidates) {
          try {
            if (fs.existsSync(candidate)) {
              hwHtml = fs.readFileSync(candidate, 'utf8');
              break;
            }
          } catch {
            // ignore
          }
        }
        if (!hwHtml) {
          for (const urlPath of ['/handwritten-seo.html', '/handwritten-seo']) {
            try {
              const hwRes = await fetch(`${origin}${urlPath}`);
              if (hwRes.ok) {
                hwHtml = await hwRes.text();
                break;
              }
            } catch {
              // ignore
            }
          }
        }
        if (!hwHtml) {
          hwHtml = await getIndexHtmlTemplate(origin);
        }
        res.setHeader('Content-Type', 'text/html; charset=utf-8');
        res.setHeader('Cache-Control', 'no-cache, s-maxage=300, stale-while-revalidate=600');
        return res.status(200).send(hwHtml);
      }
    }

    if (mode === '404' || mode === 'christmas') {
      return await sendNotFound(res, origin);
    }

    const [templateHtml, card] = await Promise.all([
      getIndexHtmlTemplate(origin),
      slug ? getCardBySlug(slug) : Promise.resolve(null),
    ]);

    const hasInlineCardPayload = Boolean(req.query?.card || req.query?.s || req.query?.sender || req.query?.tid);
    if (slug && !card && mode !== 'handwritten' && !hasInlineCardPayload) {
      return await sendNotFound(res, origin);
    }

    let finalHtml = injectCardSeoHtml(templateHtml, slug, card, origin);
    if (mode === 'handwritten') {
      // Guarantee private handwritten share links return noindex, nofollow in raw HTML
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
        .replace(/<title>.*?<\/title>/is, '<title>Someone sent you a Hand Written Card | PreciousWishes</title>')
        .replace(
          /<meta\s+property="og:title"[^>]*>/i,
          '<meta property="og:title" content="Someone sent you a Hand Written Card | PreciousWishes" />'
        )
        .replace(
          /<meta\s+property="og:description"[^>]*>/i,
          '<meta property="og:description" content="Tap to reveal this private hand written note and song." />'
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
