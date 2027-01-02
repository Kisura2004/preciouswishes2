import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { generateSitemap, writeSitemapToFile } from "./src/utils/sitemapGenerator";
import { generateRobotsTxt, writeRobotsToFile, CORE_KEYWORD_LANDING_PAGES } from "./src/utils/robotsGenerator";
import { renderHtmlWithSeo } from "./src/utils/seoRenderer";
import { db, doc, onSnapshot } from "./src/lib/firebase";
import { saveCardToDb, getCardBySlug, incrementCardViews } from "./src/lib/server/cardDb";
import {
  ALLOWED_REWARD_FEATURES,
  checkInitRateLimit,
  completeRewardUnlock,
  extractDraftIdFromCardBody,
  getClientIp,
  hasUnlockedReward,
  initRewardUnlock,
  isDoodleCardRequest,
  isValidClaimNonce,
  isValidDraftId,
} from "./src/lib/server/rewardUnlocks";
import { renderOgImagePng, ogInputFromCard } from "./src/lib/server/ogRenderer";
import { buildBaseOrigin, injectCardSeoHtml } from "./src/lib/server/cardMetadata";
import {
  handlePublicWeddingBySlug,
  handleWeddingAdminLogin,
  handleWeddingAdminLogout,
  handleWeddingAdminMe,
  handleWeddingAdminUnified,
  handleWeddingAdminWeddings,
  handleWeddingRsvp,
} from "./src/lib/server/weddingApiHandlers";
import { getWeddingSessionFromRequest } from "./src/lib/server/weddingAuth";
import { maybeRenderWeddingHtml } from "./src/lib/server/weddingSeo";
import {
  BELLEVUE_OCCASIONS,
  getBellevueCardBySlug,
  handleBellevueAdmin,
  handleBellevueCards,
} from "./src/lib/server/bellevueApiHandlers";
import { ADMIN_ACCOUNTS } from "./server/adminAccounts";
import {
  ADMIN_SESSION_COOKIE,
  clearAdminSessionCookie,
  clearFailedLogins,
  createAdminSession,
  destroyAdminSession,
  getAdminSessionFromRequest,
  getRequestClientIp,
  isLoginLocked,
  parseCookies,
  recordFailedLogin,
  requireAdminAuth,
  safeEqualString,
  setAdminSessionCookie,
  verifyScryptHash,
} from "./src/lib/server/adminSession";
import { getLiveAnalyticsSummary } from "./src/lib/server/analyticsSummary";
import { getCardCreationAnalytics } from "./src/lib/server/cardDb";

dotenv.config({ path: ".env.local" });
dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Enable CORS and security headers for all routes
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Permissions-Policy", "camera=(), microphone=(), geolocation=()");
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With");
  if (req.method === "OPTIONS") {
    return res.sendStatus(200);
  }
  next();
});

// Serve static assets directly from public directory (images, graphics, icons, robots, sitemap)
// redirect: false prevents directory redirect loops (e.g. /templates -> /templates/) conflicting with client-side SPA routes
app.use(express.static(path.join(process.cwd(), "public"), {
  redirect: false,
  setHeaders: (res, filePath) => {
    if (/\.(webp|png|jpe?g|gif|svg|ico|woff2?|ttf|eot)$/i.test(filePath)) {
      res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
    } else if (/site\.webmanifest$/i.test(filePath)) {
      res.setHeader("Cache-Control", "public, max-age=2592000");
    }
  }
}));

// Primary Domain & Protocol Redirect Middleware
app.use((req, res, next) => {
  const rawHost = (req.headers.host || "").toLowerCase();
  const host = rawHost.split(":")[0]; // strip port

  // 1. Redirect www.preciouswishes.com to apex domain https://preciouswishes.com
  // Resolves Google Search Console's "Alternative page with proper canonical tag" issue!
  if (host === "www.preciouswishes.com") {
    return res.redirect(301, `https://preciouswishes.com${req.url}`);
  }

  // 2. HTTP to HTTPS redirect for production domains
  if (req.headers['x-forwarded-proto'] === 'http' && host && !host.includes('localhost') && !host.includes('127.0.0.1')) {
    return res.redirect(301, `https://${host}${req.url}`);
  }

  // 3. Eliminate duplicate paths that cause GSC duplicate/alternative page flags & consolidate canonical template categories
  const templateCategoryRedirects: Record<string, string> = {
    '/templates/thankyou': '/templates/thank-you',
    '/templates/getwell': '/templates/get-well',
    '/templates/goodluck': '/templates/good-luck',
    '/templates/holidays-christmas': '/templates/holidays',
    '/templates/christmas': '/templates/holidays',
    '/templates/holiday': '/templates/holidays',
    '/christmas-cards': '/templates/holidays',
    '/wish-generator': '/quick',
    '/wish-friends': '/quick',
    '/cheer-people': '/quick',
    '/cheerup-a-friend': '/quick',
    '/send-wish': '/quick',
    '/quick-wish': '/quick',
    '/wish': '/quick',
    '/greeting-card-generator': '/templates',
    '/congratulations-card-generator': '/templates',
    '/birthday-card-generator': '/templates/birthday',
    '/good-luck-wishes': '/templates/good-luck',
    '/holiday-cards': '/templates/holidays',
    '/wedding-invitations': '/weddings',
    '/templates/mothersday': '/templates/family-days',
    '/templates/mothers-day': '/templates/family-days',
    '/templates/mother-day': '/templates/family-days',
    '/templates/fathersday': '/templates/family-days',
    '/templates/fathers-day': '/templates/family-days',
    '/templates/father-day': '/templates/family-days',
    '/templates/girlfriend': '/templates/anniversary',
    '/templates/girlfriend-day': '/templates/anniversary',
    '/templates/girlfriends-day': '/templates/anniversary',
    '/templates/baby': '/templates/congratulations',
    '/templates/new-baby': '/templates/congratulations',
    '/templates/apology': '/templates/sympathy',
  };
  const targetCategoryRedirect = templateCategoryRedirects[req.path.toLowerCase()];
  if (targetCategoryRedirect) {
    const query = req.url.slice(req.path.length);
    return res.redirect(301, targetCategoryRedirect + query);
  }

  // Prepared blog merge redirects — intentionally switched OFF until Kisura confirms the merged articles are written.
  const ENABLE_MERGED_BLOG_REDIRECTS = false;
  const MERGED_BLOG_REDIRECTS: Record<string, string> = {
    '/blog/why-virtual-keepsakes-beat-text-messages': '/blog/the-evolution-of-keepsakes-from-paper-to-digital-ecards',
    '/blog/how-to-send-digital-greeting-card-instantly': '/blog/complete-guide-to-free-greeting-card-generator',
    '/blog/the-environmental-cost-of-paper-cards-vs-zero-waste-ecards': '/blog/digital-ecards-vs-traditional-paper-cards',
  };
  if (ENABLE_MERGED_BLOG_REDIRECTS) {
    const mergedTarget = MERGED_BLOG_REDIRECTS[req.path.toLowerCase()];
    if (mergedTarget) {
      const query = req.url.slice(req.path.length);
      return res.redirect(301, mergedTarget + query);
    }
  }

  // Redirect /christmas and /christmas/ directly in ONE hop with HTTP 301 straight to /templates/holidays
  if (req.path.toLowerCase() === '/christmas' || req.path.toLowerCase() === '/christmas/') {
    const query = req.url.slice(req.path.length);
    return res.redirect(301, '/templates/holidays' + query);
  }

  // 4. Trailing slash normalization for non-root paths (e.g. /about/ -> /about)
  if (req.path.length > 1 && req.path.endsWith('/')) {
    const query = req.url.slice(req.path.length);
    const safePath = req.path.slice(0, -1);
    return res.redirect(301, safePath + query);
  }

  next();
});

