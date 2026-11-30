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

// api/_src/weddings/admin/me.ts
var me_exports = {};
__export(me_exports, {
  default: () => me_default
});
module.exports = __toCommonJS(me_exports);

// src/lib/server/weddingAuth.ts
var import_crypto = __toESM(require("crypto"), 1);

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

// src/lib/server/weddingApiHandlers.ts
function setNoStoreJsonHeaders(res) {
  res.setHeader("Content-Type", "application/json");
  res.setHeader("Cache-Control", "no-store, max-age=0");
}
async function handleWeddingAdminMe(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "GET") return res.status(405).json({ error: "Method not allowed" });
  const session = getWeddingSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ authenticated: false, error: "Unauthorized" });
  }
  return res.status(200).json({
    authenticated: true,
    role: session.role,
    username: session.username
  });
}

// api/_src/weddings/admin/me.ts
var me_default = handleWeddingAdminMe;
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
