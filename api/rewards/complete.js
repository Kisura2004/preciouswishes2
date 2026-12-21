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

// api/_src/rewards/complete.ts
var complete_exports = {};
__export(complete_exports, {
  default: () => handler
});
module.exports = __toCommonJS(complete_exports);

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
var MIN_REWARD_WATCH_MS = 9e3;
var INIT_RATE_WINDOW_MS = 60 * 60 * 1e3;
function isValidClaimNonce(raw) {
  return typeof raw === "string" && /^[0-9a-f]{32}$/i.test(raw.trim());
}
async function completeRewardUnlock(claimNonce) {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new Error("Supabase client is not configured.");
  }
  const cleanNonce = claimNonce.trim().toLowerCase();
  const { data: row, error: fetchError } = await supabase.from("card_unlocks").select("id, status, created_at").eq("claim_nonce", cleanNonce).maybeSingle();
  if (fetchError) {
    throw new Error(`Failed to look up unlock session: ${fetchError.message}`);
  }
  if (!row) {
    return { ok: false, status: 404, error: "Unlock session not found." };
  }
  if (row.status === "unlocked") {
    return { ok: true, unlocked: true };
  }
  if (row.status !== "pending") {
    return { ok: false, status: 409, error: "Unlock session is no longer pending." };
  }
  const createdMs = new Date(row.created_at).getTime();
  const elapsedMs = Date.now() - createdMs;
  if (!Number.isFinite(createdMs) || elapsedMs < MIN_REWARD_WATCH_MS) {
    const remainingSeconds = Math.max(
      1,
      Math.ceil((MIN_REWARD_WATCH_MS - Math.max(0, elapsedMs)) / 1e3)
    );
    return {
      ok: false,
      status: 403,
      error: "Please watch the full video before unlocking this feature.",
      remainingSeconds
    };
  }
  const { data: updated, error: updateError } = await supabase.from("card_unlocks").update({
    status: "unlocked",
    unlocked_at: (/* @__PURE__ */ new Date()).toISOString()
  }).eq("id", row.id).eq("status", "pending").select("id").maybeSingle();
  if (updateError) {
    throw new Error(`Failed to finalize unlock: ${updateError.message}`);
  }
  if (!updated) {
    const { data: recheck } = await supabase.from("card_unlocks").select("status").eq("id", row.id).maybeSingle();
    if (recheck?.status === "unlocked") {
      return { ok: true, unlocked: true };
    }
    return { ok: false, status: 409, error: "Unlock session is no longer pending." };
  }
  return { ok: true, unlocked: true };
}

// api/_src/rewards/complete.ts
async function handler(req, res) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store, max-age=0");
  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : req.body || {};
    const claimNonce = body.claimNonce;
    if (!isValidClaimNonce(claimNonce)) {
      return res.status(400).json({ error: "A valid claimNonce is required." });
    }
    const result = await completeRewardUnlock(claimNonce);
    if (!result.ok) {
      return res.status(result.status || 400).json({
        error: result.error || "Failed to complete reward unlock.",
        ...result.remainingSeconds !== void 0 ? { remainingSeconds: result.remainingSeconds } : {}
      });
    }
    return res.status(200).json({ unlocked: true });
  } catch (err) {
    console.error("[api/rewards/complete] Error:", err);
    return res.status(500).json({ error: err?.message || "Failed to complete reward unlock." });
  }
}
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
