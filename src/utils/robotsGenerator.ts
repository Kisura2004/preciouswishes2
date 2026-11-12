import fs from 'fs';
import path from 'path';
import { extractRoutesFromAppTsx } from './sitemapGenerator';

export interface RobotsOptions {
  baseUrl?: string;
  appPath?: string;
  allowAllGenerators?: boolean;
}

export interface RobotsResult {
  content: string;
  allowedCount: number;
  disallowedCount: number;
  timestamp: string;
  filePath?: string;
}

/**
 * High-value keyword landing pages that search engines must explicitly prioritize and crawl.
 */
export const CORE_KEYWORD_LANDING_PAGES = [
  '/quick',
  '/wish-friends',
  '/cheer-people',
  '/cheerup-a-friend',
  '/good-luck-wishes',
  '/greeting-card-generator',
  '/birthday-card-generator',
  '/congratulations-card-generator',
  '/wish-generator',
  '/birthday-cards',
  '/wedding-cards',
  '/anniversary-cards',
  '/christmas-cards',
  '/halloween-card',
  '/halloween-cards',
  '/diwali',
  '/diwali-card',
  '/deepawali-card',
  '/thank-you-cards',
  '/get-well-cards',
  '/congratulations-cards',
  '/mothers-day-cards',
  '/mothersday',
  '/baby-cards',
  '/sympathy-cards',
  '/thanksgiving-cards',
  '/templates',
  '/gallery',
  '/wishes',
  '/blog'
];

/**
 * Standard disallowed routes for privacy and security.
 */
export const DISALLOWED_ROUTES = [
  '/admin',
  '/admin/*',
  '/api/',
  '/c/',
  '/v/',
  '/w/',
  '/w/*',
  '/*/:wishId',
  '/christmas/:wishId',
  '/deepawali/:wishId',
  '/halloween/:wishId',
  '/create?*',
  '/*?template=*',
  '/*?from=*'
];

/**
 * Generates automated, SEO-optimized robots.txt crawler directives.
 */
export function generateRobotsTxt(options: RobotsOptions = {}): string {
  const baseUrl = (options.baseUrl || 'https://preciouswishes.com').replace(/\/+$/, '');
  const scannedRoutes = extractRoutesFromAppTsx(options.appPath);

  // Collect keyword routes from scanned routes or fallback list
  const keywordRoutes = new Set<string>(CORE_KEYWORD_LANDING_PAGES);
  for (const r of scannedRoutes) {
    if (r.includes('generator') || r.endsWith('-cards') || r === '/wishes' || r === '/blog') {
      keywordRoutes.add(r);
    }
  }

  const sortedKeywordRoutes = Array.from(keywordRoutes).sort();

  return `# ==============================================================================
# PreciousWishes Automated robots.txt Directives
# Dynamic Search Engine Crawling & Indexation Configuration
# Generated automatically to maximize keyword landing page indexing
# ==============================================================================

# Universal Crawler Directives
User-agent: *
Allow: /
Allow: /ads.txt
${sortedKeywordRoutes.map((r) => `Allow: ${r}`).join('\n')}
Allow: /templates/*
Allow: /blog/*
${DISALLOWED_ROUTES.map((r) => `Disallow: ${r}`).join('\n')}

# Googlebot Optimized Directives
User-agent: Googlebot
Allow: /
Allow: /ads.txt
${sortedKeywordRoutes.map((r) => `Allow: ${r}`).join('\n')}
Allow: /templates/*
Allow: /blog/*
${DISALLOWED_ROUTES.map((r) => `Disallow: ${r}`).join('\n')}

# Google AdSense Crawler Directives
User-agent: Mediapartners-Google
Allow: /
Allow: /ads.txt

# Google Display Ads Crawler
User-agent: Google-Display-Ads-Bot
Allow: /
Allow: /ads.txt

# Bingbot Optimized Directives
User-agent: Bingbot
Allow: /
Allow: /ads.txt
${sortedKeywordRoutes.map((r) => `Allow: ${r}`).join('\n')}
Allow: /templates/*
Allow: /blog/*
${DISALLOWED_ROUTES.map((r) => `Disallow: ${r}`).join('\n')}

# Host and Sitemap Definitions
Host: ${baseUrl}
Sitemap: ${baseUrl}/sitemap.xml
`;
}

/**
 * Writes the generated robots.txt to disk (public/robots.txt and dist/robots.txt if available).
 */
export async function writeRobotsToFile(
  destPath?: string,
  options: RobotsOptions = {}
): Promise<RobotsResult> {
  const content = generateRobotsTxt(options);
  const defaultPublicPath = destPath || path.join(process.cwd(), 'public', 'robots.txt');

  // Ensure destination directory exists
  const publicDir = path.dirname(defaultPublicPath);
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Write to public/robots.txt
  fs.writeFileSync(defaultPublicPath, content, 'utf8');

  // Also write to dist/robots.txt if dist directory exists
  const distPath = path.join(process.cwd(), 'dist', 'robots.txt');
  if (fs.existsSync(path.join(process.cwd(), 'dist'))) {
    try {
      fs.writeFileSync(distPath, content, 'utf8');
    } catch {
      // Ignore if dist is read-only
    }
  }

  return {
    content,
    allowedCount: CORE_KEYWORD_LANDING_PAGES.length,
    disallowedCount: DISALLOWED_ROUTES.length,
    timestamp: new Date().toISOString(),
    filePath: defaultPublicPath
  };
}
