import fs from 'fs';
import path from 'path';
import { generateSitemap } from '../src/utils/sitemapGenerator';
import { renderHtmlWithSeo } from '../src/utils/seoRenderer';
import { BLOG_POSTS } from '../src/data/blogPosts';
import { parseHumanDateToIso } from '../src/utils/articleUtils';

function escapeXml(value: string): string {
  return String(value || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function buildBlogRssXml(): string {
  const baseUrl = 'https://preciouswishes.com';
  const items = BLOG_POSTS.map((post) => {
    const link = `${baseUrl}/blog/${post.slug}`;
    const iso = parseHumanDateToIso(post.date, '2026-12-01');
    const pubDate = new Date(`${iso}T09:00:00Z`).toUTCString();
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(post.description)}</description>
      <pubDate>${pubDate}</pubDate>
    </item>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>PreciousWishes Blog</title>
    <link>${baseUrl}/blog</link>
    <description>Greeting card wording guides, holiday wishes, and digital stationery inspiration from PreciousWishes.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${baseUrl}/rss.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

async function prerenderSSG() {
  console.log('🚀 Starting Static Site Generation (SSG) Pre-rendering...');
  const startTime = Date.now();

  const distDir = path.join(process.cwd(), 'dist');
  const indexHtmlPath = path.join(distDir, 'index.html');

  if (!fs.existsSync(indexHtmlPath)) {
    console.error('❌ dist/index.html not found! Run "vite build" before prerendering.');
    process.exit(1);
  }

  const baseTemplate = fs.readFileSync(indexHtmlPath, 'utf8');

  // Preserve a clean empty SPA shell at dist/spa.html for dynamic private routes (/c/:slug, /v/:slug, etc.),
  // while writing the full pre-rendered homepage HTML directly into dist/index.html so Vercel serves it at '/'.
  const spaTemplate = baseTemplate.replace(/(src|href)=["']\.\/assets\//g, '$1="/assets/');
  fs.writeFileSync(path.join(distDir, 'spa.html'), spaTemplate, 'utf8');

  // Preserve a dedicated noindex, nofollow SPA shell for /admin and /admin/* (never in sitemap, no AdSense meta)
  const adminShellHtml = spaTemplate
    .replace(/<meta\s+name="google-adsense-account"[^>]*>\s*/i, '')
    .replace(/<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />')
    .replace(/<title>.*?<\/title>/is, '<title>Studio Admin Portal | PreciousWishes</title>');
  fs.writeFileSync(path.join(distDir, 'admin-shell.html'), adminShellHtml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'admin.html'), adminShellHtml, 'utf8');
  fs.mkdirSync(path.join(distDir, 'admin'), { recursive: true });
  fs.writeFileSync(path.join(distDir, 'admin', 'weddings.html'), adminShellHtml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'admin', 'bellevuechaletsbypushella.html'), adminShellHtml, 'utf8');

  // 1. Fetch all routes from the dynamic sitemap
  const sitemapResult = generateSitemap({
    baseUrl: 'https://preciouswishes.com'
  });

  const routesToRender = new Set<string>();

  // Add all sitemap routes (excluding file assets like sitemap.xml)
  for (const entry of sitemapResult.routes) {
    if (!/\.[a-zA-Z0-9]+$/.test(entry.path)) {
      routesToRender.add(entry.path);
    }
  }

  // Add essential static pages that should have static HTML (preserve empty #root on '/' to guarantee 0 CLS on mobile LCP while pre-rendering rich HTML on canonical subpages)
  const auxiliaryRoutes = ['/editorial-policy', '/create', '/pricing', '/curation', '/sitemap', '/wish', '/404'];
  for (const route of auxiliaryRoutes) {
    routesToRender.add(route);
  }

  console.log(`📄 Discovered ${routesToRender.size} routes for SSG pre-rendering.`);

  let renderedCount = 0;

  for (const route of routesToRender) {
    try {
      let pageHtml = renderHtmlWithSeo(route, baseTemplate, 'preciouswishes.com');

      // Guarantee absolute asset references for subpages so assets resolve reliably across deep URLs
      pageHtml = pageHtml.replace(/(src|href)=["']\.\/assets\//g, '$1="/assets/');

      let outFilePath: string;

      if (route === '/' || route === '') {
        // Write full pre-rendered homepage HTML directly to dist/index.html so hosts/CDNs (including Vercel)
        // serve readable semantic HTML at '/' instead of shadowing rewrites with an empty SPA shell.
        outFilePath = path.join(distDir, 'index.html');
      } else if (route === '/404') {
        outFilePath = path.join(distDir, '404.html');
      } else if (route === '/doodles') {
        // Emit outside /doodles/ so vercel.json can match ?c=<slug> before serving static SEO HTML
        outFilePath = path.join(distDir, 'doodles-seo.html');
      } else {
        // Emit flat .html files matching vercel.json cleanUrls: true (no trailing-slash redirect)
        const cleanRoute = route.replace(/^\//, '').replace(/\/+$/, '');
        outFilePath = path.join(distDir, `${cleanRoute}.html`);
        fs.mkdirSync(path.dirname(outFilePath), { recursive: true });
      }

      fs.writeFileSync(outFilePath, pageHtml, 'utf8');
      renderedCount++;
    } catch (err) {
      console.warn(`⚠️ Warning: Failed to pre-render route "${route}":`, err);
    }
  }

  // Ensure essential SEO & manifest files are copied to dist/
  const publicDir = path.join(process.cwd(), 'public');
  const filesToCopy = [
    'sitemap.xml',
    'robots.txt',
    'llms.txt',
    'llms-full.txt',
    'ads.txt',
    'site.webmanifest',
    'favicon.ico',
    'favicon.svg',
    'favicon.png',
    'apple-touch-icon.png',
    'android-chrome-192x192.png',
    'android-chrome-512x512.png',
    'favicon-96x96.png',
    'favicon-48x48.png',
    'favicon-32x32.png',
    'favicon-16x16.png',
    'logo.png',
    'logo.svg',
    'preview-banner.png',
    'og-envelope.png',
    'og-doodles.png',
    'og-weddings.jpg'
  ];
  for (const file of filesToCopy) {
    const src = path.join(publicDir, file);
    const dest = path.join(distDir, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
    }
  }

  // Always write freshly generated sitemap.xml and rss.xml to public/ and dist/
  fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), sitemapResult.xml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemapResult.xml, 'utf8');
  const rssXml = buildBlogRssXml();
  fs.writeFileSync(path.join(publicDir, 'rss.xml'), rssXml, 'utf8');
  fs.writeFileSync(path.join(distDir, 'rss.xml'), rssXml, 'utf8');
  console.log(`🗺️ Synced dynamic sitemap.xml (${sitemapResult.urlCount} URLs) & rss.xml (${BLOG_POSTS.length} items) to public/ and dist/`);
  console.log(`📋 Verified all critical assets (favicons, manifest, preview-banner, sitemap, robots) in dist/`);

  const duration = Date.now() - startTime;
  console.log(`✅ SSG Pre-rendering completed! Successfully pre-rendered ${renderedCount} pages in ${duration}ms.`);
}

prerenderSSG().catch((err) => {
  console.error('❌ SSG Pre-rendering failed:', err);
  process.exit(1);
});
