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

// api/_src/bellevue/admin.ts
var admin_exports = {};
__export(admin_exports, {
  default: () => admin_default
});
module.exports = __toCommonJS(admin_exports);

// src/lib/server/bellevueApiHandlers.ts
var import_crypto = __toESM(require("crypto"), 1);

// src/lib/server/cardDb.ts
var import_supabase_js = require("@supabase/supabase-js");

// src/lib/server/bellevueApiHandlers.ts
var BELLEVUE_COOKIE = "pw_bellevue_session";
var SESSION_TTL_SECONDS = 60 * 60 * 12;
function getSecret() {
  return process.env.BELLEVUE_SESSION_SECRET || process.env.WEDDINGS_SESSION_SECRET || process.env.SUPABASE_SERVICE_ROLE_KEY || "pw-bellevue-ambewela-dev-secret";
}
function getExpectedCredentials() {
  return {
    username: (process.env.BELLEVUE_ADMIN_USER || "bellevueambewela").trim(),
    password: process.env.BELLEVUE_ADMIN_PASSWORD || "bellevue1234"
  };
}
function safeEqual(a, b) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return import_crypto.default.timingSafeEqual(bufA, bufB);
}
function signToken(username) {
  const exp = Math.floor(Date.now() / 1e3) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ role: "bellevue", username, exp })).toString("base64url");
  const sig = import_crypto.default.createHmac("sha256", getSecret()).update(payload).digest("base64url");
  return `${payload}.${sig}`;
}
function verifyToken(token) {
  if (!token || !token.includes(".")) return null;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return null;
  const expected = import_crypto.default.createHmac("sha256", getSecret()).update(payload).digest("base64url");
  if (!safeEqual(sig, expected)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (parsed?.role !== "bellevue" || typeof parsed?.username !== "string") return null;
    if (typeof parsed?.exp !== "number" || parsed.exp < Math.floor(Date.now() / 1e3)) return null;
    return { username: parsed.username };
  } catch {
    return null;
  }
}
function parseCookies(cookieHeader) {
  const out = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(";")) {
    const idx = part.indexOf("=");
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}
function isBellevueAuthenticated(req) {
  const cookies = parseCookies(req.headers?.cookie);
  return verifyToken(cookies[BELLEVUE_COOKIE]);
}
function setSessionCookie(res, token) {
  const isProd = Boolean(process.env.VERCEL || process.env.NODE_ENV === "production");
  const cookie = [
    `${BELLEVUE_COOKIE}=${encodeURIComponent(token)}`,
    "HttpOnly",
    "Path=/",
    "SameSite=Lax",
    `Max-Age=${SESSION_TTL_SECONDS}`,
    ...isProd && process.env.VERCEL ? ["Secure"] : []
  ].join("; ");
  res.setHeader("Set-Cookie", cookie);
}
function clearSessionCookie(res) {
  const cookie = [`${BELLEVUE_COOKIE}=`, "HttpOnly", "Path=/", "SameSite=Lax", "Max-Age=0"].join("; ");
  res.setHeader("Set-Cookie", cookie);
}
function readJsonBody(req) {
  if (req.body && typeof req.body === "object") return req.body;
  if (typeof req.body === "string") {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return {};
}
async function handleBellevueAdmin(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  const action = String(req.query?.action || "").toLowerCase();
  if (action === "me") {
    const session = isBellevueAuthenticated(req);
    if (!session) {
      return res.status(401).json({ authenticated: false });
    }
    return res.status(200).json({ authenticated: true, role: "bellevue", username: session.username });
  }
  if (action === "logout" && req.method === "POST") {
    clearSessionCookie(res);
    return res.status(200).json({ ok: true });
  }
  if (action === "login" && req.method === "POST") {
    const body = readJsonBody(req);
    const username = String(body.username || "").trim();
    const password = String(body.password || "");
    const expected = getExpectedCredentials();
    if (safeEqual(username, expected.username) && safeEqual(password, expected.password)) {
      const token = signToken(expected.username);
      setSessionCookie(res, token);
      return res.status(200).json({
        authenticated: true,
        role: "bellevue",
        username: expected.username
      });
    }
    return res.status(401).json({ authenticated: false, error: "Invalid credentials." });
  }
  return res.status(400).json({ error: "Unknown action." });
}

// api/_src/bellevue/admin.ts
var admin_default = handleBellevueAdmin;
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
