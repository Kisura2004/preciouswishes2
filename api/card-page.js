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

// api/_src/card-page.ts
var card_page_exports = {};
__export(card_page_exports, {
  default: () => handler
});
module.exports = __toCommonJS(card_page_exports);
var import_fs2 = __toESM(require("fs"));
var import_path3 = __toESM(require("path"));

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
function rowToRecord(row) {
  return {
    slug: row.slug,
    cardType: row.card_type || "studio",
    recipientName: row.recipient_name || "",
    senderName: row.sender_name || "",
    title: row.title || "",
    message: row.message || "",
    occasion: row.occasion || "birthday",
    themeId: row.theme_id || "",
    fontPairing: row.font_pairing || "",
    mediaUrls: Array.isArray(row.media_urls) ? row.media_urls : [],
    design: row.design || null,
    payload: row.payload || null,
    views: typeof row.views === "number" ? row.views : 0,
    createdAt: row.created_at || (/* @__PURE__ */ new Date()).toISOString()
  };
}
var LEGACY_FIRESTORE_BASE = "https://firestore.googleapis.com/v1/projects/ai-studio-applet-webapp-25985/databases/ai-studio-preciouswishes-0e845a06-c331-4128-a02a-91829b9f9a5c/documents";
function decodeFirestoreValue(val) {
  if (!val || typeof val !== "object") return void 0;
  if ("stringValue" in val) return val.stringValue;
  if ("integerValue" in val) return Number(val.integerValue);
  if ("doubleValue" in val) return Number(val.doubleValue);
  if ("booleanValue" in val) return Boolean(val.booleanValue);
  if ("nullValue" in val) return null;
  if ("arrayValue" in val) {
    return Array.isArray(val.arrayValue?.values) ? val.arrayValue.values.map(decodeFirestoreValue) : [];
  }
  if ("mapValue" in val) {
    const out = {};
    const fields = val.mapValue?.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return void 0;
}
async function fetchFirestoreDocRest(collectionName, slug) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2e3);
  try {
    const res = await fetch(`${LEGACY_FIRESTORE_BASE}/${collectionName}/${encodeURIComponent(slug)}`, {
      signal: controller.signal
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json?.fields) return null;
    const decoded = {};
    for (const [k, v] of Object.entries(json.fields)) {
      decoded[k] = decodeFirestoreValue(v);
    }
    return decoded;
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}
async function fetchFromLegacyFirestore(slug) {
  try {
    const sharedData = await fetchFirestoreDocRest("shared_cards", slug);
    if (sharedData?.design) {
      const summary = inferDesignSummary(sharedData.design);
      return {
        slug,
        cardType: "studio",
        recipientName: sharedData.recipient || summary.recipientName,
        senderName: sharedData.sender || summary.senderName,
        title: sharedData.title || summary.title,
        message: sharedData.message || summary.message,
        occasion: sharedData.occasion || summary.occasion,
        themeId: summary.themeId,
        fontPairing: summary.fontPairing,
        mediaUrls: summary.mediaUrls,
        design: sharedData.design,
        payload: null,
        createdAt: sharedData.createdAt || (/* @__PURE__ */ new Date()).toISOString()
      };
    }
    const wishData = await fetchFirestoreDocRest("interactive_wishes", slug);
    if (wishData) {
      const cardType = wishData.theme === "christmas" ? "christmas" : wishData.quickWishType || slug.startsWith("qw_") ? "quick_wish" : "holiday";
      return {
        slug,
        cardType,
        recipientName: cleanStr(wishData.recipientName, 80),
        senderName: cleanStr(wishData.senderName, 80),
        title: cleanStr(wishData.templateTitle, 120),
        message: cleanStr(wishData.customMessage, 800),
        occasion: cleanStr(wishData.occasion || wishData.theme || "birthday", 48),
        themeId: cleanStr(wishData.themeId || wishData.quickWishType || "", 64),
        design: null,
        payload: wishData,
        createdAt: wishData.createdAt || (/* @__PURE__ */ new Date()).toISOString()
      };
    }
    return null;
  } catch {
    return null;
  }
}
async function getCardBySlug(slug, extraFallbackMap) {
  if (!isValidSlug(slug)) return null;
  const cleanSlug = slug.trim();
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data, error } = await supabase.from("cards").select("*").eq("slug", cleanSlug).maybeSingle();
      if (!error && data) {
        const record = rowToRecord(data);
        memoryCardsCache.set(cleanSlug, record);
        return record;
      }
    } catch (err) {
      console.warn("[cardDb] Supabase lookup warning:", err);
    }
  }
  const mem = memoryCardsCache.get(cleanSlug);
  if (mem) return mem;
  if (extraFallbackMap && extraFallbackMap[cleanSlug]) {
    const raw = extraFallbackMap[cleanSlug];
    if (raw?.design || raw?.elements) {
      const designObj = raw.design || raw;
      const summary = inferDesignSummary(designObj);
      return {
        slug: cleanSlug,
        cardType: "studio",
        recipientName: summary.recipientName,
        senderName: summary.senderName,
        title: summary.title,
        message: summary.message,
        occasion: summary.occasion,
        themeId: summary.themeId,
        fontPairing: summary.fontPairing,
        mediaUrls: summary.mediaUrls,
        design: designObj,
        payload: null
      };
    }
    if (raw?.senderName) {
      const normalized = normalizeIncomingCard({ slug: cleanSlug, payload: raw });
      return { slug: cleanSlug, ...normalized };
    }
  }
  const firestoreCard = await fetchFromLegacyFirestore(cleanSlug);
  if (firestoreCard) {
    memoryCardsCache.set(cleanSlug, firestoreCard);
    return firestoreCard;
  }
  return null;
}

