var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// api/_src/weddings/admin.ts
var admin_exports = {};
__export(admin_exports, {
  default: () => admin_default
});
module.exports = __toCommonJS(admin_exports);

// src/lib/server/adminSession.ts
var import_fs2 = __toESM(require("fs"), 1);
var import_os = __toESM(require("os"), 1);
var import_path2 = __toESM(require("path"), 1);

// src/lib/server/cardDb.ts
var import_fs = __toESM(require("fs"), 1);
var import_path = __toESM(require("path"), 1);
var import_supabase_js = require("@supabase/supabase-js");
var envLoaded = false;
function ensureEnvLoaded() {
  if (envLoaded) return;
  envLoaded = true;
  if (process.env.VERCEL) return;
  try {
    const cwd = process.cwd();
    for (const fileName of [".env.local", ".env"]) {
      const fullPath = import_path.default.join(cwd, fileName);
      if (!import_fs.default.existsSync(fullPath)) continue;
      const lines = import_fs.default.readFileSync(fullPath, "utf8").split(/\r?\n/);
      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) continue;
        const eqIdx = line.indexOf("=");
        if (eqIdx <= 0) continue;
        const key = line.slice(0, eqIdx).trim();
        let val = line.slice(eqIdx + 1).trim();
        if (val.startsWith('"') && val.endsWith('"') || val.startsWith("'") && val.endsWith("'")) {
          val = val.slice(1, -1);
        }
        if (process.env[key] === void 0) {
          process.env[key] = val;
        }
      }
    }
  } catch {
  }
}
var cachedSupabase = null;
function getSupabaseAdmin() {
  ensureEnvLoaded();
  if (cachedSupabase) return cachedSupabase;
  const supabaseUrl = process.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || process.env.SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || process.env.VITE_SUPABASE_PUBLISHABLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || process.env.VITE_SUPABASE_ANON_KEY;
  if (!supabaseUrl || !serviceKey) return null;
  cachedSupabase = (0, import_supabase_js.createClient)(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
  return cachedSupabase;
}
async function getCardCreationAnalytics() {
  const supabase = getSupabaseAdmin();
  const empty = {
    totalCards: 0,
    totalViews: 0,
    handwrittenCards: 0,
    created24h: 0,
    created7d: 0,
    created30d: 0,
    byType: [],
    byOccasion: [],
    dailyLast14: []
  };
  if (!supabase) return empty;
  const { data, error } = await supabase.from("cards").select("card_type, theme_id, occasion, views, created_at").order("created_at", { ascending: false }).limit(5e3);
  if (error || !Array.isArray(data)) return empty;
  const now = Date.now();
  const DAY_MS = 24 * 60 * 60 * 1e3;
  let totalViews = 0;
  let handwrittenCards = 0;
  let created24h = 0;
  let created7d = 0;
  let created30d = 0;
  const typeCounts = /* @__PURE__ */ new Map();
  const occCounts = /* @__PURE__ */ new Map();
  const dailyMap = /* @__PURE__ */ new Map();
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now - i * DAY_MS).toISOString().slice(0, 10);
    dailyMap.set(d, 0);
  }
  for (const row of data) {
    const views = Number(row.views) || 0;
    totalViews += views;
    if (row.theme_id === "doodles" || row.theme_id === "christmas-handwritten" || row.card_type === "doodles") {
      handwrittenCards += 1;
    }
    const typeKey = String(row.card_type || "studio").trim() || "studio";
    typeCounts.set(typeKey, (typeCounts.get(typeKey) || 0) + 1);
    const occKey = String(row.occasion || "other").trim().toLowerCase() || "other";
    occCounts.set(occKey, (occCounts.get(occKey) || 0) + 1);
    const createdMs = Date.parse(String(row.created_at || ""));
    if (Number.isFinite(createdMs)) {
      const age = now - createdMs;
      if (age <= DAY_MS) created24h += 1;
      if (age <= 7 * DAY_MS) created7d += 1;
      if (age <= 30 * DAY_MS) created30d += 1;
      const dayKey = new Date(createdMs).toISOString().slice(0, 10);
      if (dailyMap.has(dayKey)) {
        dailyMap.set(dayKey, (dailyMap.get(dayKey) || 0) + 1);
      }
    }
  }
  const sortDesc = (map) => Array.from(map.entries()).map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count);
  return {
    totalCards: data.length,
    totalViews,
    handwrittenCards,
    created24h,
    created7d,
    created30d,
    byType: sortDesc(typeCounts),
    byOccasion: sortDesc(occCounts).slice(0, 8),
    dailyLast14: Array.from(dailyMap.entries()).map(([date, count]) => ({ date, count }))
  };
}