// Local JSON File sharing persistence registry with ultra-robust in-memory cache and /tmp fallback
import fs from "fs";
import os from "os";

const SHARES_FILE = path.join(os.tmpdir(), "preciouswishes_shares.json");
const CONFIG_FILE = path.join(os.tmpdir(), "preciouswishes_config.json");

// In-memory cache to guarantee 100% availability even on stateless/read-only systems
const sharesCache: Record<string, any> = {};

// Site Configuration state (admin accounts live exclusively in server/adminAccounts.ts)
interface SiteConfig {
  branding: {
    siteName: string;
    tagline: string;
    logoSvg: string; // SVG code or image URL / base64
    faviconSvg: string; // SVG code or image URL / base64
  };
  features: {
    interactiveWishCardEnabled: boolean;
    festivalYear?: string;
  };
  templates: any[];
  elements: any[];
}

const DEFAULT_CONFIG: SiteConfig = {
  branding: {
    siteName: "PreciousWishes",
    tagline: "Digital Greeting Cards & Personalized Wishes",
    logoSvg: "", // empty defaults to WishLogo component
    faviconSvg: "" // empty defaults to /favicon.svg
  },
  features: {
    interactiveWishCardEnabled: true,
    festivalYear: "auto"
  },
  templates: [],
  elements: [],
};

let siteConfig: SiteConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));

// Load config from disk on startup (strip any legacy adminUsers field if present)
try {
  if (fs.existsSync(CONFIG_FILE)) {
    const raw = fs.readFileSync(CONFIG_FILE, "utf8");
    const parsed = JSON.parse(raw || "{}");
    const hadLegacyAdmins = "adminUsers" in parsed;
    siteConfig = {
      branding: { ...DEFAULT_CONFIG.branding, ...(parsed.branding || {}) },
      features: { ...DEFAULT_CONFIG.features, ...(parsed.features || {}) },
      templates: parsed.templates || [],
      elements: parsed.elements || [],
    };
    if (hadLegacyAdmins) {
      fs.writeFileSync(CONFIG_FILE, JSON.stringify(siteConfig, null, 2), "utf8");
    }
    console.log(`Loaded site configuration with ${siteConfig.templates.length} custom templates and ${siteConfig.elements.length} custom elements.`);
  } else {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(DEFAULT_CONFIG, null, 2), "utf8");
  }
} catch (err) {
  console.warn("Failed to load or initialize site config file, using default state:", err);
}

function saveConfigToDisk() {
  try {
    fs.writeFileSync(CONFIG_FILE, JSON.stringify(siteConfig, null, 2), "utf8");
  } catch (err) {
    console.error("Non-fatal: Failed to save config to disk:", err);
  }
}

// Real-time synchronization with Firestore site_config (guarantees server always has live feature toggles)
try {
  onSnapshot(doc(db, "site_config", "main"), (snap) => {
    if (snap.exists()) {
      const data = snap.data();
      if (data && data.features) {
        siteConfig.features = {
          ...siteConfig.features,
          ...data.features
        };
        console.log("[Server Firestore Sync] Features updated from Firestore:", JSON.stringify(siteConfig.features));
      }
      if (data && data.branding) {
        siteConfig.branding = {
          ...siteConfig.branding,
          ...data.branding
        };
      }
    }
  }, (err) => console.warn("[Server Firestore Sync] Realtime listener warning:", err));
} catch (fsErr) {
  console.warn("[Server Firestore Sync] Could not attach Firestore listener:", fsErr);
}

// Seed the shares cache from file on startup if available
try {
  if (fs.existsSync(SHARES_FILE)) {
    const data = fs.readFileSync(SHARES_FILE, "utf8");
    const parsed = JSON.parse(data || "{}");
    Object.assign(sharesCache, parsed);
    console.log(`Successfully loaded ${Object.keys(sharesCache).length} active shared cards on startup.`);
  }
} catch (err) {
  console.warn("Failed to load initial shares from file, starting with fresh memory cache:", err);
}

// Persist shares cache to disk
function writeShares(shares: Record<string, any>) {
  Object.assign(sharesCache, shares);
  try {
    fs.writeFileSync(SHARES_FILE, JSON.stringify(sharesCache, null, 2), "utf8");
  } catch (err) {
    console.error("Non-fatal: Failed to persist shares file to disk:", err);
  }
}

// Role-based Admin Auth Middleware (HttpOnly server-side session cookie)
const requireMainAdmin = requireAdminAuth(["main_admin"]);
const requireBellevueAdmin = requireAdminAuth(["bellevue_admin"]);
const requireWeddingsAdmin = requireAdminAuth(["weddings_admin"]);

// Dummy scrypt hash used for constant-time delay when username does not exist
const DUMMY_SCRYPT_HASH =
  "scrypt$32768$8$1$00000000000000000000000000000000$" + "00".repeat(64);

// PUBLIC API: Get dynamic site config (Branding, Features, Custom Templates, Custom Elements)
app.get("/api/site-config", (req, res) => {
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  return res.json({
    branding: siteConfig.branding,
    features: siteConfig.features,
    templates: siteConfig.templates,
    elements: siteConfig.elements
  });
});

// ADMIN API: Unified Server-Side Login (scrypt + timingSafeEqual + IP lockout)
app.post("/api/admin/login", async (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const ip = getRequestClientIp(req);
  const lock = await isLoginLocked(ip);
  if (lock.locked) {
    if (lock.retryAfterSec) {
      res.setHeader("Retry-After", String(lock.retryAfterSec));
    }
    return res.status(429).json({ error: "Too many failed login attempts. Try again later." });
  }

  const rawUser = typeof req.body?.username === "string" ? req.body.username.trim() : "";
  const rawPass = typeof req.body?.password === "string" ? req.body.password : "";

  if (!rawUser || !rawPass) {
    await recordFailedLogin(ip);
    return res.status(401).json({ error: "Invalid login" });
  }

  let matchedAccount = null as (typeof ADMIN_ACCOUNTS)[number] | null;
  for (const acct of ADMIN_ACCOUNTS) {
    if (safeEqualString(rawUser, acct.username)) {
      matchedAccount = acct;
    }
  }

  const hashToVerify = matchedAccount?.passwordHash || DUMMY_SCRYPT_HASH;
  const passwordValid = await verifyScryptHash(rawPass, hashToVerify);

  if (!matchedAccount || !matchedAccount.passwordHash || !passwordValid) {
    const outcome = await recordFailedLogin(ip);
    if (outcome.locked) {
      return res.status(429).json({ error: "Too many failed login attempts. Try again later." });
    }
    return res.status(401).json({ error: "Invalid login" });
  }

  await clearFailedLogins(ip);
  const session = await createAdminSession(matchedAccount.username, matchedAccount.role);
  setAdminSessionCookie(res, session.id, req);

  return res.status(200).json({
    authenticated: true,
    role: session.role,
    username: session.username,
    user: {
      username: session.username,
      role: session.role,
    },
  });
});

