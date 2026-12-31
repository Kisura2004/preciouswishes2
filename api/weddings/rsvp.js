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

// api/_src/weddings/rsvp.ts
var rsvp_exports = {};
__export(rsvp_exports, {
  default: () => rsvp_default
});
module.exports = __toCommonJS(rsvp_exports);

// src/lib/server/adminSession.ts
var import_os = __toESM(require("os"), 1);
var import_path = __toESM(require("path"), 1);

// src/lib/server/cardDb.ts
var import_supabase_js = require("@supabase/supabase-js");

// src/lib/server/adminSession.ts
var ADMIN_SESSION_TTL_MS = 8 * 60 * 60 * 1e3;
var ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60;
var LOCKOUT_DURATION_MS = 15 * 60 * 1e3;
var SCRYPT_MAX_MEM = 64 * 1024 * 1024;
var SESSIONS_FILE = import_path.default.join(import_os.default.tmpdir(), "pw_admin_sessions_v2.json");

// src/lib/supabase-wedding.ts
var import_fs = __toESM(require("fs"), 1);
var import_path2 = __toESM(require("path"), 1);
var import_supabase_js2 = require("@supabase/supabase-js");
var envLoaded = false;
function ensureWeddingEnvLoaded() {
  if (envLoaded) return;
  envLoaded = true;
  if (process.env.VERCEL) return;
  try {
    const cwd = process.cwd();
    for (const fileName of [".env.local", ".env"]) {
      const fullPath = import_path2.default.join(cwd, fileName);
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
var MAX_COVER_IMAGE_BYTES = 750 * 1024;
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
function normalizeCoverMode(raw, coverUrl) {
  if (raw === "image" && coverUrl && coverUrl.length > 0) {
    return "image";
  }
  return "pattern";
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
    "id, slug, couple_names, event_date, event_time, venue_name, venue_address, venue_map_url, dress_code, welcome_message, schedule, design_theme, cover_mode, cover_image_url, dietary_enabled, customization, is_active, created_at"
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
  const cleanCoverUrl = cleanCoverImageUrl(data.cover_image_url);
  return {
    status: "found",
    wedding: {
      ...data,
      schedule: Array.isArray(data.schedule) ? data.schedule : [],
      design_theme: normalizeTheme(data.design_theme),
      cover_mode: normalizeCoverMode(data.cover_mode, cleanCoverUrl),
      cover_image_url: cleanCoverUrl,
      dietary_enabled: data.dietary_enabled !== false,
      customization: normalizeWeddingCustomization(data.customization)
    }
  };
}
async function getActiveWeddingBySlug(rawSlug) {
  const result = await getWeddingLookupBySlug(rawSlug);
  return result.status === "found" ? result.wedding : null;
}
async function searchWeddingGuestsByName(params) {
  const rawQuery = (params.query || "").trim();
  if (rawQuery.length < 2) {
    return [];
  }
  const supabase = getSupabaseWeddingAdmin();
  let targetWeddingId = cleanText(params.weddingId, 64);
  if (!targetWeddingId && params.slug) {
    const wedding = await getActiveWeddingBySlug(params.slug);
    if (!wedding) {
      throw new WeddingApiError(404, "Wedding invitation not found.");
    }
    targetWeddingId = wedding.id;
  } else if (targetWeddingId) {
    const { data: activeRow } = await supabase.from("weddings").select("id").eq("id", targetWeddingId).eq("is_active", true).maybeSingle();
    if (!activeRow) {
      throw new WeddingApiError(404, "Wedding invitation not found.");
    }
  } else {
    throw new WeddingApiError(400, "Wedding identifier is required.");
  }
  const safePattern = rawQuery.replace(/[\\%_]/g, "\\$&");
  const { data, error } = await supabase.from("wedding_guests").select(
    "id, full_name, table_number, seat_count, guest_group, rsvp_status, attending_count, dietary_notes, guest_message"
  ).eq("wedding_id", targetWeddingId).ilike("full_name", `%${safePattern}%`).order("full_name", { ascending: true }).limit(12);
  if (error) {
    throw new WeddingApiError(500, error.message);
  }
  return data || [];
}
async function submitWeddingRsvp(input) {
  const guestId = cleanText(input.guestId, 64);
  if (!guestId) {
    throw new WeddingApiError(400, "Guest selection is required.");
  }
  if (input.rsvpStatus !== "attending" && input.rsvpStatus !== "declined") {
    throw new WeddingApiError(400, "RSVP status must be attending or declined.");
  }
  const supabase = getSupabaseWeddingAdmin();
  let targetWeddingId = cleanText(input.weddingId, 64);
  if (!targetWeddingId && input.slug) {
    const wedding = await getActiveWeddingBySlug(input.slug);
    if (!wedding) {
      throw new WeddingApiError(404, "Wedding invitation not found.");
    }
    targetWeddingId = wedding.id;
  } else if (targetWeddingId) {
    const { data: activeRow } = await supabase.from("weddings").select("id").eq("id", targetWeddingId).eq("is_active", true).maybeSingle();
    if (!activeRow) {
      throw new WeddingApiError(404, "Wedding invitation not found.");
    }
  } else {
    throw new WeddingApiError(400, "Wedding identifier is required.");
  }
  const { data: guestRow, error: fetchErr } = await supabase.from("wedding_guests").select("id, wedding_id, seat_count").eq("id", guestId).eq("wedding_id", targetWeddingId).maybeSingle();
  if (fetchErr) throw new WeddingApiError(500, fetchErr.message);
  if (!guestRow) throw new WeddingApiError(404, "Guest record not found for this wedding.");
  const maxSeats = Math.max(1, Number(guestRow.seat_count) || 1);
  const finalAttendingCount = input.rsvpStatus === "declined" ? 0 : Math.max(1, Math.min(maxSeats, Math.floor(Number(input.attendingCount) || maxSeats)));
  const { data: updated, error: updErr } = await supabase.from("wedding_guests").update({
    rsvp_status: input.rsvpStatus,
    attending_count: finalAttendingCount,
    dietary_notes: cleanText(input.dietaryNotes, 400),
    guest_message: cleanText(input.guestMessage, 600),
    rsvp_updated_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", guestId).eq("wedding_id", targetWeddingId).select(
    "id, full_name, table_number, seat_count, guest_group, rsvp_status, attending_count, dietary_notes, guest_message"
  ).single();
  if (updErr || !updated) {
    throw new WeddingApiError(500, updErr?.message || "Failed to save RSVP.");
  }
  return updated;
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
async function handleWeddingRsvp(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  try {
    if (req.method === "GET") {
      const mode = getQueryParam(req, "mode").trim().toLowerCase();
      if (mode === "wedding") {
        return handlePublicWeddingBySlug(req, res);
      }
      const slug = getQueryParam(req, "slug");
      const weddingId = getQueryParam(req, "weddingId");
      const q = getQueryParam(req, "q") || getQueryParam(req, "name");
      const guests = await searchWeddingGuestsByName({
        slug,
        weddingId,
        query: q
      });
      return res.status(200).json({ guests });
    }
    if (req.method === "POST") {
      const body = parseBody(req);
      const updatedGuest = await submitWeddingRsvp({
        slug: body.slug,
        weddingId: body.weddingId,
        guestId: body.guestId,
        rsvpStatus: body.rsvpStatus,
        attendingCount: body.attendingCount,
        dietaryNotes: body.dietaryNotes,
        guestMessage: body.guestMessage
      });
      return res.status(200).json({ guest: updatedGuest });
    }
    return res.status(405).json({ error: "Method not allowed" });
  } catch (err) {
    return handleError(res, err);
  }
}

// api/_src/weddings/rsvp.ts
var rsvp_default = handleWeddingRsvp;
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
