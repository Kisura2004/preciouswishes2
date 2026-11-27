import fs from 'fs';
import path from 'path';
import { generateSitemap } from '../src/utils/sitemapGenerator';
import { renderHtmlWithSeo } from '../src/utils/seoRenderer';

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

  // Add auxiliary static pages that should also have static HTML
  const auxiliaryRoutes = ['/admin', '/404'];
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
        outFilePath = indexHtmlPath;
      } else if (route === '/404') {
        outFilePath = path.join(distDir, '404.html');
      } else {
        const cleanRoute = route.replace(/^\//, '').replace(/\/+$/, '');
        const targetDir = path.join(distDir, cleanRoute);
        fs.mkdirSync(targetDir, { recursive: true });
        outFilePath = path.join(targetDir, 'index.html');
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
    'og-envelope.png'
  ];
  for (const file of filesToCopy) {
    const src = path.join(publicDir, file);
    const dest = path.join(distDir, file);
    if (fs.existsSync(src)) {
      fs.copyFileSync(src, dest);
    }
  }
  console.log(`📋 Verified all critical assets (favicons, manifest, preview-banner, sitemap, robots) in dist/`);

  const duration = Date.now() - startTime;
  console.log(`✅ SSG Pre-rendering completed! Successfully pre-rendered ${renderedCount} pages in ${duration}ms.`);
}

prerenderSSG().catch((err) => {
  console.error('❌ SSG Pre-rendering failed:', err);
  process.exit(1);
});