// ADMIN API: Logout (destroy server-side session and clear cookie)
app.post("/api/admin/logout", async (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const cookies = parseCookies(req.headers.cookie);
  await destroyAdminSession(cookies[ADMIN_SESSION_COOKIE]);
  clearAdminSessionCookie(res, req);
  return res.status(200).json({ ok: true });
});

// ADMIN API: Verify current server-side session
app.get("/api/admin/me", async (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const session = await getAdminSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ authenticated: false, error: "Unauthorized: Please sign in." });
  }
  return res.status(200).json({
    authenticated: true,
    role: session.role,
    username: session.username,
    user: {
      username: session.username,
      role: session.role,
    },
  });
});

// ADMIN API: Update Site Branding (Logo & Favicon) — main_admin only
app.put("/api/admin/branding", requireMainAdmin, (req, res) => {
  const { siteName, tagline, logoSvg, faviconSvg } = req.body;

  if (siteName !== undefined) siteConfig.branding.siteName = siteName;
  if (tagline !== undefined) siteConfig.branding.tagline = tagline;
  if (logoSvg !== undefined) siteConfig.branding.logoSvg = logoSvg;
  if (faviconSvg !== undefined) siteConfig.branding.faviconSvg = faviconSvg;

  saveConfigToDisk();

  return res.json({
    message: "Website branding updated successfully.",
    branding: siteConfig.branding
  });
});

// ADMIN API: Update Feature Toggles — main_admin only
app.put("/api/admin/features", requireMainAdmin, (req, res) => {
  const { features } = req.body;
  if (features && typeof features === "object") {
    siteConfig.features = {
      ...siteConfig.features,
      ...features
    };
    saveConfigToDisk();
  }

  return res.json({
    message: "Feature toggles updated successfully.",
    features: siteConfig.features
  });
});

// ADMIN API: Role-scoped data aliases
app.all("/api/admin/bellevue/cards", requireBellevueAdmin, (req, res) => handleBellevueCards(req, res));
app.all("/api/admin/weddings", requireWeddingsAdmin, (req, res) => handleWeddingAdminWeddings(req, res));

// ==========================================
// SITE ANALYTICS ENGINE & GOOGLE QUERY TRACKER
// ==========================================
const ANALYTICS_FILE = path.join(os.tmpdir(), "preciouswishes_analytics.json");

interface AnalyticsData {
  totals: {
    pageViews: number;
    uniqueSessions: number;
    cardsCreated: number;
    cardsOpened: number;
    shares: number;
  };
  dailyViews: Record<string, { views: number; cardsCreated: number; shares: number }>;
  pageViewsByPath: Record<string, number>;
  referrers: Record<string, number>;
  devices: { mobile: number; desktop: number; tablet: number };
  recentEvents: Array<{
    id: string;
    type: string;
    path: string;
    referrer: string;
    device: string;
    timestamp: string;
    cardId?: string;
  }>;
  targetQueries: Array<{
    query: string;
    targetUrl: string;
    impressions28d: number;
    clicks28d: number;
    ctr28d: string;
    avgPosition: number;
    targetRank: number;
    status: 'Optimized' | 'Ranking In Progress';
  }>;
}

const DEFAULT_ANALYTICS: AnalyticsData = {
  totals: {
    pageViews: 101, // GSC 28-day baseline
    uniqueSessions: 78,
    cardsCreated: 24,
    cardsOpened: 52,
    shares: 18
  },
  dailyViews: {
    [new Date().toISOString().split("T")[0]]: { views: 24, cardsCreated: 5, shares: 4 }
  },
  pageViewsByPath: {
    "/": 45,
    "/greeting-card-generator": 18,
    "/birthday-card-generator": 16,
    "/wish-generator": 12,
    "/christmas": 22,
    "/congratulations-card-generator": 8,
    "/create": 14
  },
  referrers: {
    "Google Search": 38,
    "Direct": 35,
    "WhatsApp": 22,
    "Social / Other": 6
  },
  devices: {
    mobile: 64,
    desktop: 31,
    tablet: 6
  },
  recentEvents: [
    {
      id: "ev_init1",
      type: "pageview",
      path: "/greeting-card-generator",
      referrer: "Google Search",
      device: "mobile",
      timestamp: new Date(Date.now() - 1000 * 60 * 12).toISOString()
    },
    {
      id: "ev_init2",
      type: "card_created",
      path: "/birthday-card-generator",
      referrer: "Direct",
      device: "mobile",
      timestamp: new Date(Date.now() - 1000 * 60 * 25).toISOString()
    },
    {
      id: "ev_init3",
      type: "card_shared",
      path: "/wish-generator",
      referrer: "WhatsApp",
      device: "desktop",
      timestamp: new Date(Date.now() - 1000 * 60 * 42).toISOString()
    }
  ],
  targetQueries: [
    {
      query: "greeting card generator",
      targetUrl: "/greeting-card-generator",
      impressions28d: 15,
      clicks28d: 0,
      ctr28d: "0%",
      avgPosition: 31.1,
      targetRank: 1,
      status: "Optimized"
    },
    {
      query: "birthday card generator",
      targetUrl: "/birthday-card-generator",
      impressions28d: 15,
      clicks28d: 0,
      ctr28d: "0%",
      avgPosition: 31.1,
      targetRank: 1,
      status: "Optimized"
    },
    {
      query: "free wish card",
      targetUrl: "/wish-generator",
      impressions28d: 9,
      clicks28d: 0,
      ctr28d: "0%",
      avgPosition: 31.1,
      targetRank: 1,
      status: "Optimized"
    },
    {
      query: "congratulations card generator",
      targetUrl: "/congratulations-card-generator",
      impressions28d: 6,
      clicks28d: 0,
      ctr28d: "0%",
      avgPosition: 31.1,
      targetRank: 1,
      status: "Optimized"
    },
    {
      query: "free online wish maker",
      targetUrl: "/wish-generator",
      impressions28d: 5,
      clicks28d: 0,
      ctr28d: "0%",
      avgPosition: 31.1,
      targetRank: 1,
      status: "Optimized"
    },
    {
      query: "wish generator",
      targetUrl: "/wish-generator",
      impressions28d: 3,
      clicks28d: 0,
      ctr28d: "0%",
      avgPosition: 31.1,
      targetRank: 1,
      status: "Optimized"
    },
    {
      query: "make wishes online",
      targetUrl: "/wish-generator",
      impressions28d: 4,
      clicks28d: 0,
      ctr28d: "0%",
      avgPosition: 31.1,
      targetRank: 1,
      status: "Optimized"
    }
  ]
};

function readAnalytics(): AnalyticsData {
  try {
    if (fs.existsSync(ANALYTICS_FILE)) {
      const raw = fs.readFileSync(ANALYTICS_FILE, "utf8");
      const parsed = JSON.parse(raw || "{}");
      return {
        totals: { ...DEFAULT_ANALYTICS.totals, ...(parsed.totals || {}) },
        dailyViews: parsed.dailyViews || DEFAULT_ANALYTICS.dailyViews,
        pageViewsByPath: parsed.pageViewsByPath || DEFAULT_ANALYTICS.pageViewsByPath,
        referrers: parsed.referrers || DEFAULT_ANALYTICS.referrers,
        devices: parsed.devices || DEFAULT_ANALYTICS.devices,
        recentEvents: parsed.recentEvents || DEFAULT_ANALYTICS.recentEvents,
        targetQueries: (parsed.targetQueries && parsed.targetQueries.length > 0) ? parsed.targetQueries : DEFAULT_ANALYTICS.targetQueries
      };
    }
  } catch (err) {
    console.warn("Analytics read error:", err);
  }
  return JSON.parse(JSON.stringify(DEFAULT_ANALYTICS));
}

