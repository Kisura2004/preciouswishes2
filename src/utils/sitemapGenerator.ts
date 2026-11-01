import fs from 'fs';
import path from 'path';
import { BLOG_POSTS } from '../data/blogPosts';

export interface SitemapRouteEntry {
  path: string;
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
  category?: string;
}

export interface SitemapOptions {
  baseUrl?: string;
  appPath?: string;
  today?: string;
}

export interface SitemapResult {
  xml: string;
  urlCount: number;
  routes: SitemapRouteEntry[];
  timestamp: string;
}

// Known template categories to expand for /templates/:category
export const EXPANDABLE_TEMPLATE_CATEGORIES = [
  'birthday',
  'wedding',
  'anniversary',
  'christmas',
  'halloween',
  'deepawali',
  'diwali',
  'thanksgiving',
  'mothersday',
  'mothers-day',
  'baby',
  'new-baby',
  'sympathy',
  'getwell',
  'get-well',
  'thankyou',
  'thank-you',
  'congratulations',
  'graduation',
  'goodluck',
  'girlfriend',
  'apology'
];

/**
 * Parses `App.tsx` from the file system to extract all declared `<Route path="..." />` strings.
 */
export function extractRoutesFromAppTsx(appFilePath?: string): string[] {
  const targetPath = appFilePath || path.join(process.cwd(), 'src', 'App.tsx');
  
  if (!fs.existsSync(targetPath)) {
    console.warn(`[sitemapGenerator] App.tsx not found at ${targetPath}, using default routes fallback.`);
    return [];
  }

  const content = fs.readFileSync(targetPath, 'utf8');
  const routeRegex = /<Route\s+[^>]*path=["']([^"']+)["']/g;
  const rawRoutes: string[] = [];
  let match: RegExpExecArray | null;

  while ((match = routeRegex.exec(content)) !== null) {
    const route = match[1].trim();
    if (route && !rawRoutes.includes(route)) {
      rawRoutes.push(route);
    }
  }

  return rawRoutes;
}

/**
 * Assigns appropriate SEO priority, update frequency, and categorization based on route patterns.
 */
function getRouteMetadata(routePath: string): {
  priority: number;
  changefreq: 'daily' | 'weekly' | 'monthly';
  category: string;
} {
  // Homepage
  if (routePath === '' || routePath === '/') {
    return { priority: 1.0, changefreq: 'daily', category: 'core' };
  }

  // Blog hub
  if (routePath === '/blog') {
    return { priority: 0.90, changefreq: 'daily', category: 'blog-hub' };
  }

  // Individual blog articles
  if (routePath.startsWith('/blog/')) {
    return { priority: 0.85, changefreq: 'weekly', category: 'blog-post' };
  }

  // Top high-intent search keyword landing pages & primary interactive generators
  if (
    routePath.includes('generator') ||
    routePath === '/halloween-card' ||
    routePath === '/halloween-cards' ||
    routePath === '/christmas-card' ||
    routePath === '/christmas-cards' ||
    routePath === '/halloween'
  ) {
    return { priority: 0.98, changefreq: 'daily', category: 'high-intent-generator' };
  }

  // Top occasion card type index pages
  if (routePath.endsWith('-cards') || routePath === '/birthday-cards' || routePath === '/mothersday') {
    return { priority: 0.95, changefreq: 'daily', category: 'card-category-landing' };
  }

  // Core application hubs
  if (['/templates', '/gallery', '/create', '/wish', '/wishes'].includes(routePath)) {
    return { priority: 0.92, changefreq: 'daily', category: 'app-hub' };
  }

  // Individual template categories (e.g., /templates/birthday)
  if (routePath.startsWith('/templates/')) {
    return { priority: 0.90, changefreq: 'weekly', category: 'template-category' };
  }

  // Blog hub
  if (routePath === '/blog') {
    return { priority: 0.90, changefreq: 'daily', category: 'blog-hub' };
  }

  // Individual blog articles
  if (routePath.startsWith('/blog/')) {
    return { priority: 0.85, changefreq: 'weekly', category: 'blog-post' };
  }

  // General marketing & informational pages
  if (['/pricing', '/about', '/contact', '/faq'].includes(routePath)) {
    return { priority: 0.70, changefreq: 'weekly', category: 'info' };
  }

  // Trust, editorial policy & compliance pages
  if (
    ['/privacy-policy', '/privacy', '/terms-of-service', '/terms', '/editorial-policy', '/curation', '/curation-log'].includes(
      routePath
    )
  ) {
    return { priority: 0.50, changefreq: 'monthly', category: 'legal-policy' };
  }

  // Default fallback
  return { priority: 0.80, changefreq: 'weekly', category: 'general' };
}

/**
 * Scans App.tsx, expands parameterized routes (:category, :slug), and returns all indexable routes.
 */
