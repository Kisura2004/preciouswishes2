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
      const path2 = sanitizePath(body.path);
      const referrer = sanitizeReferrer(body.referrer);
      const channel = typeof body.channel === "string" ? body.channel.trim().toLowerCase().slice(0, 32) : eventType === "card_shared" ? referrer.toLowerCase().slice(0, 32) : "";
      const supabase = getSupabaseAdmin();
      if (supabase) {
        await supabase.from("analytics_events").insert({
          event_type: eventType,
          path: path2,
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
    return res.status(401).json({ error: "Unauthorized: Use GET /api/admin/analytics/* with main_admin session." });
  }
  return res.status(405).json({ error: "Method not allowed" });
}
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
