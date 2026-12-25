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

// api/_src/rewards/init.ts
var init_exports = {};
__export(init_exports, {
  default: () => handler
});
module.exports = __toCommonJS(init_exports);

// src/lib/server/rewardUnlocks.ts
var import_crypto = __toESM(require("crypto"), 1);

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

// src/lib/server/rewardUnlocks.ts
var ALLOWED_REWARD_FEATURES = /* @__PURE__ */ new Set(["doodles", "handwritten_card"]);
var MAX_INIT_REQUESTS_PER_HOUR = 15;
var INIT_RATE_WINDOW_MS = 60 * 60 * 1e3;
var initRateBuckets = /* @__PURE__ */ new Map();
function getClientIp(req) {
  const xff = req?.headers?.["x-forwarded-for"];
  if (typeof xff === "string" && xff.trim()) {
    return xff.split(",")[0].trim().slice(0, 64);
  }
  const realIp = req?.headers?.["x-real-ip"];
  if (typeof realIp === "string" && realIp.trim()) {
    return realIp.trim().slice(0, 64);
  }
  const remoteAddr = req?.socket?.remoteAddress || req?.connection?.remoteAddress || "unknown";
  return String(remoteAddr).trim().slice(0, 64);
}
function checkInitRateLimit(ip) {
  const now = Date.now();
  const cutoff = now - INIT_RATE_WINDOW_MS;
  if (initRateBuckets.size > 500) {
    for (const [key, timestamps] of initRateBuckets.entries()) {
      const fresh = timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) initRateBuckets.delete(key);
      else initRateBuckets.set(key, fresh);
    }
  }
  const existing = (initRateBuckets.get(ip) || []).filter((ts) => ts > cutoff);
  if (existing.length >= MAX_INIT_REQUESTS_PER_HOUR) {
    const oldest = existing[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + INIT_RATE_WINDOW_MS - now) / 1e3));
    initRateBuckets.set(ip, existing);
    return { allowed: false, retryAfterSec };
  }
  existing.push(now);
  initRateBuckets.set(ip, existing);
  return { allowed: true };
}
function generateClaimNonce() {
  return import_crypto.default.randomBytes(16).toString("hex");
}
function isValidDraftId(raw) {
  return typeof raw === "string" && raw.trim().length >= 1 && raw.trim().length <= 128;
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
async function initRewardUnlock(draftId, featureKey) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new Error("Supabase client is not configured.");
  }
  const cleanDraftId = draftId.trim();
  const alreadyUnlocked = await hasUnlockedReward(cleanDraftId, featureKey);
  if (alreadyUnlocked) {
    return { alreadyUnlocked: true };
  }
  const claimNonce = generateClaimNonce();
  const { error } = await supabase.from("card_unlocks").insert({
    draft_id: cleanDraftId,
    feature_key: featureKey,
    claim_nonce: claimNonce,
    status: "pending",
    provider: "hilltop_vast"
  });
  if (error) {
    throw new Error(`Failed to create unlock session: ${error.message}`);
  }
  return { alreadyUnlocked: false, claimNonce };
}

// api/_src/rewards/init.ts
async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const ip = getClientIp(req);
  const rate = checkInitRateLimit(ip);
  if (!rate.allowed) {
    res.setHeader("Retry-After", String(rate.retryAfterSec || 3600));
    return res.status(429).json({
      error: "Too many unlock requests. Please try again later."
    });
  }
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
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
  } catch (err) {
    console.error("[api/rewards/init] Error:", err);
    return res.status(500).json({ error: err?.message || "Failed to initialize reward unlock." });
  }
}
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
