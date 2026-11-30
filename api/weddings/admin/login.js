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

// api/_src/weddings/admin/login.ts
var login_exports = {};
__export(login_exports, {
  default: () => login_default
});
module.exports = __toCommonJS(login_exports);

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
function verifyWeddingCredentials(username, password) {
  ensureWeddingEnvLoaded();
  const envUser = (process.env.WEDDING_ADMIN_USERNAME || "").trim();
  const envPass = process.env.WEDDING_ADMIN_PASSWORD || "";
  if (!envUser || !envPass) {
    return false;
  }
  const cleanUser = (username || "").trim();
  if (!cleanUser || !password) {
    return false;
  }
  return safeEqualText(cleanUser, envUser) && safeEqualText(password, envPass);
}
function createWeddingSessionToken(username) {
  const nowSec = Math.floor(Date.now() / 1e3);
  const payload = {
    role: "weddings",
    username,
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const sig = import_crypto.default.createHmac("sha256", getSigningSecret()).update(encodedPayload, "utf8").digest("base64url");
  return `${encodedPayload}.${sig}`;
}
function isHttpsRequest(req) {
  const proto = String(req?.headers?.["x-forwarded-proto"] || "").toLowerCase();
  const host = String(req?.headers?.host || "").toLowerCase();
  if (proto === "https") return true;
  if (process.env.VERCEL && host && !host.includes("localhost") && !host.includes("127.0.0.1")) {
    return true;
  }
  return false;
}
function buildWeddingSessionCookie(token, req) {
  const base = `${WEDDING_SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}`;
  return isHttpsRequest(req) ? `${base}; Secure` : base;
}

// src/lib/server/weddingDb.ts
var WeddingApiError = class extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
};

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
async function handleWeddingAdminLogin(req, res) {
  setNoStoreJsonHeaders(res);
  if (req.method === "OPTIONS") return res.status(200).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  try {
    const body = parseBody(req);
    const username = typeof body.username === "string" ? body.username.trim() : "";
    const password = typeof body.password === "string" ? body.password : "";
    if (!verifyWeddingCredentials(username, password)) {
      return res.status(401).json({ error: "Invalid credentials." });
    }
    const token = createWeddingSessionToken(username);
    res.setHeader("Set-Cookie", buildWeddingSessionCookie(token, req));
    return res.status(200).json({
      authenticated: true,
      role: "weddings",
      username
    });
  } catch (err) {
    return handleError(res, err);
  }
}

// api/_src/weddings/admin/login.ts
var login_default = handleWeddingAdminLogin;
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
