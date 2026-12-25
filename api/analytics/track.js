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

// api/_src/analytics/track.ts
var track_exports = {};
__export(track_exports, {
  default: () => handler
});
module.exports = __toCommonJS(track_exports);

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

// src/lib/server/weddingAuth.ts
var import_crypto = __toESM(require("crypto"), 1);

// src/lib/supabase-wedding.ts
var import_fs2 = __toESM(require("fs"), 1);
var import_path2 = __toESM(require("path"), 1);
var import_supabase_js2 = require("@supabase/supabase-js");
var envLoaded2 = false;
function ensureWeddingEnvLoaded() {
  if (envLoaded2) return;
  envLoaded2 = true;
  if (process.env.VERCEL) return;
  try {
    const cwd = process.cwd();
    for (const fileName of [".env.local", ".env"]) {
      const fullPath = import_path2.default.join(cwd, fileName);
      if (!import_fs2.default.existsSync(fullPath)) continue;
      const lines = import_fs2.default.readFileSync(fullPath, "utf8").split(/\r?\n/);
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

// src/lib/server/weddingAuth.ts
var WEDDING_SESSION_COOKIE = "pw_wedding_session";
var SESSION_TTL_SECONDS = 60 * 60 * 12;
function getSigningSecret() {
  ensureWeddingEnvLoaded();
  const secret = process.env.WEDDING_SESSION_SECRET || process.env.SUPABASE_JWT_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || process.env.WEDDING_ADMIN_PASSWORD || "";
  if (!secret) {
    throw new Error("Missing server signing secret for wedding admin session.");
  }
  return secret;
}
function safeEqualText(a, b) {
  const digestA = import_crypto.default.createHash("sha256").update(a, "utf8").digest();
  const digestB = import_crypto.default.createHash("sha256").update(b, "utf8").digest();
  return import_crypto.default.timingSafeEqual(digestA, digestB);
}
function verifyWeddingSessionToken(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 2) return null;
  const [encodedPayload, sig] = parts;
  if (!encodedPayload || !sig) return null;
  try {
    const expectedSig = import_crypto.default.createHmac("sha256", getSigningSecret()).update(encodedPayload, "utf8").digest("base64url");
    if (!safeEqualText(sig, expectedSig)) return null;
    const decoded = JSON.parse(Buffer.from(encodedPayload, "base64url").toString("utf8"));
    if (!decoded || decoded.role !== "weddings" || typeof decoded.exp !== "number") {
      return null;
    }
    const nowSec = Math.floor(Date.now() / 1e3);
    if (decoded.exp <= nowSec) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}
function parseCookieHeader(cookieHeader) {
  const map = {};
  if (!cookieHeader) return map;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      map[key] = decodeURIComponent(val);
    } catch {
      map[key] = val;
    }
  }
  return map;
}
function getWeddingSessionFromRequest(req) {
  const cookies = parseCookieHeader(req?.headers?.cookie);
  return verifyWeddingSessionToken(cookies[WEDDING_SESSION_COOKIE]);
}

// api/_src/analytics/track.ts
var ALLOWED_EVENTS = /* @__PURE__ */ new Set([
  "pageview",
  "card_created",
  "card_shared",
  "card_opened",
  "return_card_clicked",
  "weddings_whatsapp_clicked"
]);
var ALLOWED_DEVICES = /* @__PURE__ */ new Set(["mobile", "desktop", "tablet"]);
function sanitizePath(raw) {
  if (typeof raw !== "string") return "/";
  const noQuery = raw.split("?")[0].split("#")[0].trim() || "/";
  const prefixed = noQuery.startsWith("/") ? noQuery : `/${noQuery}`;
  if (/^\/(c|v|w|card|view|open)\/[^/]+/i.test(prefixed)) {
    return prefixed.replace(/^\/([^/]+)\/.+$/, "/$1/[card]");
  }
  return prefixed.slice(0, 120);
}
function sanitizeReferrer(raw) {
  if (typeof raw !== "string" || !raw.trim()) return "Direct";
  const trimmed = raw.trim().slice(0, 80);
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      return new URL(trimmed).hostname.replace(/^www\./i, "").slice(0, 60) || "Direct";
    } catch {
      return "Direct";
    }
  }
  return trimmed.replace(/^www\./i, "").slice(0, 60) || "Direct";
}
async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method === "POST") {
    try {
      const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
      const eventType = String(body.eventType || "pageview").trim().toLowerCase();
      if (!ALLOWED_EVENTS.has(eventType)) {
        return res.status(200).json({ ok: true, ignored: true });
      }
      const rawDevice = String(body.device || "desktop").trim().toLowerCase();
      const device = ALLOWED_DEVICES.has(rawDevice) ? rawDevice : "desktop";
      const path3 = sanitizePath(body.path);
      const referrer = sanitizeReferrer(body.referrer);
      const channel = typeof body.channel === "string" ? body.channel.trim().toLowerCase().slice(0, 32) : eventType === "card_shared" ? referrer.toLowerCase().slice(0, 32) : "";
      const supabase = getSupabaseAdmin();
      if (supabase) {
        await supabase.from("analytics_events").insert({
          event_type: eventType,
          path: path3,
          referrer,
          device,
          channel
        });
      }
      return res.status(200).json({ ok: true });
    } catch {
      return res.status(200).json({ ok: false });
    }
  }
  if (req.method === "GET") {
    const session = getWeddingSessionFromRequest(req);
    if (!session) {
      return res.status(401).json({ error: "Unauthorized: Admin session required to view analytics." });
    }
    try {
      const supabase = getSupabaseAdmin();
      const cards = await getCardCreationAnalytics();
      const now = Date.now();
      const DAY_MS = 24 * 60 * 60 * 1e3;
      const dailyMap = /* @__PURE__ */ new Map();
      for (let i = 13; i >= 0; i--) {
        const d = new Date(now - i * DAY_MS).toISOString().slice(0, 10);
        dailyMap.set(d, { date: d, visitors: 0, created: 0, shared: 0 });
      }
      for (const c of cards.dailyLast14) {
        const entry = dailyMap.get(c.date);
        if (entry) entry.created = c.count;
      }
      let totalPageViews = 0;
      let visitors24h = 0;
      let visitors7d = 0;
      let visitors30d = 0;
      let cardsShared = 0;
      let cardsOpenedEvents = 0;
      const devices = { mobile: 0, desktop: 0, tablet: 0 };
      const pageCounts = /* @__PURE__ */ new Map();
      const refCounts = /* @__PURE__ */ new Map();
      const channelCounts = /* @__PURE__ */ new Map();
      if (supabase) {
        const sinceIso = new Date(now - 30 * DAY_MS).toISOString();
        const { data: events, error } = await supabase.from("analytics_events").select("event_type, path, referrer, device, channel, created_at").gte("created_at", sinceIso).order("created_at", { ascending: false }).limit(5e3);
        if (!error && Array.isArray(events)) {
          for (const ev of events) {
            const type = String(ev.event_type || "");
            const createdMs = Date.parse(String(ev.created_at || ""));
            const age = Number.isFinite(createdMs) ? now - createdMs : Infinity;
            const dayKey = Number.isFinite(createdMs) ? new Date(createdMs).toISOString().slice(0, 10) : "";
            const dayEntry = dailyMap.get(dayKey);
            if (type === "pageview") {
              totalPageViews += 1;
              if (age <= DAY_MS) visitors24h += 1;
              if (age <= 7 * DAY_MS) visitors7d += 1;
              if (age <= 30 * DAY_MS) visitors30d += 1;
              const dev = String(ev.device || "desktop");
              if (dev === "mobile") devices.mobile += 1;
              else if (dev === "tablet") devices.tablet += 1;
              else devices.desktop += 1;
              const p = sanitizePath(ev.path);
              pageCounts.set(p, (pageCounts.get(p) || 0) + 1);
              const r = sanitizeReferrer(ev.referrer);
              refCounts.set(r, (refCounts.get(r) || 0) + 1);
              if (dayEntry) dayEntry.visitors += 1;
            } else if (type === "card_shared") {
              cardsShared += 1;
              const ch = String(ev.channel || "link").trim() || "link";
              channelCounts.set(ch, (channelCounts.get(ch) || 0) + 1);
              if (dayEntry) dayEntry.shared += 1;
            } else if (type === "card_opened") {
              cardsOpenedEvents += 1;
            }
          }
        }
      }
      const sortTop = (map, limit = 8) => Array.from(map.entries()).map(([label, count]) => ({ label, count })).sort((a, b) => b.count - a.count).slice(0, limit);
      return res.status(200).json({
        generatedAt: (/* @__PURE__ */ new Date()).toISOString(),
        visitors: {
          last30d: totalPageViews,
          last24h: visitors24h,
          last7d: visitors7d,
          totalTracked: visitors30d
        },
        cards,
        sharing: {
          totalShared: cardsShared,
          totalOpens: Math.max(cards.totalViews, cardsOpenedEvents),
          channels: sortTop(channelCounts, 6)
        },
        devices,
        topPages: sortTop(pageCounts, 8),
        referrers: sortTop(refCounts, 8),
        dailyTrend: Array.from(dailyMap.values())
      });
    } catch (err) {
      return res.status(500).json({ error: err?.message || "Failed to compute analytics." });
    }
  }
  return res.status(405).json({ error: "Method not allowed" });
}
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