export function buildIndexableRoutes(options: SitemapOptions = {}): SitemapRouteEntry[] {
  const baseUrl = (options.baseUrl || 'https://preciouswishes.com').replace(/\/+$/, '');
  const today = options.today || new Date().toISOString().split('T')[0];

  // 1. Scan raw routes from App.tsx
  const rawRoutes = extractRoutesFromAppTsx(options.appPath);

  // Fallback route list if file scanning returned nothing (e.g. bundled SSR environment)
  const defaultRoutes = [
    '/',
    '/create',
    '/templates',
    '/gallery',
    '/wish',
    '/christmas-card',
    '/halloween-card',
    '/halloween-cards',
    '/halloween',
    '/birthday-cards',
    '/wedding-cards',
    '/anniversary-cards',
    '/christmas-cards',
    '/thank-you-cards',
    '/get-well-cards',
    '/congratulations-cards',
    '/mothers-day-cards',
    '/mothersday',
    '/baby-cards',
    '/sympathy-cards',
    '/thanksgiving-cards',
    '/greeting-card-generator',
    '/birthday-card-generator',
    '/congratulations-card-generator',
    '/wish-generator',
    '/wishes',
    '/editorial-policy',
    '/pricing',
    '/about',
    '/contact',
    '/faq',
    '/privacy-policy',
    '/privacy',
    '/terms-of-service',
    '/terms',
    '/curation',
    '/curation-log',
    '/blog'
  ];

  const sourceRoutes = rawRoutes.length > 0 ? rawRoutes : defaultRoutes;
  const expandedRoutes: string[] = [];

  // Exclude private / dynamic user state routes from search index
  const excludedPatterns = [
    /^\*$/,                  // 404 wildcard
    /^\/admin(\/.*)?$/,      // Admin panel (blocked in robots.txt)
    /^\/c\/:/,               // Private user recipient cards
    /^\/v\/:/                // Private recipient cards
  ];

  for (const route of sourceRoutes) {
    if (excludedPatterns.some((pattern) => pattern.test(route))) {
      continue;
    }

    // Dynamic Parameter: /templates/:category
    if (route === '/templates/:category' || route.includes(':category')) {
      for (const cat of EXPANDABLE_TEMPLATE_CATEGORIES) {
        const expanded = route.replace(':category', cat);
        if (!expandedRoutes.includes(expanded)) {
          expandedRoutes.push(expanded);
        }
      }
      continue;
    }

    // Dynamic Parameter: /blog/:slug
    if (route === '/blog/:slug' || route.includes(':slug')) {
      if (Array.isArray(BLOG_POSTS) && BLOG_POSTS.length > 0) {
        for (const post of BLOG_POSTS) {
          if (post.slug) {
            const expanded = route.replace(':slug', post.slug);
            if (!expandedRoutes.includes(expanded)) {
              expandedRoutes.push(expanded);
            }
          }
        }
      }
      continue;
    }

    // Static route
    if (!expandedRoutes.includes(route)) {
      expandedRoutes.push(route);
    }
  }

  // Ensure root '/' is always first
  if (!expandedRoutes.includes('/')) {
    expandedRoutes.unshift('/');
  }

  // Map into SitemapRouteEntry with prioritized sorting
  const entries: SitemapRouteEntry[] = expandedRoutes.map((routePath) => {
    const meta = getRouteMetadata(routePath);
    const cleanPath = routePath.startsWith('/') ? routePath : `/${routePath}`;
    const loc = cleanPath === '/' ? `${baseUrl}/` : `${baseUrl}${cleanPath}`;

    return {
      path: cleanPath,
      loc,
      lastmod: today,
      changefreq: meta.changefreq,
      priority: meta.priority,
      category: meta.category
    };
  });

  // Sort descending by priority, then ascending by path
  entries.sort((a, b) => {
    if (b.priority !== a.priority) {
      return b.priority - a.priority;
    }
    return a.path.localeCompare(b.path);
  });

  return entries;
}

/**
 * Builds standard XML conforming to Google/Sitemap Protocol 0.9.
 */
export function buildSitemapXml(routes: SitemapRouteEntry[]): string {
  const xmlEntries = routes
    .map((r) => {
      return `  <url>
    <loc>${r.loc}</loc>
    <lastmod>${r.lastmod}</lastmod>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority.toFixed(2)}</priority>
  </url>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${xmlEntries}
</urlset>
`;
}

/**
 * Main sitemap generation function.
 */
export function generateSitemap(options: SitemapOptions = {}): SitemapResult {
  const routes = buildIndexableRoutes(options);
  const xml = buildSitemapXml(routes);

  return {
    xml,
    urlCount: routes.length,
    routes,
    timestamp: options.today || new Date().toISOString()
  };
}

/**
 * Writes the generated sitemap to the file system (public/sitemap.xml and dist/sitemap.xml if available).
 */
export async function writeSitemapToFile(destPath?: string, options: SitemapOptions = {}): Promise<{
  success: boolean;
  urlCount: number;
  filePath: string;
}> {
  const result = generateSitemap(options);
  const defaultPublicPath = destPath || path.join(process.cwd(), 'public', 'sitemap.xml');

  // Ensure directory exists
  const publicDir = path.dirname(defaultPublicPath);
  if (!fs.existsSync(publicDir)) {
    fs.mkdirSync(publicDir, { recursive: true });
  }

  // Write to primary target (public/sitemap.xml)
  fs.writeFileSync(defaultPublicPath, result.xml, 'utf8');

  // Also write to dist/sitemap.xml if dist directory exists (e.g. after build)
  const distPath = path.join(process.cwd(), 'dist', 'sitemap.xml');
  if (fs.existsSync(path.join(process.cwd(), 'dist'))) {
    try {
      fs.writeFileSync(distPath, result.xml, 'utf8');
    } catch {
      // Ignore if dist is read-only
    }
  }

  return {
    success: true,
    urlCount: result.urlCount,
    filePath: defaultPublicPath
  };
}