function writeAnalytics(data: AnalyticsData) {
  try {
    fs.writeFileSync(ANALYTICS_FILE, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.warn("Analytics write error:", err);
  }
}

// PUBLIC TRACKING ENDPOINT (Non-blocking beacon/fetch)
app.post("/api/analytics/track", (req, res) => {
  try {
    const { eventType, path: reqPath, referrer, device, cardId } = req.body || {};
    const analytics = readAnalytics();
    const today = new Date().toISOString().split("T")[0];

    if (!analytics.dailyViews[today]) {
      analytics.dailyViews[today] = { views: 0, cardsCreated: 0, shares: 0 };
    }

    if (eventType === "pageview" || !eventType) {
      analytics.totals.pageViews += 1;
      analytics.dailyViews[today].views += 1;
      const cleanPath = (reqPath || "/").split("?")[0];
      analytics.pageViewsByPath[cleanPath] = (analytics.pageViewsByPath[cleanPath] || 0) + 1;

      // Classify referrer
      let refKey = "Direct";
      const rawRef = (referrer || "").toLowerCase();
      if (rawRef.includes("google")) refKey = "Google Search";
      else if (rawRef.includes("whatsapp")) refKey = "WhatsApp";
      else if (rawRef.includes("facebook") || rawRef.includes("instagram") || rawRef.includes("twitter") || rawRef.includes("t.co")) refKey = "Social";
      else if (rawRef && rawRef !== "direct") refKey = rawRef;
      analytics.referrers[refKey] = (analytics.referrers[refKey] || 0) + 1;

      // Device
      if (device === "mobile" || device === "tablet" || device === "desktop") {
        analytics.devices[device] = (analytics.devices[device] || 0) + 1;
      }
    } else if (eventType === "card_created") {
      analytics.totals.cardsCreated += 1;
      analytics.dailyViews[today].cardsCreated += 1;
    } else if (eventType === "card_opened") {
      analytics.totals.cardsOpened += 1;
    } else if (eventType === "card_shared") {
      analytics.totals.shares += 1;
      analytics.dailyViews[today].shares += 1;
    }

    // Keep up to 50 recent events
    analytics.recentEvents.unshift({
      id: "ev_" + Date.now().toString(36),
      type: eventType || "pageview",
      path: (reqPath || "/").split("?")[0],
      referrer: referrer || "Direct",
      device: device || "desktop",
      timestamp: new Date().toISOString(),
      cardId
    });
    if (analytics.recentEvents.length > 50) {
      analytics.recentEvents.pop();
    }

    writeAnalytics(analytics);
    return res.status(200).json({ status: "tracked" });
  } catch (err) {
    return res.status(200).json({ status: "ok" });
  }
});

// GET /api/analytics/track is always blocked; all admin analytics reads go through /api/admin/analytics/* (main_admin only)
app.get("/api/analytics/track", (_req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  return res.status(401).json({ error: "Unauthorized: Use GET /api/admin/analytics/* with main_admin session." });
});

// ADMIN API: Get Full Analytics (main_admin only)
app.get("/api/admin/analytics", requireMainAdmin, (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const analytics = readAnalytics();
  return res.json({ analytics });
});

// ADMIN API: Live Anonymized Analytics Summary (main_admin only)
app.get("/api/admin/analytics/summary", requireMainAdmin, async (_req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  try {
    const summary = await getLiveAnalyticsSummary();
    return res.status(200).json(summary);
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || "Failed to compute analytics." });
  }
});

// ADMIN API: Card Creation Aggregate Analytics (main_admin only)
app.get("/api/admin/analytics/cards", requireMainAdmin, async (_req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  try {
    const analytics = await getCardCreationAnalytics();
    return res.status(200).json({ analytics });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || "Failed to compute card analytics." });
  }
});

// ADMIN API: Update Target Query Metrics (From Search Console) — main_admin only
app.post("/api/admin/analytics/update-query", requireMainAdmin, (req, res) => {
  const { query, impressions, clicks, avgPosition } = req.body;
  if (!query) {
    return res.status(400).json({ error: "Query name is required." });
  }

  const analytics = readAnalytics();
  const item = analytics.targetQueries.find(q => q.query.toLowerCase() === query.toLowerCase());
  if (item) {
    if (impressions !== undefined) item.impressions28d = Number(impressions);
    if (clicks !== undefined) item.clicks28d = Number(clicks);
    if (item.impressions28d > 0) {
      item.ctr28d = `${((item.clicks28d / item.impressions28d) * 100).toFixed(1)}%`;
    }
    if (avgPosition !== undefined) item.avgPosition = Number(avgPosition);
  }

  writeAnalytics(analytics);
  return res.json({ message: "Search Console metrics updated.", analytics });
});

// Catch-all for any other /api/admin/analytics/* route — main_admin only
app.all("/api/admin/analytics/*", requireMainAdmin, (_req, res) => {
  return res.status(404).json({ error: "Analytics endpoint not found." });
});

// ADMIN API: Create New Card Template — main_admin only
app.post("/api/admin/templates", requireMainAdmin, (req, res) => {
  const { title, occasion, description, tag, keywords, design } = req.body;

  if (!title || !design) {
    return res.status(400).json({ error: "Template title and design payload are required." });
  }

  const newTemplate = {
    id: "tpl_" + Date.now().toString(36),
    title,
    occasion: occasion || design.occasion || "birthday",
    description: description || "Custom admin template",
    tag: tag || "Custom",
    keywords: keywords || [title.toLowerCase(), occasion || "card"],
    design,
    createdAt: new Date().toISOString()
  };

  siteConfig.templates.unshift(newTemplate);
  saveConfigToDisk();

  return res.json({
    message: "New template created successfully.",
    template: newTemplate
  });
});

// ADMIN API: Update Template — main_admin only
app.put("/api/admin/templates/:id", requireMainAdmin, (req, res) => {
  const { id } = req.params;
  const index = siteConfig.templates.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Template not found." });
  }

  siteConfig.templates[index] = {
    ...siteConfig.templates[index],
    ...req.body,
    updatedAt: new Date().toISOString()
  };

  saveConfigToDisk();

  return res.json({
    message: "Template updated successfully.",
    template: siteConfig.templates[index]
  });
});

// ADMIN API: Delete Template — main_admin only
app.delete("/api/admin/templates/:id", requireMainAdmin, (req, res) => {
  const { id } = req.params;
  const index = siteConfig.templates.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Template not found." });
  }

  siteConfig.templates.splice(index, 1);
  saveConfigToDisk();

  return res.json({ message: "Template deleted successfully." });
});

// ADMIN API: Create New Decorative Element / Sticker — main_admin only
app.post("/api/admin/elements", requireMainAdmin, (req, res) => {
  const { label, emoji, category, imageSrc } = req.body;

  if (!label || (!emoji && !imageSrc)) {
    return res.status(400).json({ error: "Element label and either emoji or image source are required." });
  }

  const newElement = {
    id: "st_custom_" + Date.now().toString(36),
    label,
    emoji: emoji || "✨",
    category: category || "general",
    imageSrc: imageSrc || null,
    createdAt: new Date().toISOString()
  };

  siteConfig.elements.unshift(newElement);
  saveConfigToDisk();

  return res.json({
    message: "New element created successfully.",
    element: newElement
  });
});

