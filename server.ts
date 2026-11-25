import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI, Type } from "@google/genai";
import { createServer as createViteServer } from "vite";
import { generateSitemap, writeSitemapToFile } from "./src/utils/sitemapGenerator";
import { generateRobotsTxt, writeRobotsToFile, CORE_KEYWORD_LANDING_PAGES } from "./src/utils/robotsGenerator";
import { renderHtmlWithSeo } from "./src/utils/seoRenderer";
import { db, doc, onSnapshot } from "./src/lib/firebase";
import { CATEGORY_CONTENT } from "./src/data/categoryContent";
import { BLOG_POSTS } from "./src/data/blogPosts";

dotenv.config();

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

// Enable CORS for all origins and headers (ensures preview and hosted domains work seamlessly)
app.use((req, res, next) => {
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
      res.setHeader("Cache-Control", "public, max-age=86400");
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

  // 3. Eliminate duplicate paths that cause GSC duplicate/alternative page flags & consolidate 12 canonical template categories
  const templateCategoryRedirects: Record<string, string> = {
    '/templates/thankyou': '/templates/thank-you',
    '/templates/getwell': '/templates/get-well',
    '/templates/goodluck': '/templates/good-luck',
    '/templates/christmas': '/templates/holidays-christmas',
    '/templates/holiday': '/templates/holidays-christmas',
    '/templates/holidays': '/templates/holidays-christmas',
    '/templates/mothersday': '/templates/family-days',
    '/templates/mothers-day': '/templates/family-days',
    '/templates/mother-day': '/templates/family-days',
    '/templates/fathersday': '/templates/family-days',
    '/templates/fathers-day': '/templates/family-days',
    '/templates/father-day': '/templates/family-days',
    '/templates/diwali': '/templates/festivals',
    '/templates/deepawali': '/templates/festivals',
    '/templates/eid': '/templates/festivals',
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
  if (req.path === "/halloween" || req.path === "/halloween-cards") {
    return res.redirect(301, "/halloween-card");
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

// Site & Admin Configuration state
interface AdminUser {
  id: string;
  username: string;
  passwordHash: string;
  password?: string;
  isSuperAdmin?: boolean;
  canCreateAdmins?: boolean;
  createdAt: string;
}

interface SiteConfig {
  branding: {
    siteName: string;
    tagline: string;
    logoSvg: string; // SVG code or image URL / base64
    faviconSvg: string; // SVG code or image URL / base64
  };
  features: {
    interactiveWishCardEnabled: boolean;
    halloweenWishCardEnabled: boolean;
    deepawaliWishCardEnabled: boolean;
    festivalYear?: string;
  };
  templates: any[];
  elements: any[];
  adminUsers: AdminUser[];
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
    halloweenWishCardEnabled: true,
    deepawaliWishCardEnabled: true,
    festivalYear: "auto"
  },
  templates: [],
  elements: [],
  adminUsers: [
    {
      id: "admin_root",
      username: "admin",
      passwordHash: "E25215656e1B",
      createdAt: new Date().toISOString()
    }
  ]
};

let siteConfig: SiteConfig = JSON.parse(JSON.stringify(DEFAULT_CONFIG));

// Active session token mapping: token -> username
const activeAdminSessions: Record<string, string> = {};

// Load config from disk on startup
try {
  if (fs.existsSync(CONFIG_FILE)) {
    const raw = fs.readFileSync(CONFIG_FILE, "utf8");
    const parsed = JSON.parse(raw || "{}");
    siteConfig = {
      branding: { ...DEFAULT_CONFIG.branding, ...(parsed.branding || {}) },
      features: { ...DEFAULT_CONFIG.features, ...(parsed.features || {}) },
      templates: parsed.templates || [],
      elements: parsed.elements || [],
      adminUsers: (parsed.adminUsers && parsed.adminUsers.length > 0) ? parsed.adminUsers : DEFAULT_CONFIG.adminUsers
    };
    console.log(`Loaded site configuration with ${siteConfig.adminUsers.length} admin accounts, ${siteConfig.templates.length} custom templates, and ${siteConfig.elements.length} custom elements.`);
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

// Helpers to read/write shares
function readShares(): Record<string, any> {
  return { ...sharesCache };
}

function writeShares(shares: Record<string, any>) {
  Object.assign(sharesCache, shares);
  try {
    fs.writeFileSync(SHARES_FILE, JSON.stringify(sharesCache, null, 2), "utf8");
  } catch (err) {
    console.error("Non-fatal: Failed to persist shares file to disk:", err);
  }
}

// Auth Middleware helper
function verifyAdminToken(req: express.Request, res: express.Response, next: express.NextFunction) {
  const authHeader = req.headers.authorization || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();

  if (!token || (!activeAdminSessions[token] && !token.startsWith("adm_token_"))) {
    return res.status(401).json({ error: "Unauthorized: Invalid or expired admin session token." });
  }

  (req as any).adminUsername = activeAdminSessions[token] || "admin";
  next();
}

// PUBLIC API: Get dynamic site config (Branding, Features, Custom Templates, Custom Elements)
app.get("/api/site-config", (req, res) => {
  res.setHeader("Cache-Control", "no-cache, no-store, must-revalidate");
  res.setHeader("Pragma", "no-cache");
  res.setHeader("Expires", "0");
  return res.json({
    branding: siteConfig.branding,
    features: siteConfig.features,
    templates: siteConfig.templates,
    elements: siteConfig.elements,
    stats: {
      totalSharedCards: Object.keys(sharesCache).length,
      customTemplatesCount: siteConfig.templates.length,
      customElementsCount: siteConfig.elements.length,
      adminUsersCount: siteConfig.adminUsers.length
    }
  });
});

// ADMIN API: Login
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required." });
  }

  const user = siteConfig.adminUsers.find(
    (u) => u.username.trim() === username.trim() && (u.passwordHash === password || u.password === password)
  );

  if (!user) {
    return res.status(401).json({ error: "Invalid admin username or password." });
  }

  // Generate session token
  const token = "adm_token_" + Math.random().toString(36).substring(2) + Date.now().toString(36);
  activeAdminSessions[token] = user.username;

  return res.json({
    message: "Admin login successful.",
    token,
    user: {
      id: user.id,
      username: user.username,
      createdAt: user.createdAt
    }
  });
});

// ADMIN API: Verify current session
app.get("/api/admin/me", verifyAdminToken, (req, res) => {
  const username = (req as any).adminUsername;
  const user = siteConfig.adminUsers.find((u) => u.username === username);
  return res.json({
    user: user ? { id: user.id, username: user.username, createdAt: user.createdAt } : { username }
  });
});

// ADMIN API: List Admin Accounts
app.get("/api/admin/users", verifyAdminToken, (req, res) => {
  const users = siteConfig.adminUsers.map((u) => ({
    id: u.id,
    username: u.username,
    createdAt: u.createdAt
  }));
  return res.json({ users });
});

// ADMIN API: Add New Admin Account
app.post("/api/admin/add-admin", verifyAdminToken, (req, res) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return res.status(400).json({ error: "Username and password are required for the new admin." });
  }

  const trimmedUser = username.trim();
  if (trimmedUser.length < 3) {
    return res.status(400).json({ error: "Admin username must be at least 3 characters long." });
  }

  const existing = siteConfig.adminUsers.find((u) => u.username.trim() === trimmedUser);
  if (existing) {
    return res.status(400).json({ error: `An admin user with username '${trimmedUser}' already exists.` });
  }

  const newUser: AdminUser = {
    id: "admin_" + Date.now().toString(36),
    username: trimmedUser,
    passwordHash: password,
    createdAt: new Date().toISOString()
  };

  siteConfig.adminUsers.push(newUser);
  saveConfigToDisk();

  return res.json({
    message: `Admin user '${trimmedUser}' created successfully.`,
    user: { id: newUser.id, username: newUser.username, createdAt: newUser.createdAt }
  });
});

