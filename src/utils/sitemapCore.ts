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
  today?: string;
  extraRoutes?: string[];
}

export interface SitemapResult {
  xml: string;
  urlCount: number;
  routes: SitemapRouteEntry[];
  timestamp: string;
}

// Known canonical template categories to expand for /templates/:category (no alias duplicates)
export const EXPANDABLE_TEMPLATE_CATEGORIES = [
  'holidays-christmas',
  'birthday',
  'thank-you',
  'congratulations',
  'wedding',
  'anniversary',
  'graduation',
  'get-well',
  'sympathy',
  'good-luck',
  'family-days'
];

// Baseline canonical indexable routes in PreciousWishes (high-value editorial & unique pages only)
export const STATIC_SITE_ROUTES = [
  '/',
  '/create',
  '/templates',
  '/weddings',
  '/christmas',
  '/christmas/handwritten',
  '/quick',
  '/greeting-card-generator',
  '/birthday-card-generator',
  '/birthday-wishes',
  '/congratulations-card-generator',
  '/wish-generator',
  '/wish-friends',
  '/cheer-people',
  '/good-luck-wishes',
  '/wedding-invitations',
  '/anniversary-wishes',
  '/holiday-cards',
  '/wishes',
  '/editorial-policy',
  '/about',
  '/contact',
  '/faq',
  '/privacy-policy',
  '/terms-of-service',
  '/blog'
];

/**
 * Assigns appropriate SEO priority, update frequency, and categorization based on route patterns.
 */
export function getRouteMetadata(routePath: string): {
  priority: number;
  changefreq: 'daily' | 'weekly' | 'monthly';
  category: string;
} {
  // Homepage
  if (routePath === '' || routePath === '/') {
    return { priority: 1.0, changefreq: 'daily', category: 'core' };
  }

  // Top high-intent search keyword landing pages & primary interactive generators
  if (
    routePath.includes('generator') ||
    routePath.startsWith('/quick') ||
    routePath === '/send-wish' ||
    routePath === '/wish-friends' ||
    routePath === '/cheer-people' ||
    routePath === '/cheerup-a-friend' ||
    routePath === '/good-luck-wishes' ||
    routePath === '/wedding-invitations' ||
    routePath === '/anniversary-wishes' ||
    routePath === '/holiday-cards' ||
    routePath === '/christmas' ||
    routePath === '/christmas/handwritten' ||
    routePath === '/christmas-card'
  ) {
    return { priority: 0.98, changefreq: 'daily', category: 'e-card-generators' };
  }

  // Top occasion card type index pages
  if (
    routePath.endsWith('-cards') ||
    routePath === '/birthday-cards' ||
    routePath === '/mothersday'
  ) {
    return { priority: 0.95, changefreq: 'daily', category: 'card-category-landing' };
  }

  // Standalone Weddings Portal
  if (routePath === '/weddings') {
    return { priority: 0.95, changefreq: 'weekly', category: 'weddings-portal' };
  }

  // Core application hubs
  if (['/templates', '/create', '/wish', '/w', '/wishes'].includes(routePath)) {
    return { priority: 0.92, changefreq: 'daily', category: 'app-hubs' };
  }

  // Individual template categories (e.g., /templates/birthday)
  if (routePath.startsWith('/templates/')) {
    return { priority: 0.90, changefreq: 'weekly', category: 'template-categories' };
  }

  // Blog hub
  if (routePath === '/blog') {
    return { priority: 0.90, changefreq: 'daily', category: 'blog-hub' };
  }

  // Individual blog articles
  if (routePath.startsWith('/blog/')) {
    return { priority: 0.88, changefreq: 'weekly', category: 'blog-posts' };
  }

  // General marketing & informational pages
  if (['/pricing', '/about', '/contact', '/faq'].includes(routePath)) {
    return { priority: 0.70, changefreq: 'weekly', category: 'info-pages' };
  }

  // Trust, editorial policy & compliance pages
  if (
    [
      '/privacy-policy',
      '/privacy',
      '/terms-of-service',
      '/terms',
      '/editorial-policy',
      '/curation',
      '/curation-log'
    ].includes(routePath)
  ) {
    return { priority: 0.50, changefreq: 'monthly', category: 'legal-policy' };
  }

  // Default fallback
  return { priority: 0.80, changefreq: 'weekly', category: 'general' };
}

// Static baseline release date for core routes (conforms to real content dates)
export const STATIC_CONTENT_RELEASE_DATE = '2026-12-07';

function parsePostDateToIso(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) {
      return d.toISOString().split('T')[0];
    }
  } catch {
    // ignore
  }
  return STATIC_CONTENT_RELEASE_DATE;
}