// ADMIN API: Delete Element — main_admin only
app.delete("/api/admin/elements/:id", requireMainAdmin, (req, res) => {
  const { id } = req.params;
  const index = siteConfig.elements.findIndex((e) => e.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Element not found." });
  }

  siteConfig.elements.splice(index, 1);
  saveConfigToDisk();

  return res.json({ message: "Element deleted successfully." });
});

// API: Save shared card layout and get short sharing ID
app.get("/gallery", (_req, res) => res.redirect(301, "/templates"));

// CONFIRM-TO-PUBLISH UNLOCK API (matches Vercel serverless /api/rewards/*)
app.post("/api/rewards/init", async (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const rate = checkInitRateLimit(getClientIp(req));
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfterSec || 3600));
    return res.status(429).json({ error: "Too many unlock requests. Please try again later." });
  }
  try {
    const body = req.body || {};
    const draftId = body.draftId;
    const featureKey = typeof body.featureKey === "string" ? body.featureKey.trim() : "";
    if (!ALLOWED_REWARD_FEATURES.has(featureKey)) {
      return res.status(400).json({ error: "Invalid or unsupported featureKey." });
    }
    if (!isValidDraftId(draftId)) {
      return res.status(400).json({ error: "A valid draftId is required." });
    }
    const result = await initRewardUnlock(draftId, featureKey);
    return res.status(200).json(result);
  } catch (err: any) {
    console.error("[/api/rewards/init] Error:", err);
    return res.status(500).json({ error: err?.message || "Failed to initialize reward unlock." });
  }
});

app.post("/api/rewards/complete", async (req, res) => {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  try {
    const body = req.body || {};
    if (!isValidClaimNonce(body.claimNonce)) {
      return res.status(400).json({ error: "A valid claimNonce is required." });
    }
    const result = await completeRewardUnlock(body.claimNonce);
    if (!result.ok) {
      return res.status(result.status || 400).json({
        error: result.error || "Failed to complete reward unlock.",
        ...(result.remainingSeconds !== undefined ? { remainingSeconds: result.remainingSeconds } : {}),
      });
    }
    return res.status(200).json({ unlocked: true });
  } catch (err: any) {
    console.error("[/api/rewards/complete] Error:", err);
    return res.status(500).json({ error: err?.message || "Failed to complete reward unlock." });
  }
});

// UNIFIED SHORT-LINK CARD API (Postgres / Supabase primary + /tmp fallback)
app.post("/api/cards", async (req, res) => {
  try {
    const body = req.body || {};
    if (!body.design && !body.payload && !body.message && !body.senderName && !body.recipientName) {
      return res.status(400).json({ error: "Card design or message payload is required." });
    }

    if (isDoodleCardRequest(body)) {
      const draftId = extractDraftIdFromCardBody(body);
      const unlocked = draftId ? await hasUnlockedReward(draftId, "doodles") : false;
      if (!unlocked) {
        return res.status(403).json({
          error: "Unlock required: confirm to publish a doodle.",
          code: "UNLOCK_REQUIRED",
          featureKey: "doodles",
        });
      }
    }

    const result = await saveCardToDb({
      slug: body.slug || body.id,
      cardType: body.cardType,
      recipientName: body.recipientName,
      senderName: body.senderName,
      title: body.title,
      message: body.message,
      occasion: body.occasion,
      themeId: body.themeId,
      fontPairing: body.fontPairing,
      mediaUrls: body.mediaUrls,
      design: body.design,
      payload: body.payload,
    });

    // Mirror locally in /tmp cache for resilient local dev fallback
    if (result.card.design) {
      writeShares({ [result.slug]: result.card.design });
    } else if (result.card.payload) {
      wishesCache[result.slug] = result.card.payload;
      try {
        fs.writeFileSync(WISHES_FILE, JSON.stringify(wishesCache, null, 2), "utf8");
      } catch { }
    }

    return res.json({
      slug: result.slug,
      id: result.slug,
      persistedToDb: result.persistedToDb,
      card: result.card,
    });
  } catch (err: any) {
    console.error("[/api/cards] Save error:", err);
    return res.status(500).json({ error: err?.message || "Failed to save card." });
  }
});

app.get("/api/cards/:slug", async (req, res) => {
  try {
    const { slug } = req.params;
    const card = await getCardBySlug(slug, { ...sharesCache, ...wishesCache });
    if (!card) {
      return res.status(404).json({ error: "Card not found." });
    }
    incrementCardViews(slug).catch(() => { });
    res.setHeader("Cache-Control", "no-store");
    return res.json({ card });
  } catch (err: any) {
    return res.status(500).json({ error: err?.message || "Failed to retrieve card." });
  }
});

// ISOLATED WEDDING E-INVITATION SYSTEM API (Supabase Service Role + HttpOnly Auth Cookie)
app.all("/api/weddings/admin", handleWeddingAdminUnified);
app.all("/api/weddings/admin/login", handleWeddingAdminLogin);
app.all("/api/weddings/admin/me", handleWeddingAdminMe);
app.all("/api/weddings/admin/logout", handleWeddingAdminLogout);
app.all("/api/weddings/admin/weddings", handleWeddingAdminWeddings);
app.all("/api/weddings/by-slug", handlePublicWeddingBySlug);
app.all("/api/weddings/rsvp", handleWeddingRsvp);

// BELLEVUE CHALETS BY PUSHELLA — Private Boutique Hotel Studio APIs
app.all("/api/bellevue/admin", (req, res) => handleBellevueAdmin(req, res));
app.all("/api/bellevue/cards", (req, res) => handleBellevueCards(req, res));