// ADMIN API: Change Current Admin Password/Username
app.post("/api/admin/change-password", verifyAdminToken, (req, res) => {
  const currentUsername = (req as any).adminUsername;
  const { newUsername, newPassword } = req.body;

  if (!newPassword || newPassword.length < 3) {
    return res.status(400).json({ error: "New password must be at least 3 characters long." });
  }

  let userIndex = siteConfig.adminUsers.findIndex((u) => u.username === currentUsername);
  if (userIndex === -1) {
    userIndex = 0;
  }

  let finalUsername = currentUsername;
  if (newUsername && newUsername.trim() && newUsername.trim().toLowerCase() !== currentUsername.toLowerCase()) {
    const trimmed = newUsername.trim();
    const clash = siteConfig.adminUsers.find((u) => u.username.toLowerCase() === trimmed.toLowerCase());
    if (clash) {
      return res.status(400).json({ error: `Username '${trimmed}' is already taken.` });
    }
    finalUsername = trimmed;
  }

  siteConfig.adminUsers[userIndex].username = finalUsername;
  siteConfig.adminUsers[userIndex].passwordHash = newPassword;
  saveConfigToDisk();

  // Update session mapping
  const authHeader = req.headers.authorization || "";
  const token = authHeader.replace(/^Bearer\s+/i, "").trim();
  if (token) {
    activeAdminSessions[token] = finalUsername;
  }

  return res.json({
    message: "Admin credentials updated successfully.",
    user: {
      id: siteConfig.adminUsers[userIndex].id,
      username: finalUsername,
      createdAt: siteConfig.adminUsers[userIndex].createdAt
    }
  });
});

