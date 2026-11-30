var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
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
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// api/_src/weddings/admin/logout.ts
var logout_exports = {};
__export(logout_exports, {
  default: () => logout_default
});
module.exports = __toCommonJS(logout_exports);

// src/lib/supabase-wedding.ts
var import_supabase_js = require("@supabase/supabase-js");

// src/lib/server/weddingAuth.ts
var WEDDING_SESSION_COOKIE = "pw_wedding_session";
var SESSION_TTL_SECONDS = 60 * 60 * 12;
function isHttpsRequest(req) {
  const proto = String(req?.headers?.["x-forwarded-proto"] || "").toLowerCase();
  const host = String(req?.headers?.host || "").toLowerCase();
  if (proto === "https") return true;
  if (process.env.VERCEL && host && !host.includes("localhost") && !host.includes("127.0.0.1")) {
    return true;
  }
  return false;
}
function buildClearWeddingSessionCookie(req) {
  const base = `${WEDDING_SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
  return isHttpsRequest(req) ? `${base}; Secure` : base;
}

// src/lib/server/weddingApiHandlers.ts
function setNoStoreJsonHeaders(res) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store, max-age=0");
}
async function handleWeddingAdminLogout(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  res.setHeader("Set-Cookie", buildClearWeddingSessionCookie(req));
  return res.status(200).json({ success: true });
}

// api/_src/weddings/admin/logout.ts
var logout_default = handleWeddingAdminLogout;
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