// src/lib/server/adminSession.ts
var ADMIN_SESSION_COOKIE = "pw_admin_session";
var ADMIN_SESSION_TTL_MS = 8 * 60 * 60 * 1e3;
var ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60;
var LOCKOUT_DURATION_MS = 15 * 60 * 1e3;
var SCRYPT_MAX_MEM = 64 * 1024 * 1024;
var SESSIONS_FILE = import_path2.default.join(import_os.default.tmpdir(), "pw_admin_sessions_v2.json");
var sessions = /* @__PURE__ */ new Map();
var sessionsLoaded = false;
function loadSessionsOnce() {
  if (sessionsLoaded) return;
  sessionsLoaded = true;
  try {
    if (import_fs2.default.existsSync(SESSIONS_FILE)) {
      const raw = import_fs2.default.readFileSync(SESSIONS_FILE, "utf8");
      const parsed = JSON.parse(raw || "{}");
      const now = Date.now();
      for (const [id, sess] of Object.entries(parsed)) {
        const s = sess;
        if (s && typeof s.id === "string" && typeof s.expiresAt === "number" && s.expiresAt > now) {
          sessions.set(id, s);
        }
      }
    }
  } catch {
  }
}
function persistSessions() {
  try {
    const obj = {};
    const now = Date.now();
    for (const [id, s] of sessions.entries()) {
      if (s.expiresAt > now) obj[id] = s;
      else sessions.delete(id);
    }
    import_fs2.default.writeFileSync(SESSIONS_FILE, JSON.stringify(obj), { encoding: "utf8", mode: 384 });
  } catch {
  }
}
async function getAdminSessionById(sessionId) {
  if (!sessionId || typeof sessionId !== "string" || !/^[a-f0-9]{64}$/.test(sessionId)) {
    return null;
  }
  const now = Date.now();
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data, error } = await supabase.from("admin_sessions").select("id, username, role, created_at, expires_at").eq("id", sessionId).maybeSingle();
      if (!error) {
        if (!data) {
          sessions.delete(sessionId);
          return null;
        }
        const expiresAt = Date.parse(String(data.expires_at));
        const createdAt = Date.parse(String(data.created_at));
        if (!Number.isFinite(expiresAt) || expiresAt <= now) {
          await supabase.from("admin_sessions").delete().eq("id", sessionId);
          sessions.delete(sessionId);
          return null;
        }
        const validRoles = ["main_admin", "bellevue_admin", "weddings_admin"];
        if (!validRoles.includes(data.role)) {
          return null;
        }
        const sess = {
          id: String(data.id),
          username: String(data.username),
          role: data.role,
          createdAt: Number.isFinite(createdAt) ? createdAt : now,
          expiresAt
        };
        sessions.set(sess.id, sess);
        return sess;
      }
    } catch {
    }
  }
  loadSessionsOnce();
  const session = sessions.get(sessionId);
  if (!session) return null;
  if (session.expiresAt <= now) {
    sessions.delete(sessionId);
    persistSessions();
    return null;
  }
  return session;
}
async function destroyAdminSession(sessionId) {
  if (!sessionId) return;
  loadSessionsOnce();
  if (sessions.delete(sessionId)) {
    persistSessions();
  }
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      await supabase.from("admin_sessions").delete().eq("id", sessionId);
    } catch {
    }
  }
}
function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader || typeof cookieHeader !== "string") return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const rawVal = part.slice(idx + 1).trim();
    try {
      out[key] = decodeURIComponent(rawVal);
    } catch {
      out[key] = rawVal;
    }
  }
  return out;
}
async function getAdminSessionFromRequest(req) {
  const cookies = parseCookies(req?.headers?.cookie);
  return getAdminSessionById(cookies[ADMIN_SESSION_COOKIE]);
}
function shouldSetSecureCookie(req) {
  const proto = String(req?.headers?.["x-forwarded-proto"] || "").toLowerCase();
  const host = String(req?.headers?.host || "").toLowerCase();
  const isProd = process.env.NODE_ENV === "production" || Boolean(process.env.VERCEL);
  const isLocal = host.includes("localhost") || host.includes("127.0.0.1");
  if (proto === "https" || Boolean(req?.secure)) return true;
  if (isProd && !isLocal) return true;
  return false;
}
function clearAdminSessionCookie(res, req) {
  const parts = [
    `${ADMIN_SESSION_COOKIE}=`,
    "HttpOnly",
    "Path=/",
    "SameSite=Strict",
    "Max-Age=0"
  ];
  if (shouldSetSecureCookie(req)) {
    parts.push("Secure");
  }
  res.setHeader("Set-Cookie", parts.join("; "));
}
function hasAllowedRole(session, allowedRoles) {
  if (!session) return false;
  if (session.role === "main_admin") return true;
  return allowedRoles.includes(session.role);
}

// src/lib/server/weddingAuth.ts
async function clearWeddingSession(req, res) {
  const cookies = parseCookies(req?.headers?.cookie);
  await destroyAdminSession(cookies[ADMIN_SESSION_COOKIE]);
  clearAdminSessionCookie(res, req);
}

// src/lib/server/weddingDb.ts
var import_crypto = __toESM(require("crypto"), 1);