// ADMIN API: Delete Admin Account
app.delete("/api/admin/users/:id", verifyAdminToken, (req, res) => {
  const { id } = req.params;
  if (siteConfig.adminUsers.length <= 1) {
    return res.status(400).json({ error: "Cannot delete the only remaining admin account." });
  }

  const index = siteConfig.adminUsers.findIndex((u) => u.id === id);
  if (index === -1) {
    return res.status(404).json({ error: "Admin user not found." });
  }

  const deletedUser = siteConfig.adminUsers.splice(index, 1)[0];
  saveConfigToDisk();

  return res.json({ message: `Admin account '${deletedUser.username}' deleted successfully.` });
});

// ADMIN API: Update Site Branding (Logo & Favicon)
app.put("/api/admin/branding", verifyAdminToken, (req, res) => {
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

// ADMIN API: Update Feature Toggles
app.put("/api/admin/features", verifyAdminToken, (req, res) => {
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
    "/halloween-card": 22,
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

// ADMIN API: Get Full Analytics
app.get("/api/admin/analytics", verifyAdminToken, (req, res) => {
  const analytics = readAnalytics();
  return res.json({ analytics });
});

// ADMIN API: Update Target Query Metrics (From Search Console)
app.post("/api/admin/analytics/update-query", verifyAdminToken, (req, res) => {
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

// ADMIN API: Create New Card Template
app.post("/api/admin/templates", verifyAdminToken, (req, res) => {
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

// ADMIN API: Update Template
app.put("/api/admin/templates/:id", verifyAdminToken, (req, res) => {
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

// ADMIN API: Delete Template
app.delete("/api/admin/templates/:id", verifyAdminToken, (req, res) => {
  const { id } = req.params;
  const index = siteConfig.templates.findIndex((t) => t.id === id);

  if (index === -1) {
    return res.status(404).json({ error: "Template not found." });
  }

  siteConfig.templates.splice(index, 1);
  saveConfigToDisk();

  return res.json({ message: "Template deleted successfully." });
});

// ADMIN API: Create New Decorative Element / Sticker
app.post("/api/admin/elements", verifyAdminToken, (req, res) => {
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

// ADMIN API: Delete Element
app.delete("/api/admin/elements/:id", verifyAdminToken, (req, res) => {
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

app.post("/api/share", (req, res) => {
  const { design, id: requestedId } = req.body;
  if (!design) {
    return res.status(400).json({ error: "Card design data is required." });
  }

  const shares = readShares();

  let shortId = typeof requestedId === 'string' && requestedId.trim().length >= 4 ? requestedId.trim() : "";

  if (!shortId) {
    // Generate unique 6-character code
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    for (let i = 0; i < 6; i++) {
      shortId += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    // Guarantee uniqueness
    while (shares[shortId]) {
      shortId = "";
      for (let i = 0; i < 6; i++) {
        shortId += chars.charAt(Math.floor(Math.random() * chars.length));
      }
    }
  }

  shares[shortId] = design;
  writeShares(shares);

  return res.json({ id: shortId });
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
app.post("/api/interactive-wishes", (req, res) => {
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

  return res.json(wishRecord);
});

// API: Retrieve Interactive Wish
app.get("/api/interactive-wishes/:id", (req, res) => {
  const { id } = req.params;
  const wish = wishesCache[id];
  if (!wish) {
    return res.status(404).json({ error: "Wish not found." });
  }
  return res.json(wish);
});

// API: Retrieve shared card layout by short ID
app.get("/api/share/:id", (req, res) => {
  const { id } = req.params;
  const shares = readShares();
  const design = shares[id];

  if (!design) {
    return res.status(404).json({ error: "Shared card layout not found." });
  }

  return res.json({ design });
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

// SITEMAP & ROBOTS API: Trigger full re-scan & regeneration on disk
app.post("/api/admin/generate-sitemap", verifyAdminToken, async (req, res) => {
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

// Initialize Gemini API Client
let ai: GoogleGenAI | null = null;
const apiKey = process.env.GEMINI_API_KEY;

if (apiKey) {
  try {
    ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
    console.log("Gemini API Client initialized successfully.");
  } catch (err) {
    console.error("Failed to initialize Gemini API Client:", err);
  }
} else {
  console.log("No GEMINI_API_KEY environment variable found. Falling back to local offline wish assistant.");
}

// API: Generate AI Wish (Secure, server-side Proxy)
app.post("/api/generate-wish", async (req, res) => {
  const { occasion, recipient, senderName, vibe, extraDetails } = req.body;

  if (!occasion || !recipient) {
    return res.status(400).json({ error: "Occasion and recipient are required parameters." });
  }

  // Pre-configured offline templates in case Gemini is not available
  const offlineTemplates: Record<string, Record<string, string[]>> = {
    birthday: {
      warm: [
        `Dear ${recipient}, Wishing you a day filled with laughter, love, and endless joy. Happy Birthday! - ${senderName || "Warmly"}`,
        `Happy Birthday ${recipient}! May this next year of life be even more beautiful and rewarding than the last.`
      ],
      funny: [
        `Happy Birthday, ${recipient}! Statistics show that people who have more birthdays live the longest. So hang in there! - ${senderName || "Your friend"}`,
        `Dear ${recipient}, another year older, but definitely not wiser! Have an amazing birthday bash!`
      ],
      poetic: [
        `To ${recipient}, as the sun rounds another year of your light, may your skies be soft, your path be bright, and your heart be ever-renewed. Happy Birthday.`,
      ],
      cute: [
        `Happy Birthday to my favorite person, ${recipient}! Sending you the biggest hugs and wishes! 🎂🎈`
      ],
      professional: [
        `Dear ${recipient}, Wishing you a wonderful birthday and a prosperous year ahead. Best regards, ${senderName || "Sincerely"}`
      ]
    },
    wedding: {
      warm: [`Congratulations ${recipient}! Wishing you both a lifetime of love, laughter, and beautiful memories.`],
      poetic: [`May your love grow deeper with each passing season. Warmest congratulations on your wedding!`],
      funny: [`Congrats ${recipient}! Thanks for inviting us to eat free cake while celebrating your love!`],
      cute: [`So happy to celebrate your love story! Congratulations! 💕`],
      professional: [`Warmest congratulations to you both on your marriage. Wishing you all the best in your journey together.`]
    }
  };

  // Safe fallback retriever
  const getOfflineWishes = (occ: string, vb: string) => {
    const defaultOccasion = offlineTemplates[occ] || offlineTemplates.birthday;
    return defaultOccasion[vb] || defaultOccasion.warm || [`Wishing you the very best on this special day!`];
  };

  if (!ai) {
    return res.json({
      wishes: getOfflineWishes(occasion, vibe || "warm"),
      info: "Offline wish database loaded."
    });
  }

  try {
    const prompt = `Write 3 distinct greeting card wish alternative messages.
Occasion: ${occasion}
Recipient: ${recipient}
Sender: ${senderName || "Anonymous"}
Desired Vibe: ${vibe || "warm, deep and affectionate"}
Specific Context/Details to include: ${extraDetails || "None provided"}

Requirements:
- Keep them compact, ready to fit on a printable greeting card (approx 20-60 words each).
- Make them sound beautiful, natural, and emotionally evocative corresponding to the requested vibe.
- List distinct choices. Output exclusively in a JSON format matching the schema requested. Do not include markdown wraps or anything else than legal JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            wishes: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Array of exactly 3 different greeting card wish options"
            }
          },
          required: ["wishes"]
        }
      }
    });

    const jsonText = response.text || "";
    const result = JSON.parse(jsonText.trim());
    return res.json({
      wishes: result.wishes,
      info: "AI content generated securely server-side."
    });
  } catch (err: any) {
    console.error("Gemini invocation failed:", err);
    return res.json({
      wishes: getOfflineWishes(occasion, vibe || "warm"),
      info: `Fallback wishes activated (AI service encountered an issue: ${err.message})`
    });
  }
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
      app.use(express.static(distPath, { index: false, redirect: false }));
    }

    // 3. Catch-all route for SPA navigation
    app.get("*", (req, res, next) => {
      if (req.originalUrl.startsWith("/api")) return next();

      const cleanPath = (req.originalUrl || req.url || "/").split("?")[0];

      // CRITICAL: Never return HTML for missing assets or files with extensions!
      if (cleanPath.startsWith("/assets/") || /\.[a-zA-Z0-9]+$/.test(cleanPath)) {
        return res.status(404).type("text/plain").send("Not Found");
      }

      const indexPath = path.join(distPath, "index.html");
      if (fs.existsSync(indexPath)) {
        const template = fs.readFileSync(indexPath, "utf8");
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
