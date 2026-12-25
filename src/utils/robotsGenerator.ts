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
  '/christmas',
  '/christmas/handwritten',
  '/wedding-invitations',
  '/anniversary-wishes',
  '/holiday-cards',
  '/birthday-wishes',
  '/wish-friends',
  '/cheer-people',
  '/good-luck-wishes',
  '/greeting-card-generator',
  '/birthday-card-generator',
  '/congratulations-card-generator',
  '/wish-generator',
  '/templates/holidays-christmas',
  '/templates/birthday',
  '/templates/thank-you',
  '/templates/congratulations',
  '/templates/wedding',
  '/templates/anniversary',
  '/templates/graduation',
  '/templates/get-well',
  '/templates/sympathy',
  '/templates/good-luck',
  '/templates/family-days',
  '/templates',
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
  '/weddings/login',
  '/weddings/login/*',
  '/c/',
  '/c/*',
  '/v/',
  '/v/*',
  '/w/',
  '/w/*',
  '/card',
  '/card/*',
  '/view',
  '/view/*',
  '/open',
  '/open/*',
  '/christmas/*',
  '/christmas/handwritten?*',
  '/create?*',
  '/*?template=*',
  '/*?from=*',
  '/*.map$',
  '/*.json$'
];

/**
 * Generates automated, SEO-optimized robots.txt crawler directives.
 * Explicitly allows all crawlers (User-agent: *, Allow: /), blocks private/admin/API routes,
 * ensures Googlebot and Mediapartners-Google can crawl all public assets,
 * and explicitly points to Sitemap: https://preciouswishes.com/sitemap.xml.
 */
export function generateRobotsTxt(options: RobotsOptions = {}): string {
  const baseUrl = (options.baseUrl || 'https://preciouswishes.com').replace(/\/+$/, '');
  const privateDisallowBlock = DISALLOWED_ROUTES.map((r) => `Disallow: ${r}`).join('\n');
  const socialPrivateDisallows = [
    '/api/',
    '/admin',
    '/admin/*',
    '/weddings/login',
    '/weddings/login/*'
  ]
    .map((r) => `Disallow: ${r}`)
    .join('\n');
  const socialPreviewAllows = [
    '/c/',
    '/v/',
    '/w/',
    '/christmas/handwritten?*'
  ]
    .map((r) => `Allow: ${r}`)
    .join('\n');
  const aiSearchBots = [
    'OAI-SearchBot',
    'ChatGPT-User',
    'GPTBot',
    'PerplexityBot',
    'ClaudeBot',
    'Anthropic-ai',
    'Google-Extended',
    'Applebot-Extended',
    'Bingbot',
  ]
    .map(
      (bot) => `User-agent: ${bot}
Allow: /
Allow: /api/og
Allow: /quick
Allow: /weddings
Allow: /christmas/handwritten$
Allow: /llms.txt
Allow: /llms-full.txt
${privateDisallowBlock}`
    )
    .join('\n\n');

  return `# ==============================================================================
# PreciousWishes robots.txt Directives
# Dynamic Search Engine & AI Search Crawling Configuration
# ==============================================================================

# Googlebot Directives: Full access to public pages, CSS, JS, and assets
User-agent: Googlebot
Allow: /
Allow: /api/og
Allow: /quick
Allow: /weddings
Allow: /christmas/handwritten$
Allow: /llms.txt
Allow: /llms-full.txt
Allow: /*.js
Allow: /*.css
Allow: /assets/
${privateDisallowBlock}

# Universal Crawler Directives: Allow all crawlers
User-agent: *
Allow: /
Allow: /api/og
Allow: /christmas/handwritten$
Allow: /llms.txt
Allow: /llms-full.txt
${privateDisallowBlock}

# AI Search & Answer-Engine Crawlers (ChatGPT Search, Perplexity, Claude, Gemini, Bing)
${aiSearchBots}

# Social Link Preview Crawlers (WhatsApp, iMessage, Facebook, X, Slack, Discord)
User-agent: WhatsApp
Allow: /
Allow: /api/og
${socialPreviewAllows}
${socialPrivateDisallows}

User-agent: facebookexternalhit
Allow: /
Allow: /api/og
${socialPreviewAllows}
${socialPrivateDisallows}

User-agent: Twitterbot
Allow: /
Allow: /api/og
${socialPreviewAllows}
${socialPrivateDisallows}

User-agent: Slackbot
Allow: /
Allow: /api/og
${socialPreviewAllows}
${socialPrivateDisallows}

User-agent: LinkedInBot
Allow: /
Allow: /api/og
${socialPreviewAllows}
${socialPrivateDisallows}

User-agent: Discordbot
Allow: /
Allow: /api/og
${socialPreviewAllows}
${socialPrivateDisallows}

User-agent: Applebot
Allow: /
Allow: /api/og
${socialPreviewAllows}
${socialPrivateDisallows}

# Google AdSense Crawler Directives
User-agent: Mediapartners-Google
Allow: /

# Google Display Ads Crawler
User-agent: Google-Display-Ads-Bot
Allow: /

# Host, AI Guides & Sitemap Definitions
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