// src/lib/supabase-wedding.ts
var import_fs3 = __toESM(require("fs"), 1);
var import_path3 = __toESM(require("path"), 1);
var import_supabase_js2 = require("@supabase/supabase-js");
var envLoaded2 = false;
function ensureWeddingEnvLoaded() {
  if (envLoaded2) return;
  envLoaded2 = true;
  if (process.env.VERCEL) return;
  try {
    const cwd = process.cwd();
    for (const fileName of [".env.local", ".env"]) {
      const fullPath = import_path3.default.join(cwd, fileName);
      if (!import_fs3.default.existsSync(fullPath)) continue;
      const lines = import_fs3.default.readFileSync(fullPath, "utf8").split(/\r?\n/);
      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || line.startsWith("#")) continue;
        const eqIdx = line.indexOf("=");
        if (eqIdx <= 0) continue;
        const key = line.slice(0, eqIdx).trim();
        let val = line.slice(eqIdx + 1).trim();
        if (val.startsWith('"') && val.endsWith('"') || val.startsWith("'") && val.endsWith("'")) {
          val = val.slice(1, -1);
        }
        if (process.env[key] === void 0) {
          process.env[key] = val;
        }
      }
    }
  } catch {
  }
}
var cachedWeddingSupabase = null;
function getSupabaseWeddingAdmin() {
  ensureWeddingEnvLoaded();
  if (cachedWeddingSupabase) return cachedWeddingSupabase;
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY;
  if (!supabaseUrl || !serviceRoleKey) {
    throw new Error(
      "Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in server environment."
    );
  }
  cachedWeddingSupabase = (0, import_supabase_js2.createClient)(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
  return cachedWeddingSupabase;
}

// src/lib/weddingTypes.ts
var HEX_COLOR_RE = /^#[0-9a-fA-F]{6}$/;
function cleanHexOrEmpty(raw) {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim();
  return HEX_COLOR_RE.test(trimmed) ? trimmed.toUpperCase() : "";
}
function cleanImageUrlClient(raw) {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim().slice(0, 1e3);
  if (!trimmed) return "";
  if (/^\/(?!\/)/.test(trimmed)) return trimmed;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:" || parsed.protocol === "http:") {
      return parsed.toString();
    }
  } catch {
  }
  return "";
}
function normalizeWeddingCustomization(raw) {
  const src = raw && typeof raw === "object" ? raw : {};
  const opacityNum = Number(src.page_bg_opacity);
  const blurNum = Number(src.page_bg_blur);
  const heroStyleRaw = String(src.hero_image_style || "banner");
  const fontRaw = String(src.heading_font || "serif");
  const tintRaw = String(src.page_bg_tint || "none");
  const gallery = Array.isArray(src.gallery_images) ? src.gallery_images.map((u) => cleanImageUrlClient(u)).filter(Boolean).slice(0, 6) : [];
  return {
    page_bg_image_url: cleanImageUrlClient(src.page_bg_image_url),
    page_bg_opacity: Number.isFinite(opacityNum) ? Math.max(10, Math.min(100, Math.round(opacityNum))) : 85,
    page_bg_blur: Number.isFinite(blurNum) ? Math.max(0, Math.min(16, Math.round(blurNum))) : 0,
    page_bg_tint: ["none", "ivory", "dark", "custom"].includes(tintRaw) ? tintRaw : "none",
    page_bg_tint_color: cleanHexOrEmpty(src.page_bg_tint_color) || "#181615",
    hero_image_url: cleanImageUrlClient(src.hero_image_url),
    hero_image_style: ["banner", "arch", "oval", "background"].includes(heroStyleRaw) ? heroStyleRaw : "banner",
    gallery_images: gallery,
    accent_color: cleanHexOrEmpty(src.accent_color),
    card_bg_color: cleanHexOrEmpty(src.card_bg_color),
    heading_color: cleanHexOrEmpty(src.heading_color),
    heading_font: ["serif", "cinzel", "script", "sans"].includes(fontRaw) ? fontRaw : "serif",
    eyebrow_text: typeof src.eyebrow_text === "string" ? src.eyebrow_text.trim().slice(0, 80) : "",
    show_schedule: src.show_schedule !== false,
    show_venue_map: src.show_venue_map !== false,
    show_dress_code: src.show_dress_code !== false,
    show_gallery: src.show_gallery !== false
  };
}
var RESERVED_WEDDING_SLUGS = /* @__PURE__ */ new Set([
  "",
  "about",
  "admin",
  "ads",
  "android-chrome",
  "anniversary-cards",
  "anniversary-wishes",
  "api",
  "apology",
  "apple-touch-icon",
  "assets",
  "baby",
  "baby-cards",
  "birthday-card-generator",
  "birthday-cards",
  "birthday-wishes",
  "blog",
  "c",
  "card",
  "cards",
  "cheer-people",
  "cheerup-a-friend",
  "christmas",
  "christmas-card",
  "christmas-cards",
  "christmas-wish",
  "congratulations-card-generator",
  "congratulations-cards",
  "congratulations-wishes",
  "contact",
  "create",
  "curation",
  "curation-log",
  "doodle",
  "doodles",
  "editorial-policy",
  "faq",
  "father-day",
  "fathers-day",
  "fathersday",
  "favicon",
  "gallery",
  "get-well-cards",
  "get-well-wishes",
  "girlfriend",
  "girlfriend-day",
  "girlfriends-day",
  "good-luck-wishes",
  "google",
  "greeting-card-generator",
  "holiday-cards",
  "index",
  "llms",
  "llms-full",
  "logo",
  "manifest",
  "mother-day",
  "mothers-day",
  "mothers-day-cards",
  "mothersday",
  "new-baby",
  "og-envelope",
  "open",
  "preview-banner",
  "pricing",
  "privacy",
  "privacy-policy",
  "quick",
  "quick-wish",
  "robots",
  "send-wish",
  "site",
  "sitemap",
  "sympathy-cards",
  "sympathy-wishes",
  "templates",
  "terms",
  "terms-of-service",
  "thank-you-cards",
  "thank-you-wishes",
  "v",
  "view",
  "w",
  "wedding",
  "wedding-cards",
  "wedding-invitations",
  "wedding-wishes",
  "weddings",
  "wish",
  "wish-friends",
  "wish-generator",
  "wishes",
  "xmas",
  "404",
  // Retired e-wish seasonal slugs (kept separate so they never shadow e-wish 404s)
  "diwali",
  "easter",
  "halloween",
  "hanukkah",
  "holi",
  "new-year",
  "newyear",
  "ramadan",
  "thanksgiving",
  "valentines",
  "valentines-day"
]);
function autoSlugFromCoupleNames(coupleNames) {
  return (coupleNames || "").toLowerCase().replace(/&/g, "and").replace(/\+/g, "and").replace(/[^a-z0-9]/g, "").slice(0, 64);
}
function sanitizeWeddingSlug(rawSlug) {
  return (rawSlug || "").trim().toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9-]/g, "").replace(/-+/g, "-").replace(/^-+|-+$/g, "").slice(0, 64);
}
function validateWeddingSlug(rawSlug) {
  const slug = sanitizeWeddingSlug(rawSlug);
  if (!slug || slug.length < 3) {
    return {
      valid: false,
      slug,
      error: "Slug must be at least 3 lowercase letters or digits (e.g. johnandanna)."
    };
  }
  if (!/^[a-z0-9][a-z0-9-]{1,62}[a-z0-9]$/.test(slug)) {
    return {
      valid: false,
      slug,
      error: "Slug may only contain lowercase letters, numbers, and interior hyphens."
    };
  }
  if (RESERVED_WEDDING_SLUGS.has(slug)) {
    return {
      valid: false,
      slug,
      error: `The slug "/${slug}" is reserved by PreciousWishes. Choose another couple URL.`
    };
  }
  return { valid: true, slug };
}

