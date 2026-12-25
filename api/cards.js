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

// api/_src/cards.ts
var cards_exports = {};
__export(cards_exports, {
  default: () => handler
});
module.exports = __toCommonJS(cards_exports);

// src/lib/server/cardDb.ts
var import_crypto = __toESM(require("crypto"), 1);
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
var SLUG_ALPHABET = "23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ";
var DEFAULT_SLUG_LENGTH = 7;
var cachedSupabase = null;
var memoryCardsCache = /* @__PURE__ */ new Map();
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
function isValidSlug(raw) {
  return typeof raw === "string" && /^[A-Za-z0-9_-]{4,32}$/.test(raw.trim());
}
function generateSafeSlug(length = DEFAULT_SLUG_LENGTH) {
  let out = "";
  for (let i = 0; i < length; i++) {
    out += SLUG_ALPHABET.charAt(import_crypto.default.randomInt(0, SLUG_ALPHABET.length));
  }
  return out;
}
function cleanStr(val, maxLen = 200) {
  if (typeof val !== "string") return "";
  return val.trim().slice(0, maxLen);
}
function inferDesignSummary(design) {
  if (!design) {
    return {
      recipientName: "",
      senderName: "",
      title: "",
      message: "",
      occasion: "birthday",
      themeId: "",
      fontPairing: "",
      mediaUrls: []
    };
  }
  const elements = Array.isArray(design.elements) ? design.elements : [];
  const textEls = elements.filter((e) => e.type === "text" && e.text);
  const headlineEl = elements.find(
    (e) => e.id?.endsWith("-hl") || e.id?.includes("headline") || e.id === "init_title" || e.type === "text" && (e.fontSize || 0) >= 22
  ) || textEls[0];
  const messageEl = elements.find(
    (e) => (e.id?.endsWith("-msg") || e.id?.includes("message") || e.id === "init_msg") && e.id !== headlineEl?.id
  ) || textEls.find((e) => e.id !== headlineEl?.id) || textEls[1];
  const mediaUrls = [];
  if (typeof design.backgroundImage === "string" && /^https?:\/\//i.test(design.backgroundImage)) {
    mediaUrls.push(design.backgroundImage);
  }
  if (typeof design.coverImage === "string" && /^https?:\/\//i.test(design.coverImage)) {
    mediaUrls.push(design.coverImage);
  }
  for (const el of elements) {
    if (el.type === "image" && typeof el.src === "string" && /^https?:\/\//i.test(el.src)) {
      if (!mediaUrls.includes(el.src)) mediaUrls.push(el.src);
    }
  }
  if (Array.isArray(design.mediaUrls)) {
    for (const u of design.mediaUrls) {
      if (typeof u === "string" && u.trim() && !mediaUrls.includes(u.trim())) {
        mediaUrls.push(u.trim());
      }
    }
  }
  return {
    recipientName: cleanStr(design.recipientName, 80),
    senderName: cleanStr(design.senderName || design.title, 80),
    title: cleanStr(design.coverTitle || headlineEl?.text, 120),
    message: cleanStr(messageEl?.text, 600),
    occasion: cleanStr(design.occasion || "birthday", 48) || "birthday",
    themeId: cleanStr(design.themeId || design.layoutVariant || "", 64),
    fontPairing: cleanStr(design.fontPairing || "", 48),
    mediaUrls: mediaUrls.slice(0, 12)
  };
}
function normalizeIncomingCard(input) {
  const design = input.design || null;
  const designSummary = inferDesignSummary(design);
  const payload = input.payload || null;
  const cardType = input.cardType || (payload?.quickWishType ? "quick_wish" : payload?.theme === "christmas" ? "christmas" : "studio");
  const recipientName = cleanStr(
    input.recipientName || payload?.recipientName || designSummary.recipientName,
    80
  );
  const senderName = cleanStr(
    input.senderName || payload?.senderName || designSummary.senderName,
    80
  );
  const defaultOccasion = cardType === "christmas" ? "christmas" : "birthday";
  const occasion = cleanStr(input.occasion || payload?.occasion || (design ? designSummary.occasion : "") || defaultOccasion, 48) || defaultOccasion;
  const themeId = cleanStr(
    input.themeId || payload?.themeId || payload?.quickWishType || payload?.templateId || designSummary.themeId,
    64
  );
  const title = cleanStr(
    input.title || payload?.templateTitle || designSummary.title,
    120
  );
  const message = cleanStr(
    input.message || payload?.customMessage || designSummary.message,
    800
  );
  const fontPairing = cleanStr(
    input.fontPairing || payload?.fontPairing || designSummary.fontPairing,
    48
  );
  const mediaUrls = Array.isArray(input.mediaUrls) ? input.mediaUrls.filter((u) => typeof u === "string" && u.trim()).slice(0, 12) : designSummary.mediaUrls;
  const enrichedDesign = design ? {
    ...design,
    aspectRatio: "portrait",
    ...recipientName ? { recipientName } : {},
    ...senderName ? { senderName } : {},
    ...themeId ? { themeId } : {},
    ...fontPairing ? { fontPairing } : {},
    ...mediaUrls.length > 0 ? { mediaUrls } : {}
  } : null;
  const requestedCandidate = cleanStr(input.slug || input.id || "", 32);
  return {
    requestedSlug: isValidSlug(requestedCandidate) ? requestedCandidate : void 0,
    cardType,
    recipientName,
    senderName,
    title,
    message,
    occasion,
    themeId,
    fontPairing,
    mediaUrls,
    design: enrichedDesign,
    payload
  };
}
async function saveCardToDb(input) {
  const normalized = normalizeIncomingCard(input);
  const supabase = getSupabaseAdmin();
  const createdAt = (/* @__PURE__ */ new Date()).toISOString();
  const maxAttempts = normalized.requestedSlug ? 1 : 5;
  let lastError = null;
  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const slug = attempt === 0 && normalized.requestedSlug ? normalized.requestedSlug : generateSafeSlug(DEFAULT_SLUG_LENGTH);
    const record = {
      slug,
      cardType: normalized.cardType,
      recipientName: normalized.recipientName,
      senderName: normalized.senderName,
      title: normalized.title,
      message: normalized.message,
      occasion: normalized.occasion,
      themeId: normalized.themeId,
      fontPairing: normalized.fontPairing,
      mediaUrls: normalized.mediaUrls,
      design: normalized.design,
      payload: normalized.payload ? { ...normalized.payload, id: slug, slug } : null,
      views: 0,
      createdAt
    };
    if (supabase) {
      try {
        const dbRow = {
          slug: record.slug,
          card_type: record.cardType,
          recipient_name: record.recipientName,
          sender_name: record.senderName,
          title: record.title,
          message: record.message,
          occasion: record.occasion,
          theme_id: record.themeId,
          font_pairing: record.fontPairing || "",
          media_urls: record.mediaUrls || [],
          design: record.design || null,
          payload: record.payload || null,
          updated_at: createdAt
        };
        const query = normalized.requestedSlug ? supabase.from("cards").upsert(dbRow, { onConflict: "slug" }) : supabase.from("cards").insert(dbRow);
        const { error } = await query;
        if (!error) {
          memoryCardsCache.set(slug, record);
          return { slug, card: record, persistedToDb: true };
        }
        if (error.code === "23505" && !normalized.requestedSlug) {
          lastError = error;
          continue;
        }
        lastError = error;
        console.warn("[cardDb] Supabase insert warning:", error.message);
      } catch (err) {
        lastError = err;
        console.warn("[cardDb] Supabase request failed:", err);
      }
    }
    if (!memoryCardsCache.has(slug) || normalized.requestedSlug) {
      memoryCardsCache.set(slug, record);
      return { slug, card: record, persistedToDb: false };
    }
  }
  const fallbackSlug = generateSafeSlug(8);
  const fallbackRecord = {
    slug: fallbackSlug,
    cardType: normalized.cardType,
    recipientName: normalized.recipientName,
    senderName: normalized.senderName,
    title: normalized.title,
    message: normalized.message,
    occasion: normalized.occasion,
    themeId: normalized.themeId,
    fontPairing: normalized.fontPairing,
    mediaUrls: normalized.mediaUrls,
    design: normalized.design,
    payload: normalized.payload,
    views: 0,
    createdAt
  };
  if (lastError) {
    console.warn("[cardDb] Falling back to in-memory cache after error:", lastError);
  }
  memoryCardsCache.set(fallbackSlug, fallbackRecord);
  return { slug: fallbackSlug, card: fallbackRecord, persistedToDb: false };
}