// src/lib/server/adminSession.ts
var import_os = __toESM(require("os"), 1);
var import_path2 = __toESM(require("path"), 1);
var ADMIN_SESSION_TTL_MS = 8 * 60 * 60 * 1e3;
var ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60;
var LOCKOUT_DURATION_MS = 15 * 60 * 1e3;
var SCRYPT_MAX_MEM = 64 * 1024 * 1024;
var SESSIONS_FILE = import_path2.default.join(import_os.default.tmpdir(), "pw_admin_sessions_v2.json");

// src/lib/server/bellevueApiHandlers.ts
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

// src/lib/server/cardMetadata.ts
function escapeHtmlAttr(str) {
  return String(str || "").replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}
function buildBaseOrigin(hostHeader, protoHeader) {
  const rawHost = (hostHeader || "preciouswishes.com").trim();
  const isLocal = rawHost.includes("localhost") || rawHost.includes("127.0.0.1");
  if (isLocal) {
    return `http://${rawHost}`;
  }
  const cleanHost = rawHost.toLowerCase() === "www.preciouswishes.com" ? "preciouswishes.com" : rawHost;
  const proto = protoHeader || "https";
  return `${proto}://${cleanHost}`;
}
function buildCardOgMetadata(slug, card, origin) {
  const recipient = (card?.recipientName || "").trim();
  const sender = (card?.senderName || "").trim();
  const occasion = (card?.occasion || "").trim();
  const rawOcc = occasion.toLowerCase();
  const isNewYearTitle = rawOcc === "newyear" || rawOcc === "new-year";
  let title = "A special card just for you | PreciousWishes";
  if (isNewYearTitle) {
    title = `Happy New Year 2027${recipient ? ` for ${recipient}` : ""}${sender ? ` from ${sender}` : ""} | PreciousWishes`;
  } else if (recipient && sender) {
    title = `A special card for ${recipient} from ${sender} | PreciousWishes`;
  } else if (recipient) {
    title = `A special card for ${recipient} | PreciousWishes`;
  } else if (sender) {
    title = `${sender} sent you a special card | PreciousWishes`;
  }
  const occasionNoun = rawOcc === "newyear" || rawOcc === "new-year" ? "New Year" : occasion && occasion !== "general" && occasion !== "custom" ? occasion.replace(/-/g, " ") : "greeting";
  const isNewYear = rawOcc === "newyear" || rawOcc === "new-year";
  const description = isNewYear ? `Tap to open this Happy New Year 2027 wish from ${sender || "someone special"}.` : recipient ? `Tap to break the wax seal and open this personalized ${occasionNoun} card crafted for ${recipient}${sender ? ` by ${sender}` : ""}.` : "Tap to break the wax seal, open your animated greeting card, and read the message waiting inside.";
  const ogParams = new URLSearchParams();
  ogParams.set("slug", slug);
  if (recipient) ogParams.set("r", recipient);
  if (sender) ogParams.set("s", sender);
  if (card?.themeId) ogParams.set("theme", card.themeId);
  if (occasion) ogParams.set("occ", isNewYear ? "newyear" : occasion);
  return {
    title,
    description,
    ogImage: `${origin}/api/og?${ogParams.toString()}`,
    canonicalUrl: `${origin}/c/${encodeURIComponent(slug)}`
  };
}
function replaceOrInsertMeta(html, attrName, attrVal, content) {
  const safeContent = escapeHtmlAttr(content);
  const pattern = new RegExp(`<meta\\s+${attrName}="${attrVal}"[^>]*>`, "i");
  const tag = `<meta ${attrName}="${attrVal}" content="${safeContent}" />`;
  if (pattern.test(html)) {
    return html.replace(pattern, tag);
  }
  return html.replace("</head>", `    ${tag}
  </head>`);
}
function injectCardSeoHtml(rawHtml, slug, card, origin) {
  const meta = buildCardOgMetadata(slug, card, origin);
  let html = rawHtml.replace(/<meta\s+name="google-adsense-account"[^>]*>\s*/i, "");
  if (!html.includes('<base href="')) {
    html = html.replace("<head>", '<head>\n    <base href="/" />');
  }
  const safeTitle = escapeHtmlAttr(meta.title);
  if (/<title>.*?<\/title>/is.test(html)) {
    html = html.replace(/<title>.*?<\/title>/is, `<title>${safeTitle}</title>`);
  } else {
    html = html.replace("</head>", `    <title>${safeTitle}</title>
  </head>`);
  }
  html = replaceOrInsertMeta(html, "name", "description", meta.description);
  html = replaceOrInsertMeta(html, "name", "robots", "noindex, nofollow");
  if (/<link rel="canonical"[^>]*>/i.test(html)) {
    html = html.replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />`);
  } else {
    html = html.replace("</head>", `    <link rel="canonical" href="${escapeHtmlAttr(meta.canonicalUrl)}" />
  </head>`);
  }
  html = replaceOrInsertMeta(html, "property", "og:site_name", "PreciousWishes");
  html = replaceOrInsertMeta(html, "property", "og:type", "website");
  html = replaceOrInsertMeta(html, "property", "og:url", meta.canonicalUrl);
  html = replaceOrInsertMeta(html, "property", "og:title", meta.title);
  html = replaceOrInsertMeta(html, "property", "og:description", meta.description);
  html = replaceOrInsertMeta(html, "property", "og:image", meta.ogImage);
  html = replaceOrInsertMeta(html, "property", "og:image:secure_url", meta.ogImage);
  html = replaceOrInsertMeta(html, "property", "og:image:width", "1200");
  html = replaceOrInsertMeta(html, "property", "og:image:height", "630");
  html = replaceOrInsertMeta(html, "property", "og:image:type", "image/jpeg");
  html = replaceOrInsertMeta(html, "property", "og:image:alt", meta.title);
  html = html.replace(/<meta\s+property="twitter:[^"]*"[^>]*>\s*/gi, "");
  html = replaceOrInsertMeta(html, "name", "twitter:card", "summary_large_image");
  html = replaceOrInsertMeta(html, "name", "twitter:url", meta.canonicalUrl);
  html = replaceOrInsertMeta(html, "name", "twitter:title", meta.title);
  html = replaceOrInsertMeta(html, "name", "twitter:description", meta.description);
  html = replaceOrInsertMeta(html, "name", "twitter:image", meta.ogImage);
  html = replaceOrInsertMeta(html, "name", "twitter:image:alt", meta.title);
  if (card) {
    const safeJson = JSON.stringify(card).replace(/</g, "\\u003c");
    const preloadScript = `
    <script id="__PW_INITIAL_CARD__">window.__INITIAL_CARD__ = ${safeJson};</script>`;
    if (html.includes('id="__PW_INITIAL_CARD__"')) {
      html = html.replace(/<script id="__PW_INITIAL_CARD__"[^>]*>.*?<\/script>/is, preloadScript);
    } else {
      html = html.replace("</head>", `${preloadScript}
  </head>`);
    }
  }
  return html;
}

// api/_src/card-page.ts
var cachedTemplateHtml = null;
async function getIndexHtmlTemplate(origin) {
  if (cachedTemplateHtml) return cachedTemplateHtml;
  const candidates = [
    import_path3.default.join(process.cwd(), "dist", "spa.html"),
    import_path3.default.join(process.cwd(), "dist", "index.html"),
    import_path3.default.join(process.cwd(), "index.html")
  ];
  for (const candidate of candidates) {
    try {
      if (import_fs2.default.existsSync(candidate)) {
        const content = import_fs2.default.readFileSync(candidate, "utf8");
        if (content.includes('<div id="root">')) {
          cachedTemplateHtml = content;
          return content;
        }
      }
    } catch {
    }
  }
  let res = await fetch(`${origin}/spa.html`);
  if (!res.ok) {
    res = await fetch(`${origin}/index.html`);
  }
  if (!res.ok) {
    throw new Error(`Unable to fetch base SPA template (${res.status})`);
  }
  const fetched = await res.text();
  cachedTemplateHtml = fetched;
  return fetched;
}
async function sendNotFound(res, origin) {
  let notFoundHtml = "";
  const nfCandidates = [
    import_path3.default.join(process.cwd(), "dist", "404.html"),
    import_path3.default.join(process.cwd(), "404.html")
  ];
  for (const candidate of nfCandidates) {
    try {
      if (import_fs2.default.existsSync(candidate)) {
        notFoundHtml = import_fs2.default.readFileSync(candidate, "utf8");
        break;
      }
    } catch {
    }
  }
  if (!notFoundHtml) {
    try {
      const nfRes = await fetch(`${origin}/404.html`);
      if (nfRes.ok) notFoundHtml = await nfRes.text();
    } catch {
    }
  }
  if (!notFoundHtml) {
    notFoundHtml = '<!doctype html><html><head><meta charset="utf-8"><meta name="robots" content="noindex, nofollow"><title>Page Not Found (404) | PreciousWishes</title></head><body><h1>Page Not Found (404)</h1><p>The page you are looking for does not exist.</p><a href="/">Return Home</a></body></html>';
  } else if (/<meta\s+name="robots"/i.test(notFoundHtml)) {
    notFoundHtml = notFoundHtml.replace(/<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />');
  } else {
    notFoundHtml = notFoundHtml.replace("</head>", '    <meta name="robots" content="noindex, nofollow" />\n  </head>');
  }
  res.setHeader("Content-Type", "text/html; charset=utf-8");
  res.setHeader("Cache-Control", "no-cache");
  return res.status(404).send(notFoundHtml);
}
async function handler(req, res) {
  try {
    const slug = String(req.query?.slug || "").trim();
    const mode = String(req.query?.mode || "").trim().toLowerCase();
    const origin = buildBaseOrigin(
      req.headers?.["x-forwarded-host"] || req.headers?.host,
      req.headers?.["x-forwarded-proto"]
    );
    if (mode === "doodles-seo") {
      let doodleHtml = "";
      const doodleCandidates = [
        import_path3.default.join(process.cwd(), "dist", "doodles-seo.html"),
        import_path3.default.join(process.cwd(), "doodles-seo.html")
      ];
      for (const candidate of doodleCandidates) {
        try {
          if (import_fs2.default.existsSync(candidate)) {
            doodleHtml = import_fs2.default.readFileSync(candidate, "utf8");
            break;
          }
        } catch {
        }
      }
      if (!doodleHtml) {
        for (const urlPath of ["/doodles-seo.html", "/doodles-seo"]) {
          try {
            const dRes = await fetch(`${origin}${urlPath}`);
            if (dRes.ok) {
              doodleHtml = await dRes.text();
              break;
            }
          } catch {
          }
        }
      }
      if (!doodleHtml) {
        doodleHtml = await getIndexHtmlTemplate(origin);
      }
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache, s-maxage=300, stale-while-revalidate=600");
      return res.status(200).send(doodleHtml);
    }
    if (mode === "404") {
      return await sendNotFound(res, origin);
    }
    if (mode === "bellevue") {
      const [templateHtml2, blvCard] = await Promise.all([
        getIndexHtmlTemplate(origin),
        slug ? getBellevueCardBySlug(slug) : Promise.resolve(null)
      ]);
      if (!blvCard) {
        return await sendNotFound(res, origin);
      }
      const occMeta = BELLEVUE_OCCASIONS[blvCard.occasion] || BELLEVUE_OCCASIONS.welcome;
      const safeGuest = blvCard.guestName.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      const pageTitle = `${occMeta.ogLabel} for ${safeGuest} | Bellevue Chalets by Pushella`;
      const pageDesc = occMeta.previewMsg(blvCard.guestName).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
      const ogImg = `${origin}/assets/bellevue/bellevue-link-preview.jpg`;
      const canonical = `${origin}/bellevuechalets/${encodeURIComponent(blvCard.slug)}`;
      const safeJson = JSON.stringify(blvCard).replace(/</g, "\\u003c");
      let html = templateHtml2;
      if (!html.includes('<base href="')) {
        html = html.replace("<head>", '<head>\n    <base href="/" />');
      }
      html = html.replace(/<meta name="google-adsense-account"[^>]*>\s*/i, "").replace(/<title>.*?<\/title>/is, `<title>${pageTitle}</title>`).replace(/<meta\s+name="robots"[^>]*>/i, '<meta name="robots" content="noindex, nofollow" />').replace(/<meta\s+name="description"[^>]*>/i, `<meta name="description" content="${pageDesc}" />`).replace(/<link rel="canonical"[^>]*>/i, `<link rel="canonical" href="${canonical}" />`).replace("</head>", `
    <meta property="og:site_name" content="Bellevue Chalets by Pushella" />
    <meta property="og:type" content="website" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:title" content="${pageTitle}" />
    <meta property="og:description" content="${pageDesc}" />
    <meta property="og:image" content="${ogImg}" />
    <meta property="og:image:secure_url" content="${ogImg}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="twitter:card" content="summary_large_image" />
    <meta property="twitter:title" content="${pageTitle}" />
    <meta property="twitter:description" content="${pageDesc}" />
    <meta property="twitter:image" content="${ogImg}" />
    <script id="__PW_INITIAL_BELLEVUE__">window.__INITIAL_BELLEVUE_CARD__ = ${safeJson};</script>
  </head>`);
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      res.setHeader("Cache-Control", "no-cache");
      return res.status(200).send(html);
    }
    const [templateHtml, card] = await Promise.all([
      getIndexHtmlTemplate(origin),
      slug ? getCardBySlug(slug) : Promise.resolve(null)
    ]);
    const hasInlineCardPayload = Boolean(req.query?.card || req.query?.s || req.query?.sender || req.query?.tid);
    if (slug && !card && mode !== "doodles" && mode !== "handwritten" && !hasInlineCardPayload) {
      return await sendNotFound(res, origin);
    }
    let finalHtml = injectCardSeoHtml(templateHtml, slug, card, origin);
    if (mode === "doodles" || mode === "handwritten") {
      if (/<meta\s+name="robots"/i.test(finalHtml)) {
        finalHtml = finalHtml.replace(
          /<meta\s+name="robots"[^>]*>/i,
          '<meta name="robots" content="noindex, nofollow" />'
        );
      } else {
        finalHtml = finalHtml.replace(
          "</head>",
          '    <meta name="robots" content="noindex, nofollow" />\n  </head>'
        );
      }
      finalHtml = finalHtml.replace(/<title>.*?<\/title>/is, "<title>Someone sent you a Doodle | PreciousWishes</title>").replace(
        /<meta\s+property="og:title"[^>]*>/i,
        '<meta property="og:title" content="Someone sent you a Doodle | PreciousWishes" />'
      ).replace(
        /<meta\s+property="og:description"[^>]*>/i,
        '<meta property="og:description" content="Tap to reveal this cheerful doodle and song." />'
      );
    }
    res.setHeader("X-Robots-Tag", "noindex, nofollow");
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache, s-maxage=60, stale-while-revalidate=300");
    return res.status(200).send(finalHtml);
  } catch (err) {
    console.error("[api/card-page] Error rendering card metadata:", err);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    return res.status(200).send('<!doctype html><html><head><meta http-equiv="refresh" content="0;url=/"></head><body></body></html>');
  }
}
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