// src/lib/server/weddingDb.ts
var ALLOWED_THEMES = /* @__PURE__ */ new Set([
  "kandyan",
  "traditional",
  "western",
  "military",
  "ivory-letterpress",
  "emerald-foil",
  "botanical-linen",
  "editorial-minimal"
]);
var WEDDING_COVER_BUCKET = "wedding-covers";
var MAX_COVER_IMAGE_BYTES = 750 * 1024;
var coverBucketReadyPromise = null;
function normalizeTheme(raw) {
  const val = (raw || "").trim();
  return ALLOWED_THEMES.has(val) ? val : "kandyan";
}
function cleanCoverImageUrl(raw) {
  if (typeof raw !== "string") return "";
  const trimmed = raw.trim().slice(0, 1e3);
  if (!trimmed) return "";
  if (/^\/(?!\/)/.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === "https:") {
      return parsed.toString();
    }
  } catch {
  }
  return "";
}
function getExpectedSupabaseOrigin() {
  const supabaseUrl = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "";
  try {
    return supabaseUrl ? new URL(supabaseUrl).origin : "";
  } catch {
    return "";
  }
}
function validateAllowedCoverUrlForWrite(raw, slug) {
  const cleaned = cleanCoverImageUrl(raw);
  if (!cleaned) return "";
  if (cleaned.startsWith("/assets/weddings/")) {
    return cleaned;
  }
  const expectedOrigin = getExpectedSupabaseOrigin();
  try {
    const parsed = new URL(cleaned);
    const expectedPrefix = `/storage/v1/object/public/${WEDDING_COVER_BUCKET}/${slug}/`;
    if (expectedOrigin && parsed.origin === expectedOrigin && parsed.pathname.startsWith(expectedPrefix)) {
      return cleaned;
    }
  } catch {
  }
  throw new WeddingApiError(
    400,
    "Cover image URL must point to a managed wedding cover asset or uploaded cover photo."
  );
}
function normalizeCoverMode(raw, coverUrl) {
  if (raw === "image" && coverUrl && coverUrl.length > 0) {
    return "image";
  }
  return "pattern";
}
function verifyImageMagicBytes(buffer, mime) {
  if (mime === "image/webp") {
    return buffer.length >= 12 && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP";
  }
  if (mime === "image/jpeg") {
    return buffer.length >= 3 && buffer[0] === 255 && buffer[1] === 216 && buffer[2] === 255;
  }
  if (mime === "image/png") {
    return buffer.length >= 8 && buffer[0] === 137 && buffer[1] === 80 && buffer[2] === 78 && buffer[3] === 71 && buffer[4] === 13 && buffer[5] === 10 && buffer[6] === 26 && buffer[7] === 10;
  }
  if (mime === "image/avif") {
    if (buffer.length < 12 || buffer.toString("ascii", 4, 8) !== "ftyp") return false;
    const brandWindow = buffer.toString("ascii", 8, Math.min(buffer.length, 32));
    return brandWindow.includes("avif") || brandWindow.includes("avis");
  }
  return false;
}
async function ensureWeddingCoverBucket() {
  if (coverBucketReadyPromise) return coverBucketReadyPromise;
  coverBucketReadyPromise = (async () => {
    try {
      const supabase = getSupabaseWeddingAdmin();
      const { data: existing, error: getErr } = await supabase.storage.getBucket(WEDDING_COVER_BUCKET);
      if (existing && !getErr) return;
      const { error: createErr } = await supabase.storage.createBucket(WEDDING_COVER_BUCKET, {
        public: true,
        fileSizeLimit: 2 * 1024 * 1024,
        allowedMimeTypes: ["image/webp", "image/jpeg", "image/png", "image/avif"]
      });
      if (createErr && !/already exists/i.test(createErr.message || "")) {
        throw new WeddingApiError(500, createErr.message || "Failed to prepare wedding cover storage.");
      }
    } catch (err) {
      coverBucketReadyPromise = null;
      throw err;
    }
  })();
  return coverBucketReadyPromise;
}
async function uploadWeddingAssetDataUrl(weddingId, dataUrl, kind = "asset") {
  const supabase = getSupabaseWeddingAdmin();
  const { data: curr, error: currErr } = await supabase.from("weddings").select("slug").eq("id", weddingId).maybeSingle();
  if (currErr) throw new WeddingApiError(500, currErr.message);
  if (!curr) throw new WeddingApiError(404, "Wedding not found.");
  const safeKind = kind.replace(/[^a-z0-9_-]/gi, "").slice(0, 20) || "asset";
  return uploadWeddingCoverDataUrl(curr.slug, dataUrl, safeKind);
}
async function uploadWeddingCoverDataUrl(slug, dataUrl, kindPrefix = "") {
  const match = /^data:(image\/(?:webp|jpeg|jpg|png|avif));base64,([A-Za-z0-9+/=\s]+)$/i.exec(
    (dataUrl || "").trim()
  );
  if (!match) {
    throw new WeddingApiError(
      400,
      "Invalid cover image encoding. Please upload a JPG, PNG, WebP, or AVIF image."
    );
  }
  const rawMime = match[1].toLowerCase();
  const mime = rawMime === "image/jpg" ? "image/jpeg" : rawMime;
  const extMap = {
    "image/webp": "webp",
    "image/jpeg": "jpg",
    "image/png": "png",
    "image/avif": "avif"
  };
  const ext = extMap[mime] || "webp";
  const buffer = Buffer.from(match[2].replace(/\s+/g, ""), "base64");
  if (!buffer.length || buffer.length > MAX_COVER_IMAGE_BYTES) {
    throw new WeddingApiError(
      400,
      "Cover image exceeds optimized 750 KB budget. Please re-select the photo to auto-optimize."
    );
  }
  if (!verifyImageMagicBytes(buffer, mime)) {
    throw new WeddingApiError(
      400,
      "Uploaded cover bytes do not match the declared image format."
    );
  }
  await ensureWeddingCoverBucket();
  const supabase = getSupabaseWeddingAdmin();
  const suffix = kindPrefix ? `${kindPrefix}-` : "";
  const filePath = `${slug}/${slug}-${suffix}${import_crypto.default.randomBytes(4).toString("hex")}.${ext}`;
  const { error: upErr } = await supabase.storage.from(WEDDING_COVER_BUCKET).upload(filePath, buffer, {
    contentType: mime,
    cacheControl: "31536000",
    upsert: true
  });
  if (upErr) {
    throw new WeddingApiError(500, upErr.message || "Failed to store optimized wedding cover.");
  }
  const { data } = supabase.storage.from(WEDDING_COVER_BUCKET).getPublicUrl(filePath);
  if (!data?.publicUrl) {
    throw new WeddingApiError(500, "Could not resolve public URL for wedding cover image.");
  }
  return data.publicUrl;
}
async function deleteManagedCoverByUrl(coverUrl, expectedSlug) {
  if (!coverUrl) return;
  try {
    const parsed = new URL(coverUrl);
    const expectedOrigin = getExpectedSupabaseOrigin();
    if (expectedOrigin && parsed.origin !== expectedOrigin) {
      return;
    }
    const marker = `/storage/v1/object/public/${WEDDING_COVER_BUCKET}/`;
    const idx = parsed.pathname.indexOf(marker);
    if (idx < 0) return;
    const objectPath = decodeURIComponent(parsed.pathname.slice(idx + marker.length) || "");
    if (!objectPath) return;
    if (expectedSlug && !objectPath.startsWith(`${expectedSlug}/`)) {
      return;
    }
    const supabase = getSupabaseWeddingAdmin();
    await supabase.storage.from(WEDDING_COVER_BUCKET).remove([objectPath]);
  } catch {
  }
}
function cleanText(val, maxLen = 400) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}
function normalizeSchedule(raw) {
  if (!Array.isArray(raw)) return [];
  return raw.map((item) => ({
    time: cleanText(item?.time, 40),
    title: cleanText(item?.title, 120),
    description: cleanText(item?.description, 320)
  })).filter((item) => item.time || item.title);
}
var WeddingApiError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
async function listWeddingsWithStats() {
  const supabase = getSupabaseWeddingAdmin();
  const { data: weddings, error: weddingErr } = await supabase.from("weddings").select("*").order("created_at", { ascending: false });
  if (weddingErr) {
    throw new WeddingApiError(500, weddingErr.message || "Failed to load weddings.");
  }
  const rows = weddings || [];
  if (rows.length === 0) return [];
  const weddingIds = rows.map((r) => r.id);
  const { data: guestRows, error: guestErr } = await supabase.from("wedding_guests").select("wedding_id, seat_count, rsvp_status, attending_count").in("wedding_id", weddingIds);
  if (guestErr) {
    throw new WeddingApiError(500, guestErr.message || "Failed to load RSVP statistics.");
  }
  const statsMap = /* @__PURE__ */ new Map();
  for (const w of rows) {
    statsMap.set(w.id, {
      totalGuests: 0,
      totalReservedSeats: 0,
      attendingParties: 0,
      attendingHeads: 0,
      declinedParties: 0,
      pendingParties: 0
    });
  }
  for (const g of guestRows || []) {
    const s = statsMap.get(g.wedding_id);
    if (!s) continue;
    s.totalGuests += 1;
    s.totalReservedSeats += Number(g.seat_count) || 0;
    if (g.rsvp_status === "attending") {
      s.attendingParties += 1;
      s.attendingHeads += Number(g.attending_count) || 0;
    } else if (g.rsvp_status === "declined") {
      s.declinedParties += 1;
    } else {
      s.pendingParties += 1;
    }
  }
  return rows.map((w) => {
    const cleanCoverUrl = cleanCoverImageUrl(w.cover_image_url);
    return {
      ...w,
      schedule: Array.isArray(w.schedule) ? w.schedule : [],
      design_theme: normalizeTheme(w.design_theme),
      cover_mode: normalizeCoverMode(w.cover_mode, cleanCoverUrl),
      cover_image_url: cleanCoverUrl,
      customization: normalizeWeddingCustomization(w.customization),
      stats: statsMap.get(w.id)
    };
  });
}
async function getWeddingExportData(weddingId) {
  const supabase = getSupabaseWeddingAdmin();
  const { data: wedding, error: wErr } = await supabase.from("weddings").select("*").eq("id", weddingId).maybeSingle();
  if (wErr) throw new WeddingApiError(500, wErr.message);
  if (!wedding) throw new WeddingApiError(404, "Wedding not found.");
  const { data: guests, error: gErr } = await supabase.from("wedding_guests").select("*").eq("wedding_id", weddingId).order("table_number", { ascending: true }).order("full_name", { ascending: true });
  if (gErr) throw new WeddingApiError(500, gErr.message);
  const rawWedding = wedding;
  const cleanCoverUrl = cleanCoverImageUrl(rawWedding.cover_image_url);
  return {
    wedding: {
      ...rawWedding,
      design_theme: normalizeTheme(rawWedding.design_theme),
      cover_mode: normalizeCoverMode(rawWedding.cover_mode, cleanCoverUrl),
      cover_image_url: cleanCoverUrl
    },
    guests: guests || []
  };
}
async function createWeddingWithGuests(input) {
  const coupleNames = cleanText(input.couple_names, 140);
  if (!coupleNames) {
    throw new WeddingApiError(400, "Couple names are required.");
  }
  const candidateSlug = input.slug?.trim() || autoSlugFromCoupleNames(coupleNames);
  const slugCheck = validateWeddingSlug(candidateSlug);
  if (!slugCheck.valid) {
    throw new WeddingApiError(400, slugCheck.error || "Invalid couple URL slug.");
  }
  const supabase = getSupabaseWeddingAdmin();
  const { data: existing, error: existErr } = await supabase.from("weddings").select("id").eq("slug", slugCheck.slug).maybeSingle();
  if (existErr) throw new WeddingApiError(500, existErr.message);
  if (existing) {
    throw new WeddingApiError(
      409,
      `The link "/${slugCheck.slug}" is already taken. Choose another slug.`
    );
  }
  const sanitizedGuests = (Array.isArray(input.guests) ? input.guests : []).map((g) => ({
    full_name: cleanText(g.full_name, 140),
    table_number: cleanText(String(g.table_number ?? ""), 40) || "TBA",
    seat_count: Math.max(1, Math.min(30, Math.floor(Number(g.seat_count) || 1))),
    guest_group: cleanText(g.guest_group, 80)
  })).filter((g) => g.full_name.length > 0);
  const schedule = normalizeSchedule(input.schedule);
  const designTheme = normalizeTheme(input.design_theme);
  let uploadedCoverUrl = "";
  let finalCoverUrl = input.cover_mode === "image" ? validateAllowedCoverUrlForWrite(input.cover_image_url, slugCheck.slug) : "";
  if (input.cover_mode === "image" && input.cover_image_data) {
    uploadedCoverUrl = await uploadWeddingCoverDataUrl(slugCheck.slug, input.cover_image_data);
    finalCoverUrl = uploadedCoverUrl;
  }
  const finalCoverMode = normalizeCoverMode(input.cover_mode, finalCoverUrl);
  if (finalCoverMode === "pattern") {
    finalCoverUrl = "";
  }
  const { data: createdWedding, error: insertErr } = await supabase.from("weddings").insert({
    slug: slugCheck.slug,
    couple_names: coupleNames,
    event_date: cleanText(input.event_date, 120),
    event_time: cleanText(input.event_time, 80),
    venue_name: cleanText(input.venue_name, 160),
    venue_address: cleanText(input.venue_address, 300),
    venue_map_url: cleanText(input.venue_map_url, 600),
    dress_code: cleanText(input.dress_code, 140),
    welcome_message: cleanText(input.welcome_message, 1200),
    schedule,
    design_theme: designTheme,
    cover_mode: finalCoverMode,
    cover_image_url: finalCoverUrl,
    dietary_enabled: input.dietary_enabled !== false,
    is_active: true
  }).select("*").single();
  if (insertErr || !createdWedding) {
    if (uploadedCoverUrl) {
      await deleteManagedCoverByUrl(uploadedCoverUrl);
    }
    throw new WeddingApiError(500, insertErr?.message || "Failed to create wedding record.");
  }
  const weddingRecord = createdWedding;
  if (sanitizedGuests.length > 0) {
    const chunkSize = 400;
    try {
      for (let i = 0; i < sanitizedGuests.length; i += chunkSize) {
        const batch = sanitizedGuests.slice(i, i + chunkSize).map((g) => ({
          wedding_id: weddingRecord.id,
          full_name: g.full_name,
          table_number: g.table_number,
          seat_count: g.seat_count,
          guest_group: g.guest_group,
          rsvp_status: "pending",
          attending_count: 0
        }));
        const { error: guestInsertErr } = await supabase.from("wedding_guests").insert(batch);
        if (guestInsertErr) {
          throw guestInsertErr;
        }
      }
    } catch (err) {
      await supabase.from("weddings").delete().eq("id", weddingRecord.id);
      if (uploadedCoverUrl) {
        await deleteManagedCoverByUrl(uploadedCoverUrl);
      }
      throw new WeddingApiError(500, err?.message || "Failed to import guest list.");
    }
  }
  const totalSeats = sanitizedGuests.reduce((sum, g) => sum + g.seat_count, 0);
  return {
    ...weddingRecord,
    schedule,
    design_theme: designTheme,
    cover_mode: finalCoverMode,
    cover_image_url: finalCoverUrl,
    stats: {
      totalGuests: sanitizedGuests.length,
      totalReservedSeats: totalSeats,
      attendingParties: 0,
      attendingHeads: 0,
      declinedParties: 0,
      pendingParties: sanitizedGuests.length
    }
  };
}
async function updateWeddingAdmin(weddingId, updates) {
  const supabase = getSupabaseWeddingAdmin();
  const touchesCover = updates.cover_mode !== void 0 || updates.cover_image_url !== void 0 || updates.cover_image_data !== void 0;
  const touchesCustomization = updates.customization !== void 0;
  let existingRow = null;
  if (touchesCover || touchesCustomization) {
    const { data: curr, error: currErr } = await supabase.from("weddings").select("slug, cover_mode, cover_image_url").eq("id", weddingId).maybeSingle();
    if (currErr) throw new WeddingApiError(500, currErr.message);
    if (!curr) throw new WeddingApiError(404, "Wedding not found.");
    existingRow = curr;
  }
  const payload = {};
  if (typeof updates.is_active === "boolean") {
    payload.is_active = updates.is_active;
  }
  if (typeof updates.dietary_enabled === "boolean") {
    payload.dietary_enabled = updates.dietary_enabled;
  }
  if (updates.design_theme) {
    payload.design_theme = normalizeTheme(updates.design_theme);
  }
  if (typeof updates.couple_names === "string") {
    const cleaned = cleanText(updates.couple_names, 140);
    if (cleaned) payload.couple_names = cleaned;
  }
  if (typeof updates.event_date === "string") {
    payload.event_date = cleanText(updates.event_date, 120);
  }
  if (typeof updates.event_time === "string") {
    payload.event_time = cleanText(updates.event_time, 80);
  }
  if (typeof updates.venue_name === "string") {
    payload.venue_name = cleanText(updates.venue_name, 160);
  }
  if (typeof updates.venue_address === "string") {
    payload.venue_address = cleanText(updates.venue_address, 300);
  }
  if (typeof updates.venue_map_url === "string") {
    payload.venue_map_url = cleanText(updates.venue_map_url, 600);
  }
  if (typeof updates.dress_code === "string") {
    payload.dress_code = cleanText(updates.dress_code, 140);
  }
  if (typeof updates.welcome_message === "string") {
    payload.welcome_message = cleanText(updates.welcome_message, 1200);
  }
  if (touchesCustomization && existingRow) {
    const normalized = normalizeWeddingCustomization(updates.customization);
    const safePageBg = normalized.page_bg_image_url ? validateAllowedCoverUrlForWrite(normalized.page_bg_image_url, existingRow.slug) : "";
    const safeHero = normalized.hero_image_url ? validateAllowedCoverUrlForWrite(normalized.hero_image_url, existingRow.slug) : "";
    const safeGallery = (normalized.gallery_images || []).map(
      (u) => validateAllowedCoverUrlForWrite(u, existingRow.slug)
    );
    payload.customization = {
      ...normalized,
      page_bg_image_url: safePageBg,
      hero_image_url: safeHero,
      gallery_images: safeGallery.filter(Boolean).slice(0, 6)
    };
  }
  let newUploadedUrl = "";
  let previousManagedUrlToDelete = "";
  if (touchesCover && existingRow) {
    if (updates.cover_mode === "pattern") {
      payload.cover_mode = "pattern";
      payload.cover_image_url = "";
      if (existingRow.cover_image_url) {
        previousManagedUrlToDelete = existingRow.cover_image_url;
      }
    } else if (updates.cover_image_data) {
      newUploadedUrl = await uploadWeddingCoverDataUrl(existingRow.slug, updates.cover_image_data);
      payload.cover_mode = "image";
      payload.cover_image_url = newUploadedUrl;
      if (existingRow.cover_image_url && existingRow.cover_image_url !== newUploadedUrl) {
        previousManagedUrlToDelete = existingRow.cover_image_url;
      }
    } else if (updates.cover_image_url !== void 0) {
      const cleanUrl = validateAllowedCoverUrlForWrite(updates.cover_image_url, existingRow.slug);
      payload.cover_image_url = cleanUrl;
      payload.cover_mode = normalizeCoverMode(updates.cover_mode || "image", cleanUrl);
      if (existingRow.cover_image_url && existingRow.cover_image_url !== cleanUrl) {
        previousManagedUrlToDelete = existingRow.cover_image_url;
      }
    } else if (updates.cover_mode === "image") {
      const preservedUrl = cleanCoverImageUrl(existingRow.cover_image_url);
      if (!preservedUrl) {
        throw new WeddingApiError(
          400,
          "Please upload a cover image before switching cover mode to image."
        );
      }
      payload.cover_mode = "image";
      payload.cover_image_url = preservedUrl;
    }
  }
  if (Object.keys(payload).length === 0) {
    throw new WeddingApiError(400, "No valid update fields provided.");
  }
  const { data, error } = await supabase.from("weddings").update(payload).eq("id", weddingId).select("*").maybeSingle();
  if (error) {
    if (newUploadedUrl) {
      await deleteManagedCoverByUrl(newUploadedUrl, existingRow?.slug);
    }
    throw new WeddingApiError(500, error.message);
  }
  if (!data) {
    if (newUploadedUrl) {
      await deleteManagedCoverByUrl(newUploadedUrl, existingRow?.slug);
    }
    throw new WeddingApiError(404, "Wedding not found.");
  }
  if (previousManagedUrlToDelete) {
    await deleteManagedCoverByUrl(previousManagedUrlToDelete, existingRow?.slug);
  }
  const record = data;
  const normalizedUrl = cleanCoverImageUrl(record.cover_image_url);
  return {
    ...record,
    design_theme: normalizeTheme(record.design_theme),
    cover_mode: normalizeCoverMode(record.cover_mode, normalizedUrl),
    cover_image_url: normalizedUrl,
    customization: normalizeWeddingCustomization(record.customization)
  };
}
async function deleteWeddingAdmin(weddingId) {
  const supabase = getSupabaseWeddingAdmin();
  const { data: existing } = await supabase.from("weddings").select("slug, cover_image_url").eq("id", weddingId).maybeSingle();
  const { error } = await supabase.from("weddings").delete().eq("id", weddingId);
  if (error) throw new WeddingApiError(500, error.message);
  if (existing?.cover_image_url) {
    await deleteManagedCoverByUrl(existing.cover_image_url, existing.slug);
  }
}