// src/lib/server/rewardUnlocks.ts
var INIT_RATE_WINDOW_MS = 60 * 60 * 1e3;
function isValidDraftId(raw) {
  return typeof raw === "string" && raw.trim().length >= 1 && raw.trim().length <= 128;
}
function isDoodleCardRequest(body) {
  if (!body || typeof body !== "object") return false;
  if (body.featureKey === "doodles" || body.featureKey === "handwritten_card") return true;
  if (Array.isArray(body.featureKeys) && (body.featureKeys.includes("doodles") || body.featureKeys.includes("handwritten_card"))) {
    return true;
  }
  const theme = String(body.themeId || "").trim().toLowerCase();
  if (theme === "doodles" || theme === "christmas-handwritten") return true;
  const mode = String(body.payload?.mode || "").trim().toLowerCase();
  if (mode === "doodles" || mode === "handwritten") return true;
  const designTheme = String(body.design?.themeId || "").trim().toLowerCase();
  if (designTheme === "doodles" || designTheme === "christmas-handwritten") return true;
  return false;
}
function extractDraftIdFromCardBody(body) {
  const raw = body?.draftId || body?.draft_id || body?.payload?.draftId || "";
  return typeof raw === "string" ? raw.trim() : "";
}
async function hasUnlockedReward(draftId, featureKey = "doodles") {
  if (!isValidDraftId(draftId)) return false;
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new Error("Supabase client is not configured.");
  }
  const keys = featureKey === "doodles" || featureKey === "handwritten_card" ? ["doodles", "handwritten_card"] : [featureKey];
  const { data, error } = await supabase.from("card_unlocks").select("id").eq("draft_id", draftId.trim()).in("feature_key", keys).eq("status", "unlocked").limit(1);
  if (error) {
    throw new Error(`Failed to verify unlock status: ${error.message}`);
  }
  return Array.isArray(data) && data.length > 0;
}

// api/_src/cards.ts
async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body) : req.body || {};
    if (!body.design && !body.payload && !body.message && !body.senderName && !body.recipientName) {
      return res.status(400).json({ error: "Card design or message payload is required." });
    }
    if (isDoodleCardRequest(body)) {
      const draftId = extractDraftIdFromCardBody(body);
      const unlocked = draftId ? await hasUnlockedReward(draftId, "doodles") : false;
      if (!unlocked) {
        return res.status(403).json({
          error: "Unlock required: complete the sponsor unlock to publish a doodle.",
          code: "UNLOCK_REQUIRED",
          featureKey: "doodles"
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
      payload: body.payload
    });
    const summary = normalizeIncomingCard(body);
    return res.status(200).json({
      slug: result.slug,
      id: result.slug,
      persistedToDb: result.persistedToDb,
      card: result.card,
      summary: {
        recipientName: summary.recipientName,
        senderName: summary.senderName,
        occasion: summary.occasion,
        themeId: summary.themeId
      }
    });
  } catch (err) {
    console.error("[api/cards] Failed to save card:", err);
    return res.status(500).json({ error: err?.message || "Failed to save card." });
  }
}
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
