import fs from 'fs';
import path from 'path';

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
  '/thanksgiving',
  '/thanksgiving-card',
  '/thanksgiving-cards',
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
  '/api/',
  '/admin',
  '/admin/*',
  '/c/',
  '/v/',
  '/w/',
  '/w/*',
  '/card',
  '/card/*',
  '/view',
  '/view/*',
  '/open',
  '/open/*',
  '/*/:wishId',
  '/christmas/:wishId',
  '/thanksgiving/:wishId',
  '/deepawali/:wishId',
  '/halloween/:wishId',
  '/create?*',
  '/*?template=*',
  '/*?from=*'
];

/**
 * Generates automated, SEO-optimized robots.txt crawler directives.
 * Explicitly allows all crawlers (User-agent: *, Allow: /), blocks private/admin/API routes,
 * ensures Googlebot and Mediapartners-Google can crawl all public assets,
 * and explicitly points to Sitemap: https://preciouswishes.com/sitemap.xml.
 */
export function generateRobotsTxt(options: RobotsOptions = {}): string {
  const baseUrl = (options.baseUrl || 'https://preciouswishes.com').replace(/\/+$/, '');

  return `# ==============================================================================
# PreciousWishes robots.txt Directives
# Dynamic Search Engine Crawling & Indexation Configuration
# ==============================================================================

# Googlebot Directives: Full access to public pages, CSS, JS, and assets
User-agent: Googlebot
Allow: /
Allow: /*.js
Allow: /*.css
Allow: /assets/
${DISALLOWED_ROUTES.map((r) => `Disallow: ${r}`).join('\n')}

# Universal Crawler Directives: Allow all crawlers
User-agent: *
Allow: /
${DISALLOWED_ROUTES.map((r) => `Disallow: ${r}`).join('\n')}

# Google AdSense Crawler Directives
User-agent: Mediapartners-Google
Allow: /

# Google Display Ads Crawler
User-agent: Google-Display-Ads-Bot
Allow: /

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
    allowedCount: 1,
    disallowedCount: DISALLOWED_ROUTES.length,
    timestamp: new Date().toISOString(),
    filePath: defaultPublicPath
  };
}