/**
 * Expands all static, dynamic parameterized template routes, and all blog posts into indexable routes.
 */
export function buildIndexableRoutes(
  options: SitemapOptions = {},
  sourceRoutes: string[] = STATIC_SITE_ROUTES
): SitemapRouteEntry[] {
  const baseUrl = (options.baseUrl || 'https://preciouswishes.com').replace(/\/+$/, '');
  const defaultLastmod = options.today || STATIC_CONTENT_RELEASE_DATE;

  const blogDateMap: Record<string, string> = {};
  if (Array.isArray(BLOG_POSTS)) {
    for (const post of BLOG_POSTS) {
      if (post.slug) {
        blogDateMap[`/blog/${post.slug}`] = parsePostDateToIso(post.date);
      }
    }
  }

  const expandedRoutes: string[] = [];

  // Exclude private routes, tool canvases, removed seasonal pages, and duplicate synonym aliases
  const excludedPatterns = [
    /^\*$/,                       // 404 wildcard
    /^\/admin(\/.*)?$/,           // Admin & Weddings Admin Studio
    /^\/weddings\/.+/,            // Weddings login & subpaths stay private
    /:coupleSlug/,                // Private couple wedding invitation URLs
    /^\/c(\/.*)?$/,               // Private recipient short links
    /^\/v(\/.*)?$/,               // Private recipient short links
    /^\/w(\/.*)?$/,               // Dynamic wish loader
    /^\/card(\/.*)?$/,            // Dynamic shared cards
    /^\/view(\/.*)?$/,            // Dynamic shared views
    /^\/open(\/.*)?$/,            // Dynamic shared views
    /:wishId/,                    // Parameterized routes
    /^\/w$/,
    /^\/wish$/,                   // Tool alias
    /^\/gallery$/,                // Redirect alias
    /^\/quick-wish$/,             // Synonym of /quick
    /^\/send-wish$/,              // Synonym of /quick
    /^\/cheerup-a-friend$/,       // Synonym of /cheer-people
    /^\/xmas$/,                   // Synonym of /christmas
    /^\/christmas-(card|cards|wish)$/,
    /^\/.+-cards$/,               // Canonicalized to /templates/:category
    /^\/.+-wishes$/,              // Canonicalized to /templates/:category
    /^\/mothersday$/,             // Canonicalized to /templates/family-days
    /^\/google/,
    /^\/sitemap(\.xml)?$/,
    /^\/curation(-log)?$/,
    /^\/pricing/,                 // Thin guarantee page
    /^\/privacy$/,
    /^\/terms$/,
    /^\/404$/
  ];

  // Combine provided routes and static routes
  const combined = Array.from(new Set([...sourceRoutes, ...(options.extraRoutes || [])]));

  const explicitlyIncluded = new Set([
    '/birthday-wishes',
    '/good-luck-wishes',
    '/wedding-invitations',
    '/anniversary-wishes',
    '/holiday-cards',
  ]);

  for (const route of combined) {
    if (!explicitlyIncluded.has(route) && excludedPatterns.some((pattern) => pattern.test(route))) {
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

    // Exclude any route that still has unexpanded parameter colons like :wishId, :id, etc.
    if (route.includes(':')) {
      continue;
    }

    // Static route
    if (!expandedRoutes.includes(route)) {
      expandedRoutes.push(route);
    }
  }

  // Always ensure all known template categories exist
  for (const cat of EXPANDABLE_TEMPLATE_CATEGORIES) {
    const tplRoute = `/templates/${cat}`;
    if (!expandedRoutes.includes(tplRoute)) {
      expandedRoutes.push(tplRoute);
    }
  }

  // Always ensure all current non-retired blog posts exist
  if (Array.isArray(BLOG_POSTS)) {
    for (const post of BLOG_POSTS) {
      if (post.slug) {
        const blogRoute = `/blog/${post.slug}`;
        if (!expandedRoutes.includes(blogRoute)) {
          expandedRoutes.push(blogRoute);
        }
      }
    }
  }

  // Ensure root '/' is always present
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
      lastmod: blogDateMap[cleanPath] || defaultLastmod,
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
 * Main isomorphic sitemap generation function (safe in Node.js and browser environments).
 */
export function generateSitemapData(options: SitemapOptions = {}, sourceRoutes?: string[]): SitemapResult {
  const routes = buildIndexableRoutes(options, sourceRoutes);
  const xml = buildSitemapXml(routes);

  return {
    xml,
    urlCount: routes.length,
    routes,
    timestamp: options.today || new Date().toISOString()
  };
}