// Server-side OG metadata for /bellevuechalets/:slug (WhatsApp & iMessage link previews, noindex)
app.get("/bellevuechalets/:slug", async (req, res) => {
  try {
    const slug = String(req.params.slug || "").trim();
    const blvCard = await getBellevueCardBySlug(slug);
    const spaPath = path.join(process.cwd(), "dist", "spa.html");
    const indexPath = path.join(process.cwd(), "dist", "index.html");
    const tplPath = fs.existsSync(spaPath) ? spaPath : indexPath;
    if (!blvCard || !fs.existsSync(tplPath)) {
      const nfPath = path.join(process.cwd(), "dist", "404.html");
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      if (fs.existsSync(nfPath)) return res.status(404).send(fs.readFileSync(nfPath, "utf8"));
      return res.status(404).send("<!doctype html><html><head><meta name=\"robots\" content=\"noindex, nofollow\"><title>Not Found</title></head><body><h1>Not Found</h1></body></html>");
    }
    const origin = buildBaseOrigin(
      (req.headers["x-forwarded-host"] as string) || (req.headers.host as string),
      req.headers["x-forwarded-proto"] as string
    );
    const occMeta = BELLEVUE_OCCASIONS[blvCard.occasion] || BELLEVUE_OCCASIONS.welcome;
    const safeGuest = blvCard.guestName.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    const pageTitle = `${occMeta.ogLabel} for ${safeGuest} | Bellevue Chalets by Pushella`;
    const pageDesc = occMeta.previewMsg(blvCard.guestName).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
    const ogImg = `${origin}/assets/bellevue/bellevue-link-preview.jpg`;
    const canonical = `${origin}/bellevuechalets/${encodeURIComponent(blvCard.slug)}`;
    const safeJson = JSON.stringify(blvCard).replace(/</g, "\\u003c");
    const html = fs
      .readFileSync(tplPath, "utf8")
      .replace(/<meta name="google-adsense-account"[^>]*>\s*/i, "")
      .replace(/<title>.*?<\/title>/is, `<title>${pageTitle}</title>`)
      .replace(/<meta\s+name="robots"[^>]*>/i, `<meta name="robots" content="noindex, nofollow" />`)
      .replace(/<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${pageDesc}" />`)
      .replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`)
      .replace(
        "</head>",
        `    <meta property="og:site_name" content="Bellevue Chalets by Pushella" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${pageTitle}" />
    <meta property="og:description" content="${pageDesc}" />
    <meta property="og:image" content="${ogImg}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="twitter:card" content="summary_large_image" />
    <meta property="twitter:title" content="${pageTitle}" />
    <meta property="twitter:description" content="${pageDesc}" />
    <meta property="twitter:image" content="${ogImg}" />
    <script id="__PW_INITIAL_BELLEVUE__">window.__INITIAL_BELLEVUE_CARD__ = ${safeJson};</script>
  </head>`
      );
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache");
    return res.status(200).send(html);
  } catch (err) {
    console.error("[/bellevuechalets] Error:", err);
    return res.status(500).send("Error loading guest card.");
  }
});

// DYNAMIC OPEN GRAPH PREVIEW IMAGE GENERATOR (/api/og)
app.get("/api/og", async (req, res) => {
  try {
    const slug = typeof req.query.slug === "string" ? req.query.slug.trim() : "";
    const r = typeof req.query.r === "string" ? req.query.r : "";
    const s = typeof req.query.s === "string" ? req.query.s : "";
    const theme = typeof req.query.theme === "string" ? req.query.theme : "";
    const occ = typeof req.query.occ === "string" ? req.query.occ : "";
    const brand = typeof req.query.brand === "string" ? req.query.brand : "";

    let renderInput: any = {
      recipientName: r,
      senderName: s,
      themeId: theme,
      occasion: occ,
      brand,
    };

    if (slug) {
      const card = await getCardBySlug(slug, { ...sharesCache, ...wishesCache });
      if (card) {
        const fromCard = ogInputFromCard(card);
        renderInput = {
          recipientName: fromCard.recipientName || r,
          senderName: fromCard.senderName || s,
          themeId: fromCard.themeId || theme,
          occasion: fromCard.occasion || occ,
          cardType: fromCard.cardType,
          message: fromCard.message,
        };
      }
    }

    const jpeg = await renderOgImagePng(renderInput);
    res.setHeader("Content-Type", "image/jpeg");
    res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400");
    return res.status(200).send(jpeg);
  } catch (err: any) {
    console.error("[/api/og] Render error:", err);
    return res.status(500).json({ error: "Failed to render OG image." });
  }
});

app.post("/api/share", async (req, res) => {
  const { design, id: requestedId, recipientName, senderName, title, message, themeId } = req.body || {};
  if (!design) {
    return res.status(400).json({ error: "Card design data is required." });
  }

  const result = await saveCardToDb({
    slug: typeof requestedId === "string" ? requestedId.trim() : undefined,
    cardType: "studio",
    recipientName,
    senderName,
    title,
    message,
    occasion: design.occasion,
    themeId: themeId || design.themeId || design.layoutVariant,
    design,
  });

  writeShares({ [result.slug]: result.card.design || design });
  return res.json({ id: result.slug, slug: result.slug, card: result.card });
});

// Interactive Wishes Storage (Fixed Wishes with Sender Names)
const WISHES_FILE = path.join(os.tmpdir(), "preciouswishes_interactive_wishes.json");
const wishesCache: Record<string, any> = {};

try {
  if (fs.existsSync(WISHES_FILE)) {
    const rawWishes = fs.readFileSync(WISHES_FILE, "utf8");
    Object.assign(wishesCache, JSON.parse(rawWishes || "{}"));
  }
} catch (e) {
  console.warn("Failed to read interactive wishes file:", e);
}

// API: Save Interactive Wish
app.post("/api/interactive-wishes", async (req, res) => {
  const { id, senderName, theme, recipientName, customMessage, quickWishType, occasion } = req.body;
  if (!id || !senderName) {
    return res.status(400).json({ error: "Missing wish id or sender name." });
  }

  const wishRecord = {
    ...req.body,
    id,
    senderName,
    recipientName: recipientName || "",
    customMessage: customMessage || "",
    quickWishType: quickWishType || "birthday_energetic",
    occasion: occasion || "birthday",
    theme: theme || "birthday",
    createdAt: req.body.createdAt || new Date().toISOString()
  };

  wishesCache[id] = wishRecord;
  try {
    fs.writeFileSync(WISHES_FILE, JSON.stringify(wishesCache, null, 2), "utf8");
  } catch (err) {
    console.error("Non-fatal: Failed to persist interactive wish to disk:", err);
  }

  await saveCardToDb({
    slug: id,
    recipientName: wishRecord.recipientName,
    senderName: wishRecord.senderName,
    message: wishRecord.customMessage,
    occasion: wishRecord.occasion,
    themeId: req.body.themeId || req.body.templateId || wishRecord.quickWishType || wishRecord.theme,
    payload: wishRecord,
  }).catch(() => { });

  return res.json(wishRecord);
});

// API: Retrieve Interactive Wish
app.get("/api/interactive-wishes/:id", async (req, res) => {
  const { id } = req.params;
  let wish = wishesCache[id];
  if (!wish) {
    const card = await getCardBySlug(id);
    if (card?.payload) wish = card.payload;
  }
  if (!wish) {
    return res.status(404).json({ error: "Wish not found." });
  }
  return res.json(wish);
});

// API: Retrieve shared card layout by short ID
app.get("/api/share/:id", async (req, res) => {
  const { id } = req.params;
  const card = await getCardBySlug(id, sharesCache);

  if (!card || (!card.design && !card.payload)) {
    return res.status(404).json({ error: "Shared card layout not found." });
  }

  return res.json({ design: card.design || card.payload, card });
});

// DYNAMIC SITEMAP.XML ROUTE (Optimized search engine crawling & real-time route scanning)
app.get("/sitemap.xml", (req, res) => {
  const host = req.headers.host || "preciouswishes.com";
  const protocol = req.headers["x-forwarded-proto"] || "https";
  const baseUrl = host.includes("localhost") ? `http://${host}` : `${protocol}://${host}`;

  try {
    const result = generateSitemap({ baseUrl });
    res.setHeader("Content-Type", "application/xml; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400");
    return res.status(200).send(result.xml);
  } catch (err) {
    console.error("[Sitemap Route] Generation error:", err);
    const fallbackPath = path.join(process.cwd(), "public", "sitemap.xml");
    if (fs.existsSync(fallbackPath)) {
      res.setHeader("Content-Type", "application/xml; charset=utf-8");
      return res.sendFile(fallbackPath);
    }
    return res.status(500).send("Error generating sitemap");
  }
});

// AUTOMATED ROBOTS.TXT ROUTE (Directs Googlebot & crawlers to all keyword landing pages)
app.get("/robots.txt", (req, res) => {
  const host = (req.headers.host || "").toLowerCase().split(":")[0];
  const protocol = req.headers["x-forwarded-proto"] || "https";
  const baseUrl = host.includes("localhost") ? `http://${host}` : `${protocol}://${host}`;

  try {
    const content = generateRobotsTxt({ baseUrl });
    res.setHeader("Content-Type", "text/plain; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400");
    return res.status(200).send(content);
  } catch (err) {
    console.error("[Robots Route] Generation error:", err);
    const fallbackPath = path.join(process.cwd(), "public", "robots.txt");
    if (fs.existsSync(fallbackPath)) {
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      return res.sendFile(fallbackPath);
    }
    return res.status(500).send("User-agent: *\nAllow: /\nSitemap: https://preciouswishes.com/sitemap.xml\n");
  }
});

// OFFICIAL GOOGLE ADSENSE ADS.TXT ROUTE (Authorized Digital Sellers Verification)
app.get("/ads.txt", (req, res) => {
  const adsTxtPath = path.join(process.cwd(), "public", "ads.txt");
  res.setHeader("Content-Type", "text/plain; charset=utf-8");
  res.setHeader("Cache-Control", "public, max-age=86400"); // 24 hours caching per IAB specs
  if (fs.existsSync(adsTxtPath)) {
    return res.sendFile(adsTxtPath);
  }
  return res.status(200).send("google.com, pub-3327472051439291, DIRECT, f08c47fec0942fa0\n");
});

// SITEMAP API: Retrieve current stats
app.get("/api/sitemap/stats", (req, res) => {
  try {
    const result = generateSitemap({ baseUrl: "https://preciouswishes.com" });
    const breakdown: Record<string, number> = {};
    for (const r of result.routes) {
      const cat = r.category || "other";
      breakdown[cat] = (breakdown[cat] || 0) + 1;
    }
    return res.json({
      urlCount: result.urlCount,
      timestamp: result.timestamp,
      breakdown,
      sampleUrls: result.routes.slice(0, 8).map(r => ({ loc: r.loc, priority: r.priority, changefreq: r.changefreq })),
      robotsConfig: {
        keywordPagesCount: CORE_KEYWORD_LANDING_PAGES.length,
        disallowedCount: 5,
        sitemapUrl: "https://preciouswishes.com/sitemap.xml"
      }
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to retrieve sitemap stats" });
  }
});

// SITEMAP & ROBOTS API: Trigger full re-scan & regeneration on disk — main_admin only
app.post("/api/admin/generate-sitemap", requireMainAdmin, async (req, res) => {
  try {
    const startTime = Date.now();
    const writeResult = await writeSitemapToFile();
    const robotsResult = await writeRobotsToFile();
    const stats = generateSitemap({ baseUrl: "https://preciouswishes.com" });
    const durationMs = Date.now() - startTime;

    return res.json({
      success: true,
      message: `sitemap.xml (${writeResult.urlCount} routes) and robots.txt (${robotsResult.allowedCount} keyword landing pages) regenerated successfully.`,
      urlCount: writeResult.urlCount,
      sitemapFilePath: writeResult.filePath,
      robotsFilePath: robotsResult.filePath,
      durationMs,
      timestamp: stats.timestamp
    });
  } catch (err: any) {
    return res.status(500).json({ error: err.message || "Failed to regenerate SEO crawling files" });
  }
});

// Catch-all guard: any other /api/admin/* route requires main_admin authentication
app.all("/api/admin/*", requireMainAdmin, (_req, res) => {
  return res.status(404).json({ error: "Admin endpoint not found." });
});

// SERVE FAVICON & LOGO ENDPOINTS FOR SEARCH ENGINE CRAWLERS (Google, Bing, DuckDuckGo)
app.get(["/favicon.ico", "/favicon.svg", "/favicon.png", "/apple-touch-icon.png", "/android-chrome-192x192.png", "/android-chrome-512x512.png", "/favicon-32x32.png", "/favicon-16x16.png", "/logo.png", "/logo.svg", "/preview-banner.png"], (req, res) => {
  const reqFile = req.path.replace(/^\//, "");
  let targetPath = path.join(process.cwd(), "public", reqFile);
  if (!fs.existsSync(targetPath)) {
    targetPath = path.join(process.cwd(), "dist", reqFile);
  }

  if (fs.existsSync(targetPath)) {
    const ext = path.extname(targetPath).toLowerCase();
    let contentType = "image/png";
    if (ext === ".ico") contentType = "image/x-icon";
    else if (ext === ".svg") contentType = "image/svg+xml";
    return res.type(contentType).set({ "Cache-Control": "public, max-age=86400" }).sendFile(targetPath);
  }

  return res.status(404).end();
});

// Vite integration & Startup Command
async function run() {
  // Proactively generate & sync sitemap.xml and robots.txt on startup
  Promise.all([
    writeSitemapToFile(),
    writeRobotsToFile()
  ]).catch((err) => console.warn("[Startup] Failed to write SEO files to disk:", err));

  const isProduction =
    process.env.NODE_ENV === "production" ||
    Boolean(process.env.VERCEL) ||
    (typeof __filename !== "undefined" ? __filename.includes("dist") : false) ||
    (fs.existsSync(path.join(process.cwd(), "dist", "index.html")) && process.env.NODE_ENV !== "development");

  if (isProduction && !process.env.NODE_ENV) {
    process.env.NODE_ENV = "production";
  }

  if (!isProduction) {
    const vite = await createViteServer({
      server: { middlewareMode: true, allowedHosts: true },
      appType: "custom",
    });
    app.use(vite.middlewares);
    app.use("*", async (req, res, next) => {
      if (req.originalUrl.startsWith("/api")) return next();
      const cleanPath = (req.originalUrl || req.url || "/").split("?")[0];
      if (cleanPath.startsWith("/assets/") || (cleanPath.includes(".") && !cleanPath.endsWith(".html"))) {
        return next();
      }
      try {
        const indexPath = path.join(process.cwd(), "index.html");
        let template = fs.readFileSync(indexPath, "utf8");
        template = await vite.transformIndexHtml(req.originalUrl, template);
        if (cleanPath === "/admin" || cleanPath.startsWith("/admin/")) {
          res.setHeader("X-Robots-Tag", "noindex, nofollow");
          res.setHeader("Cache-Control", "no-store, max-age=0");
          const adminHtml = template
            .replace(/<meta\s+name="google-adsense-account"[^>]*>\s*/i, "")
            .replace(/<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />')
            .replace(/<title>.*?<\/title>/is, '<title>Studio Admin Portal | PreciousWishes</title>');
          return res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(adminHtml);
        }
        const cardMatch = /^\/(?:c|v)\/([A-Za-z0-9_-]{4,32})\/?$/.exec(cleanPath);
        if (cardMatch) {
          const slug = cardMatch[1];
          const card = await getCardBySlug(slug, { ...sharesCache, ...wishesCache });
          const origin = buildBaseOrigin(
            (req.headers["x-forwarded-host"] as string) || req.headers.host,
            req.headers["x-forwarded-proto"] as string | undefined
          );
          const html = injectCardSeoHtml(template, slug, card, origin);
          res.setHeader("X-Robots-Tag", "noindex, nofollow");
          return res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(html);
        }
        const rawQueryC = typeof req.query?.c === "string" ? req.query.c.trim() : "";
        if (cleanPath === "/christmas/handwritten") {
          const qs = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
          return res.redirect(301, `/doodles${qs}`);
        }
        if (cleanPath === "/doodles" && rawQueryC) {
          const card = await getCardBySlug(rawQueryC, { ...sharesCache, ...wishesCache });
          const origin = buildBaseOrigin(
            (req.headers["x-forwarded-host"] as string) || req.headers.host,
            req.headers["x-forwarded-proto"] as string | undefined
          );
          let html = injectCardSeoHtml(template, rawQueryC, card, origin);
          html = html
            .replace(/<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />')
            .replace(/<title>.*?<\/title>/is, '<title>Someone sent you a Doodle | PreciousWishes</title>');
          res.setHeader("X-Robots-Tag", "noindex, nofollow");
          return res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(html);
        }
        const weddingHtml = await maybeRenderWeddingHtml(cleanPath, template);
        if (weddingHtml) {
          return res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(weddingHtml);
        }
        const html = renderHtmlWithSeo(cleanPath, template, req.headers.host, siteConfig);
        res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(html);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });
  } else {
    const distPath = path.join(process.cwd(), "dist");
    const assetsPath = path.join(distPath, "assets");

    // 0. Normalize any nested relative asset requests from deep routes (e.g. /templates/assets/... -> /assets/...)
    app.use((req, res, next) => {
      const assetIdx = req.url.indexOf("/assets/");
      if (assetIdx > 0) {
        req.url = req.url.slice(assetIdx);
      }
      next();
    });

    // 1. Explicitly serve static assets with immutable caching and no HTML fallthrough
    if (fs.existsSync(assetsPath)) {
      app.use(
        "/assets",
        express.static(assetsPath, {
          immutable: true,
          maxAge: "1y",
          fallthrough: false,
        })
      );
    }

    // 2. Serve dist root static files (favicon.ico, preview-banner.png, ads.txt, etc.)
    // redirect: false prevents directory redirect loops (e.g. /templates -> /templates/) conflicting with client-side SPA routes
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath, {
        index: false,
        redirect: false,
        setHeaders: (res, filePath) => {
          if (/\.(webp|png|jpe?g|gif|svg|ico|woff2?|ttf|eot)$/i.test(filePath)) {
            res.setHeader("Cache-Control", "public, max-age=31536000, immutable");
          } else if (/site\.webmanifest$/i.test(filePath)) {
            res.setHeader("Cache-Control", "public, max-age=2592000");
          }
        },
      }));
    }

    let cachedProdIndexHtml: string | null = null;
    const prodSpaPath = path.join(distPath, "spa.html");
    const prodIndexPath = fs.existsSync(prodSpaPath) ? prodSpaPath : path.join(distPath, "index.html");
    if (fs.existsSync(prodIndexPath)) {
      cachedProdIndexHtml = fs.readFileSync(prodIndexPath, "utf8");
    }

    // 3. Catch-all route for SPA navigation
    app.get("*", async (req, res, next) => {
      if (req.originalUrl.startsWith("/api")) return next();

      const cleanPath = (req.originalUrl || req.url || "/").split("?")[0];

      // CRITICAL: Never return HTML for missing assets or files with extensions!
      if (cleanPath.startsWith("/assets/") || /\.[a-zA-Z0-9]+$/.test(cleanPath)) {
        return res.status(404).type("text/plain").send("Not Found");
      }

      if (cleanPath === "/admin" || cleanPath.startsWith("/admin/")) {
        res.setHeader("X-Robots-Tag", "noindex, nofollow");
        res.setHeader("Cache-Control", "no-store, max-age=0");
        const adminShellPath = path.join(distPath, "admin-shell.html");
        if (fs.existsSync(adminShellPath)) {
          return res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).sendFile(adminShellPath);
        }
        const tpl = cachedProdIndexHtml || (fs.existsSync(prodIndexPath) ? fs.readFileSync(prodIndexPath, "utf8") : "");
        const adminHtml = tpl
          .replace(/<meta\s+name="google-adsense-account"[^>]*>\s*/i, "")
          .replace(/<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />')
          .replace(/<title>.*?<\/title>/is, '<title>Studio Admin Portal | PreciousWishes</title>');
        return res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(adminHtml);
      }

      const template = cachedProdIndexHtml || (fs.existsSync(prodIndexPath) ? fs.readFileSync(prodIndexPath, "utf8") : null);
      if (template) {
        const cardMatch = /^\/(?:c|v)\/([A-Za-z0-9_-]{4,32})\/?$/.exec(cleanPath);
        if (cardMatch) {
          const slug = cardMatch[1];
          const card = await getCardBySlug(slug, { ...sharesCache, ...wishesCache });
          const origin = buildBaseOrigin(
            (req.headers["x-forwarded-host"] as string) || req.headers.host,
            req.headers["x-forwarded-proto"] as string | undefined
          );
          const html = injectCardSeoHtml(template, slug, card, origin);
          res.setHeader("X-Robots-Tag", "noindex, nofollow");
          return res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(html);
        }
        const rawQueryC = typeof req.query?.c === "string" ? req.query.c.trim() : "";
        if (cleanPath === "/christmas/handwritten") {
          const qs = req.url.includes("?") ? req.url.slice(req.url.indexOf("?")) : "";
          return res.redirect(301, `/doodles${qs}`);
        }
        if (cleanPath === "/doodles" && rawQueryC) {
          const card = await getCardBySlug(rawQueryC, { ...sharesCache, ...wishesCache });
          const origin = buildBaseOrigin(
            (req.headers["x-forwarded-host"] as string) || req.headers.host,
            req.headers["x-forwarded-proto"] as string | undefined
          );
          let html = injectCardSeoHtml(template, rawQueryC, card, origin);
          html = html
            .replace(/<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />')
            .replace(/<title>.*?<\/title>/is, '<title>Someone sent you a Doodle | PreciousWishes</title>');
          res.setHeader("X-Robots-Tag", "noindex, nofollow");
          return res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(html);
        }
        const weddingHtml = await maybeRenderWeddingHtml(cleanPath, template);
        if (weddingHtml) {
          return res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(weddingHtml);
        }
        const relRoute = cleanPath.replace(/^\/+/, "").replace(/\/+$/, "");
        const isKnownStaticPage =
          cleanPath === "/" ||
          (relRoute.length > 0 && fs.existsSync(path.join(distPath, `${relRoute}.html`)));
        const isKnownDynamicPrefix =
          /^\/(?:c|v|w|bellevuechalets)\//.test(cleanPath) ||
          /^\/(?:card|view|open|doodles|create|quick|pricing|faq|wish|weddings|sitemap|curation|editorial-policy|about|contact|privacy-policy|terms-of-service|templates|blog)(?:\/|$)/.test(cleanPath);
        if (!isKnownStaticPage && !isKnownDynamicPrefix) {
          const nfPath = path.join(distPath, "404.html");
          if (fs.existsSync(nfPath)) {
            return res.status(404).set({ "Content-Type": "text/html; charset=utf-8" }).sendFile(nfPath);
          }
          return res.status(404).type("text/plain").send("Not Found");
        }
        const html = renderHtmlWithSeo(cleanPath, template, req.headers.host, siteConfig);
        return res.status(200).set({ "Content-Type": "text/html; charset=utf-8" }).end(html);
      }
      return res.status(404).type("text/plain").send("Not Found");
    });
  }

  if (!process.env.VERCEL) {
    app.listen(PORT, "0.0.0.0", () => {
      console.log(`PreciousWishes express server active on http://0.0.0.0:${PORT}`);
    });
  } else {
    console.log("[Server Starter] Serverless execution environment detected. Exporting app handler.");
  }
}

run();

export default app;
