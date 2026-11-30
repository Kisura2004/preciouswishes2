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

// api/_src/weddings/by-slug.ts
var by_slug_exports = {};
__export(by_slug_exports, {
  default: () => by_slug_default
});
module.exports = __toCommonJS(by_slug_exports);

// src/lib/supabase-wedding.ts
var import_fs = __toESM(require("fs"), 1);
var import_path = __toESM(require("path"), 1);
var import_supabase_js = require("@supabase/supabase-js");
var envLoaded = false;
function ensureWeddingEnvLoaded() {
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
  cachedWeddingSupabase = (0, import_supabase_js.createClient)(supabaseUrl, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false }
  });
  return cachedWeddingSupabase;
}

// src/lib/server/weddingAuth.ts
var SESSION_TTL_SECONDS = 60 * 60 * 12;

// src/lib/weddingTypes.ts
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
  "ivory-letterpress",
  "emerald-foil",
  "botanical-linen",
  "editorial-minimal"
]);
function normalizeTheme(raw) {
  const val = (raw || "").trim();
  return ALLOWED_THEMES.has(val) ? val : "ivory-letterpress";
}
function cleanText(val, maxLen = 400) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}
var WeddingApiError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};
async function getWeddingLookupBySlug(rawSlug) {
  const slugCheck = validateWeddingSlug(rawSlug);
  if (!slugCheck.valid) return { status: "not_found" };
  const supabase = getSupabaseWeddingAdmin();
  const { data, error } = await supabase.from("weddings").select(
    "id, slug, couple_names, event_date, event_time, venue_name, venue_address, venue_map_url, dress_code, welcome_message, schedule, design_theme, is_active, created_at"
  ).eq("slug", slugCheck.slug).maybeSingle();
  if (error) {
    throw new WeddingApiError(500, error.message);
  }
  if (!data) return { status: "not_found" };
  if (!data.is_active) {
    return {
      status: "paused",
      couple_names: cleanText(data.couple_names, 140)
    };
  }
  return {
    status: "found",
    wedding: {
      ...data,
      schedule: Array.isArray(data.schedule) ? data.schedule : [],
      design_theme: normalizeTheme(data.design_theme)
    }
  };
}

// src/lib/server/weddingApiHandlers.ts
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
async function handlePublicWeddingBySlug(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  try {
    const slug = getQueryParam(req, "slug");
    if (!slug) {
      return res.status(400).json({ error: "Slug is required." });
    }
    const lookup = await getWeddingLookupBySlug(slug);
    if (lookup.status === "paused") {
      return res.status(403).json({
        status: "paused",
        couple_names: lookup.couple_names,
        error: "This wedding invitation is currently paused or private."
      });
    }
    if (lookup.status === "not_found") {
      return res.status(404).json({ status: "not_found", error: "Wedding invitation not found." });
    }
    return res.status(200).json({ wedding: lookup.wedding });
  } catch (err) {
    return handleError(res, err);
  }
}

// api/_src/weddings/by-slug.ts
var by_slug_default = handlePublicWeddingBySlug;
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
