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

export default async function handler(req: any, res: any) {
  try {
    const slug = String(req.query?.slug || '').trim();
    const origin = buildBaseOrigin(
      req.headers?.['x-forwarded-host'] || req.headers?.host,
      req.headers?.['x-forwarded-proto']
    );

    const [templateHtml, card] = await Promise.all([
      getIndexHtmlTemplate(origin),
      slug ? getCardBySlug(slug) : Promise.resolve(null),
    ]);

    const finalHtml = injectCardSeoHtml(templateHtml, slug, card, origin);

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
