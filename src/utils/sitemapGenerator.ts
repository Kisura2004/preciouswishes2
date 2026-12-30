import fs from 'fs';
import path from 'path';
import {
  SitemapRouteEntry,
  SitemapOptions as CoreSitemapOptions,
  SitemapResult,
  EXPANDABLE_TEMPLATE_CATEGORIES,
  STATIC_SITE_ROUTES,
  getRouteMetadata,
  buildIndexableRoutes as coreBuildIndexableRoutes,
  buildSitemapXml,
  generateSitemapData
} from './sitemapCore';

export type { SitemapRouteEntry, SitemapResult };
export { EXPANDABLE_TEMPLATE_CATEGORIES, STATIC_SITE_ROUTES, getRouteMetadata, buildSitemapXml };

export interface SitemapOptions extends CoreSitemapOptions {
  appPath?: string;
}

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
    if (
      route &&
      !route.includes('bellevuechalets') &&
      !rawRoutes.includes(route)
    ) {
      rawRoutes.push(route);
    }
  }

  return rawRoutes;
}

/**
 * Scans App.tsx or uses default routes, then builds all indexable routes.
 */
export function buildIndexableRoutes(options: SitemapOptions = {}): SitemapRouteEntry[] {
  const scannedRoutes = extractRoutesFromAppTsx(options.appPath);
  return coreBuildIndexableRoutes(options, scannedRoutes.length > 0 ? scannedRoutes : STATIC_SITE_ROUTES);
}

/**
 * Main sitemap generation function.
 */
export function generateSitemap(options: SitemapOptions = {}): SitemapResult {
  const scannedRoutes = extractRoutesFromAppTsx(options.appPath);
  return generateSitemapData(options, scannedRoutes.length > 0 ? scannedRoutes : STATIC_SITE_ROUTES);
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
