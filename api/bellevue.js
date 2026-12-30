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

// api/_src/bellevue.ts
var bellevue_exports = {};
__export(bellevue_exports, {
  default: () => handler
});
module.exports = __toCommonJS(bellevue_exports);

// src/lib/server/bellevueApiHandlers.ts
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

// src/lib/server/bellevueApiHandlers.ts
var BELLEVUE_COOKIE = "pw_bellevue_session";
var SESSION_TTL_SECONDS = 60 * 60 * 12;
var BELLEVUE_OCCASIONS = {
  birthday: {
    label: "Birthday Wishes",
    ogLabel: "Birthday Wishes",
    accent: "#C89B3C",
    previewMsg: (g) => `Happy Birthday ${g}! Bellevue Chalets by Pushella sent you a birthday card. Tap to open it.`
  },
  honeymoon: {
    label: "Honeymoon & Romance",
    ogLabel: "Honeymoon Retreat",
    accent: "#B88B4A",
    previewMsg: (g) => `Congratulations ${g}! Warm honeymoon wishes from Bellevue Chalets by Pushella. Tap to open your card.`
  },
  anniversary: {
    label: "Anniversary Celebration",
    ogLabel: "Anniversary Wishes",
    accent: "#C89B3C",
    previewMsg: (g) => `Happy Anniversary ${g}! A special anniversary note from Bellevue Chalets by Pushella. Tap to open it.`
  },
  welcome: {
    label: "Welcome to Bellevue Chalets",
    ogLabel: "Welcome to Ambewela",
    accent: "#5D7A5C",
    previewMsg: (g) => `Welcome to Bellevue Chalets, ${g}! Open your personal welcome card from our Ambewela team.`
  },
  "thank-you": {
    label: "Thank You / Safe Travels",
    ogLabel: "Warm Gratitude",
    accent: "#8E9B7F",
    previewMsg: (g) => `Thank you for staying with us, ${g}! A warm note from Bellevue Chalets by Pushella. Tap to open it.`
  },
  family: {
    label: "Family Getaway",
    ogLabel: "Special Celebration",
    accent: "#C89B3C",
    previewMsg: (g) => `Warm wishes for your stay, ${g}! Open your personal card from Bellevue Chalets by Pushella.`
  }
};
var memoryBellevueCards = /* @__PURE__ */ new Map();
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
function slugifyGuestName(raw) {
  const base = String(raw || "").toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
  return base || `guest-${Date.now().toString(36)}`;
}
function rowToBellevueCard(row) {
  if (!row || typeof row.slug !== "string") return null;
  return {
    slug: row.slug,
    dbSlug: row.slug,
    guestName: row.guest_name || "Our Guest",
    occasion: row.occasion || "welcome",
    headline: row.headline || "Warm Wishes from Bellevue Chalets",
    message: row.message || "",
    chaletNote: row.chalet_note || "",
    signOff: row.sign_off || "Bellevue Chalets by Pushella",
    musicTrack: row.music_track || "anniversary",
    createdAt: row.created_at || (/* @__PURE__ */ new Date()).toISOString()
  };
}
async function getBellevueCardBySlug(rawGuestSlug) {
  const cleanSlug = slugifyGuestName(rawGuestSlug);
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data, error } = await supabase.from("bellevue_cards").select("*").eq("slug", cleanSlug).maybeSingle();
      if (!error && data) {
        const rec = rowToBellevueCard(data);
        if (rec) {
          memoryBellevueCards.set(cleanSlug, rec);
          return rec;
        }
      }
    } catch (err) {
      console.warn("[bellevue] Supabase lookup error:", err);
    }
  }
  return memoryBellevueCards.get(cleanSlug) || null;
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
async function handleBellevueCards(req, res) {
  res.setHeader("Cache-Control", "no-store, max-age=0");
  if (req.method === "GET" && String(req.query?.public || "") === "1") {
    const rawSlug = String(req.query?.slug || "").trim();
    if (!rawSlug) return res.status(400).json({ error: "Missing slug." });
    const card = await getBellevueCardBySlug(rawSlug);
    if (!card) return res.status(404).json({ error: "Guest card not found." });
    return res.status(200).json({ card });
  }
  const session = isBellevueAuthenticated(req);
  if (!session) {
    return res.status(401).json({ error: "Unauthorized." });
  }
  const supabase = getSupabaseAdmin();
  if (req.method === "GET") {
    if (supabase) {
      try {
        const { data, error } = await supabase.from("bellevue_cards").select("*").order("created_at", { ascending: false }).limit(100);
        if (!error && Array.isArray(data)) {
          const cards2 = data.map(rowToBellevueCard).filter(Boolean);
          return res.status(200).json({ cards: cards2 });
        }
      } catch (err) {
        console.warn("[bellevue] Supabase list error:", err);
      }
    }
    const cards = Array.from(memoryBellevueCards.values()).sort(
      (a, b) => b.createdAt.localeCompare(a.createdAt)
    );
    return res.status(200).json({ cards });
  }
  if (req.method === "POST") {
    const body = readJsonBody(req);
    const guestName = String(body.guestName || "").trim().slice(0, 80);
    if (!guestName) {
      return res.status(400).json({ error: "Guest name is required." });
    }
    const rawOcc = String(body.occasion || "welcome").toLowerCase();
    const occasion = BELLEVUE_OCCASIONS[rawOcc] ? rawOcc : "welcome";
    const headline = String(body.headline || "").trim().slice(0, 120) || BELLEVUE_OCCASIONS[occasion].label;
    const message = String(body.message || "").trim().slice(0, 1e3);
    const chaletNote = String(body.chaletNote || "").trim().slice(0, 100);
    const signOff = String(body.signOff || "").trim().slice(0, 80) || "Bellevue Chalets by Pushella";
    const musicTrack = "none";
    const baseSlug = slugifyGuestName(guestName);
    let slug = baseSlug;
    let attempt = 1;
    while (attempt < 50) {
      const existing = await getBellevueCardBySlug(slug);
      if (!existing) break;
      attempt += 1;
      slug = `${baseSlug}-${attempt}`;
    }
    const createdAt = (/* @__PURE__ */ new Date()).toISOString();
    const record = {
      slug,
      dbSlug: slug,
      guestName,
      occasion,
      headline,
      message,
      chaletNote,
      signOff,
      musicTrack,
      createdAt
    };
    memoryBellevueCards.set(slug, record);
    if (supabase) {
      const { error } = await supabase.from("bellevue_cards").upsert({
        slug,
        guest_name: guestName,
        occasion,
        headline,
        message,
        chalet_note: chaletNote,
        sign_off: signOff,
        music_track: musicTrack,
        created_at: createdAt
      });
      if (error) {
        console.error("[bellevue] Supabase insert error:", error);
        return res.status(500).json({ error: "Failed to save guest card." });
      }
    }
    return res.status(201).json({
      card: record,
      url: `/bellevuechalets/${slug}`
    });
  }
  if (req.method === "DELETE") {
    const rawSlug = String(req.query?.slug || "").trim();
    if (!rawSlug) return res.status(400).json({ error: "Missing slug." });
    const cleanSlug = slugifyGuestName(rawSlug);
    memoryBellevueCards.delete(cleanSlug);
    if (supabase) {
      try {
        await supabase.from("bellevue_cards").delete().eq("slug", cleanSlug);
      } catch (err) {
        console.warn("[bellevue] Supabase delete warning:", err);
      }
    }
    return res.status(200).json({ ok: true });
  }
  return res.status(405).json({ error: "Method not allowed." });
}

// api/_src/bellevue.ts
async function handler(req, res) {
  const resource = String(req.query?.resource || "").toLowerCase();
  if (resource === "admin") {
    return handleBellevueAdmin(req, res);
  }
  if (resource === "cards") {
    return handleBellevueCards(req, res);
  }
  return res.status(404).json({ error: "Unknown Bellevue resource." });
}
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