// src/lib/server/weddingApiHandlers.ts
function parseBody(req) {
  if (!req?.body) return {};
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return typeof req.body === "object" ? req.body : {};
}
function getQueryParam(req, key) {
  const fromQuery = req?.query?.[key];
  if (typeof fromQuery === "string") return fromQuery;
  if (Array.isArray(fromQuery) && typeof fromQuery[0] === "string") return fromQuery[0];
  try {
    const rawUrl = req?.originalUrl || req?.url || "";
    const qIdx = rawUrl.indexOf("?");
    if (qIdx >= 0) {
      return new URLSearchParams(rawUrl.slice(qIdx)).get(key) || "";
    }
  } catch {
  }
  return "";
}
function setNoStoreJsonHeaders(res) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store, max-age=0");
}
function handleError(res, err) {
  if (err instanceof WeddingApiError) {
    return res.status(err.status).json({ error: err.message });
  }
  console.error("[Weddings API Error]:", err);
  return res.status(500).json({ error: err?.message || "Internal server error." });
}
async function handleWeddingAdminLogin(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  return res.status(410).json({ error: "Use POST /api/admin/login." });
}
async function handleWeddingAdminMe(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  const session = await getAdminSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ authenticated: false, error: "Unauthorized" });
  }
  if (!hasAllowedRole(session, ["weddings_admin"])) {
    return res.status(403).json({ authenticated: false, error: "Forbidden" });
  }
  return res.status(200).json({
    authenticated: true,
    role: session.role,
    username: session.username
  });
}
async function handleWeddingAdminLogout(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  await clearWeddingSession(req, res);
  return res.status(200).json({ success: true });
}
async function handleWeddingAdminWeddings(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  const session = await getAdminSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized: Wedding admin session required." });
  }
  if (!hasAllowedRole(session, ["weddings_admin"])) {
    return res.status(403).json({ error: "Forbidden: Insufficient permissions." });
  }
  try {
    if (req.method === "GET") {
      const weddingId = getQueryParam(req, "weddingId");
      if (weddingId) {
        const exportData = await getWeddingExportData(weddingId);
        return res.status(200).json(exportData);
      }
      const weddings = await listWeddingsWithStats();
      return res.status(200).json({ weddings });
    }
    if (req.method === "POST") {
      const body = parseBody(req);
      const wedding = await createWeddingWithGuests({
        slug: body.slug,
        couple_names: body.couple_names,
        event_date: body.event_date,
        event_time: body.event_time,
        venue_name: body.venue_name,
        venue_address: body.venue_address,
        venue_map_url: body.venue_map_url,
        dress_code: body.dress_code,
        welcome_message: body.welcome_message,
        schedule: body.schedule,
        design_theme: body.design_theme,
        cover_mode: body.cover_mode,
        cover_image_url: body.cover_image_url,
        cover_image_data: body.cover_image_data,
        dietary_enabled: body.dietary_enabled,
        guests: body.guests
      });
      return res.status(201).json({ wedding });
    }
    if (req.method === "PATCH") {
      const body = parseBody(req);
      const weddingId = cleanId(body.id || getQueryParam(req, "weddingId"));
      if (!weddingId) return res.status(400).json({ error: "Wedding ID is required." });
      const wedding = await updateWeddingAdmin(weddingId, {
        is_active: body.is_active,
        dietary_enabled: body.dietary_enabled,
        design_theme: body.design_theme,
        cover_mode: body.cover_mode,
        cover_image_url: body.cover_image_url,
        cover_image_data: body.cover_image_data,
        couple_names: body.couple_names,
        event_date: body.event_date,
        event_time: body.event_time,
        venue_name: body.venue_name,
        venue_address: body.venue_address,
        venue_map_url: body.venue_map_url,
        dress_code: body.dress_code,
        welcome_message: body.welcome_message,
        customization: body.customization
      });
      return res.status(200).json({ wedding });
    }
    if (req.method === "DELETE") {
      const body = parseBody(req);
      const weddingId = cleanId(getQueryParam(req, "weddingId") || body.id);
      if (!weddingId) return res.status(400).json({ error: "Wedding ID is required." });
      await deleteWeddingAdmin(weddingId);
      return res.status(200).json({ success: true });
    }
    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    return handleError(res, err);
  }
}
function cleanId(val) {
  return typeof val === "string" ? val.trim() : "";
}
async function handleWeddingUploadImage(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const session = await getAdminSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized: Wedding admin session required." });
  }
  if (!hasAllowedRole(session, ["weddings_admin"])) {
    return res.status(403).json({ error: "Forbidden: Insufficient permissions." });
  }
  try {
    const body = parseBody(req);
    const weddingId = cleanId(body.weddingId || body.id);
    const imageData = typeof body.imageData === "string" ? body.imageData : "";
    const kind = typeof body.kind === "string" ? body.kind : "asset";
    if (!weddingId || !imageData) {
      return res.status(400).json({ error: "weddingId and imageData are required." });
    }
    const url = await uploadWeddingAssetDataUrl(weddingId, imageData, kind);
    return res.status(200).json({ url });
  } catch (err) {
    return handleError(res, err);
  }
}
async function handleCardAnalytics(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  const session = await getAdminSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized: Admin session required." });
  }
  if (session.role !== "main_admin") {
    return res.status(403).json({ error: "Forbidden: Main admin access required for analytics." });
  }
  try {
    const analytics = await getCardCreationAnalytics();
    return res.status(200).json({ analytics });
  } catch (err) {
    return handleError(res, err);
  }
}
async function handleWeddingAdminUnified(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  const action = getQueryParam(req, "action").trim().toLowerCase();
  if (action === "login") return handleWeddingAdminLogin(req, res);
  if (action === "me") return handleWeddingAdminMe(req, res);
  if (action === "logout") return handleWeddingAdminLogout(req, res);
  if (action === "upload-image") return handleWeddingUploadImage(req, res);
  if (action === "card-analytics") return handleCardAnalytics(req, res);
  if (!action || action === "weddings") return handleWeddingAdminWeddings(req, res);
  return res.status(400).json({ error: "Unknown wedding admin action." });
}

// api/_src/weddings/admin.ts
var admin_default = handleWeddingAdminUnified;
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
