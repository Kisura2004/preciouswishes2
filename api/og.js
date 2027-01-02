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

// api/_src/og.ts
var og_exports = {};
__export(og_exports, {
  default: () => handler
});
module.exports = __toCommonJS(og_exports);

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

// src/lib/server/ogRenderer.ts
var import_fs2 = __toESM(require("fs"), 1);
var import_path2 = __toESM(require("path"), 1);
var import_satori = __toESM(require("satori"), 1);
var import_resvg_js = require("@resvg/resvg-js");
var import_sharp = __toESM(require("sharp"), 1);
var THEME_PALETTES = {
  "vintage-letterpress": {
    id: "vintage-letterpress",
    label: "Letterpress Keepsake",
    outerBg: "#F1E9DA",
    cardBg: "#FCF8F0",
    cardBorder: "#D8C7AD",
    accentColor: "#9B1C2E",
    sealColor: "#8B1A2B",
    sealTextColor: "#FCF8F0",
    headlineColor: "#241813",
    subtextColor: "#6B5548",
    pillBg: "#EFE3D1",
    pillText: "#7D202C",
    isDark: false
  },
  "midnight-gold": {
    id: "midnight-gold",
    label: "Midnight Gold Edition",
    outerBg: "#0C0D12",
    cardBg: "#161821",
    cardBorder: "#B7933E",
    accentColor: "#E3BE62",
    sealColor: "#C9A243",
    sealTextColor: "#121318",
    headlineColor: "#FAF5E8",
    subtextColor: "#C5BCAA",
    pillBg: "#24221B",
    pillText: "#E9CA79",
    isDark: true
  },
  "botanical-linen": {
    id: "botanical-linen",
    label: "Botanical Linen",
    outerBg: "#E6ECE4",
    cardBg: "#FAFBF8",
    cardBorder: "#BFD0BA",
    accentColor: "#3E6449",
    sealColor: "#486F54",
    sealTextColor: "#FAFBF8",
    headlineColor: "#1E2D23",
    subtextColor: "#566B5C",
    pillBg: "#E8F0E5",
    pillText: "#33573E",
    isDark: false
  },
  "playful-pop": {
    id: "playful-pop",
    label: "Editorial Pop",
    outerBg: "#FFF0E5",
    cardBg: "#FFFFFF",
    cardBorder: "#1C1917",
    accentColor: "#E11D48",
    sealColor: "#F59E0B",
    sealTextColor: "#1C1917",
    headlineColor: "#18181B",
    subtextColor: "#52525B",
    pillBg: "#FFE4E8",
    pillText: "#BE123C",
    isDark: false
  },
  "terracotta-atelier": {
    id: "terracotta-atelier",
    label: "Terracotta Atelier",
    outerBg: "#EEDCCF",
    cardBg: "#FBF2EA",
    cardBorder: "#CC7E62",
    accentColor: "#B54B2E",
    sealColor: "#D4A359",
    sealTextColor: "#2B1B15",
    headlineColor: "#2B1B15",
    subtextColor: "#69463A",
    pillBg: "#F3E1D3",
    pillText: "#9A3B22",
    isDark: false
  }
};
var OCCASION_LABELS = {
  birthday: "Birthday Card",
  wedding: "Wedding Keepsake",
  anniversary: "Anniversary Note",
  "thank-you": "Thank You Card",
  thankyou: "Thank You Card",
  congratulations: "Congratulations",
  graduation: "Graduation Keepsake",
  christmas: "Holiday Greeting",
  "holidays-christmas": "Holiday Greeting",
  holidays: "Seasonal Greeting",
  "new-year": "New Year 2027",
  newyear: "New Year 2027",
  "get-well": "Thinking of You",
  getwell: "Thinking of You",
  "good-luck": "Good Luck Wish",
  goodluck: "Good Luck Wish",
  sympathy: "With Warm Sympathy",
  "family-days": "Family Keepsake"
};
function resolveOgTheme(themeId, occasion, cardType) {
  const key = (themeId || "").toLowerCase();
  const occ = (occasion || "").toLowerCase();
  const type = (cardType || "").toLowerCase();
  if (occ === "new-year" || occ === "newyear" || key.includes("newyear") || key.includes("2027")) {
    return {
      ...THEME_PALETTES["midnight-gold"],
      outerBg: "#14182B",
      cardBg: "#14182B",
      cardBorder: "#B8975A",
      accentColor: "#B8975A",
      sealColor: "#B8975A",
      sealTextColor: "#14182B",
      headlineColor: "#F2E8D5",
      subtextColor: "#DFD6C3",
      pillBg: "#1E243D",
      pillText: "#E2CB99",
      isDark: true
    };
  }
  if (type === "christmas" || occ === "christmas" || occ === "holidays-christmas") {
    return {
      ...THEME_PALETTES["vintage-letterpress"],
      outerBg: "#0E241C",
      cardBg: "#163529",
      cardBorder: "#D4AF37",
      accentColor: "#F6DF98",
      sealColor: "#B91C1C",
      sealTextColor: "#FEF2F2",
      headlineColor: "#FAF7EF",
      subtextColor: "#D6D3C9",
      pillBg: "#1F4939",
      pillText: "#FDE68A",
      isDark: true
    };
  }
  if (key.includes("midnight") || key.includes("gold") || key.includes("foil") || key === "luxury-foil" || key === "monogram-foil") {
    return THEME_PALETTES["midnight-gold"];
  }
  if (key.includes("botanical") || key.includes("fern") || key.includes("olive") || key.includes("clover") || key.includes("chamomile") || key.includes("matcha") || key.includes("pistachio")) {
    return THEME_PALETTES["botanical-linen"];
  }
  if (key.includes("pop") || key.includes("ticket") || key.includes("swiss") || key.includes("cobalt") || key === "birthday_energetic" || key === "good_luck") {
    return THEME_PALETTES["playful-pop"];
  }
  if (key.includes("terracotta") || key.includes("sienna") || key.includes("clay")) {
    return THEME_PALETTES["terracotta-atelier"];
  }
  if (key.includes("vintage") || key.includes("letterpress") || key.includes("postcard") || key.includes("polaroid") || key.includes("heirloom")) {
    return THEME_PALETTES["vintage-letterpress"];
  }
  if (occ === "wedding" || occ === "anniversary" || occ === "sympathy" || occ === "thank-you" || occ === "thankyou") {
    return THEME_PALETTES["vintage-letterpress"];
  }
  if (occ === "get-well" || occ === "getwell" || occ === "family-days") {
    return THEME_PALETTES["botanical-linen"];
  }
  if (occ === "birthday" || occ === "congratulations" || occ === "good-luck" || occ === "goodluck") {
    return THEME_PALETTES["playful-pop"];
  }
  return THEME_PALETTES["vintage-letterpress"];
}
var cachedFonts = null;
function resolveAssetPath(relCandidates) {
  const cwd = process.cwd();
  for (const rel of relCandidates) {
    const full = import_path2.default.join(cwd, rel);
    if (import_fs2.default.existsSync(full)) return full;
  }
  throw new Error(`OG font asset missing. Checked: ${relCandidates.join(", ")}`);
}
function loadFonts() {
  if (cachedFonts) return cachedFonts;
  const serifBold = import_fs2.default.readFileSync(
    resolveAssetPath([
      "api/_fonts/cormorant-700.woff",
      "node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-700-normal.woff"
    ])
  );
  const serifItalic = import_fs2.default.readFileSync(
    resolveAssetPath([
      "api/_fonts/cormorant-400-italic.woff",
      "node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-400-italic.woff"
    ])
  );
  const sansRegular = import_fs2.default.readFileSync(
    resolveAssetPath([
      "api/_fonts/jakarta-400.woff",
      "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-400-normal.woff"
    ])
  );
  const sansBold = import_fs2.default.readFileSync(
    resolveAssetPath([
      "api/_fonts/jakarta-700.woff",
      "node_modules/@fontsource/plus-jakarta-sans/files/plus-jakarta-sans-latin-700-normal.woff"
    ])
  );
  cachedFonts = { serifBold, serifItalic, sansRegular, sansBold };
  return cachedFonts;
}
function ogInputFromCard(card) {
  if (!card) return {};
  return {
    recipientName: card.recipientName,
    senderName: card.senderName,
    occasion: card.occasion,
    themeId: card.themeId,
    cardType: card.cardType,
    message: card.message
  };
}
var cachedPhotos = {};
function loadPhotoDataUrl(kind) {
  if (cachedPhotos[kind]) return cachedPhotos[kind];
  const file = kind === "bellevue" ? "bellevue-og.jpg" : kind === "charcoal" ? "og-flatlay-charcoal.jpg" : "og-flatlay-ivory.jpg";
  const candidates = [
    import_path2.default.join(process.cwd(), "api/_assets", file),
    import_path2.default.join(process.cwd(), "public/assets/envelope", file)
  ];
  for (const full of candidates) {
    if (import_fs2.default.existsSync(full)) {
      const buf = import_fs2.default.readFileSync(full);
      const url = `data:image/jpeg;base64,${buf.toString("base64")}`;
      cachedPhotos[kind] = url;
      return url;
    }
  }
  return null;
}
function buildOrganicWaxSealSvg(waxMain, waxDark, rimColor, highlightColor, size) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="${size}" height="${size}">
      <defs>
        <radialGradient id="wg" cx="38%" cy="30%" r="70%">
          <stop offset="0%" stop-color="${highlightColor}" stop-opacity="0.95" />
          <stop offset="46%" stop-color="${waxMain}" stop-opacity="1" />
          <stop offset="100%" stop-color="${waxDark}" stop-opacity="1" />
        </radialGradient>
        <radialGradient id="wi" cx="50%" cy="56%" r="52%">
          <stop offset="0%" stop-color="${waxMain}" stop-opacity="0.18" />
          <stop offset="78%" stop-color="${waxDark}" stop-opacity="0.42" />
          <stop offset="100%" stop-color="${waxDark}" stop-opacity="0.58" />
        </radialGradient>
        <filter id="ws" x="-28%" y="-28%" width="160%" height="160%">
          <feDropShadow dx="5" dy="8" stdDeviation="6.5" flood-color="#1a110a" flood-opacity="0.38" />
        </filter>
      </defs>
      <path
        filter="url(#ws)"
        d="M59 8 C75 7 90 12 100 24 C110 36 114 52 111 67 C108 82 100 96 86 105 C72 114 54 114 39 109 C24 104 13 92 9 76 C5 60 8 42 18 28 C28 14 43 9 59 8 Z"
        fill="url(#wg)"
      />
      <circle cx="60" cy="60" r="39" fill="url(#wi)" stroke="${waxDark}" stroke-width="2" opacity="0.72" />
      <circle cx="60" cy="60" r="35.5" fill="none" stroke="${rimColor}" stroke-width="1.1" opacity="0.52" />
    </svg>
  `.trim();
  return `data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}`;
}
async function renderOgImagePng(input) {
  const fonts = loadFonts();
  const theme = resolveOgTheme(input.themeId, input.occasion, input.cardType);
  const recipientRaw = (input.recipientName || "").trim();
  const senderRaw = (input.senderName || "").trim();
  const nonLatinScriptRe = /[\u0D80-\u0DFF\u0B80-\u0BFF]/;
  const recipient = nonLatinScriptRe.test(recipientRaw) ? "" : recipientRaw;
  const sender = nonLatinScriptRe.test(senderRaw) ? "" : senderRaw;
  const occasionKey = (input.occasion || "birthday").toLowerCase();
  const occasionLabel = OCCASION_LABELS[occasionKey] || theme.label;
  const sealInitial = (sender[0] || recipient[0] || "PW").toUpperCase();
  const mainTitle = recipient ? `For ${recipient}` : nonLatinScriptRe.test(recipientRaw) || nonLatinScriptRe.test(senderRaw) ? occasionLabel : "A note just for you";
  const subLine = sender ? `With warm wishes from ${sender}` : "Tap to break the wax seal";
  const isBellevue = (input.brand || "").toLowerCase() === "bellevue" || (input.themeId || "").toLowerCase().startsWith("bellevue_") || (input.occasion || "").toLowerCase().startsWith("bellevue-");
  if (isBellevue) {
    const blvPhoto = loadPhotoDataUrl("bellevue");
    const blvOcc = (input.occasion || "").replace(/^bellevue-/i, "").toLowerCase();
    const blvLabelMap = {
      birthday: "Birthday Wishes",
      honeymoon: "Honeymoon Retreat",
      anniversary: "Anniversary Wishes",
      welcome: "Welcome to Ambewela",
      "thank-you": "Warm Gratitude",
      family: "Special Celebration"
    };
    const blvOccLabel = blvLabelMap[blvOcc] || "A Private Note";
    const blvTree = {
      type: "div",
      props: {
        style: {
          position: "relative",
          width: "1200px",
          height: "630px",
          display: "flex",
          backgroundColor: "#0F1412",
          fontFamily: "Plus Jakarta Sans",
          overflow: "hidden"
        },
        children: [
          ...blvPhoto ? [
            {
              type: "img",
              props: {
                src: blvPhoto,
                width: 1200,
                height: 630,
                style: {
                  position: "absolute",
                  top: "0px",
                  left: "0px",
                  width: "1200px",
                  height: "630px",
                  objectFit: "cover"
                }
              }
            }
          ] : [],
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                inset: "0px",
                background: "linear-gradient(180deg, rgba(10,15,13,0.68) 0%, rgba(10,15,13,0.48) 50%, rgba(10,15,13,0.82) 100%)",
                display: "flex"
              }
            }
          },
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "28px",
                left: "28px",
                right: "28px",
                bottom: "28px",
                border: "1px solid rgba(200,155,60,0.55)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "48px"
              },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      fontSize: "15px",
                      letterSpacing: "5px",
                      textTransform: "uppercase",
                      color: "#DFBA62",
                      marginBottom: "12px"
                    },
                    children: "BELLEVUE CHALETS BY PUSHELLA"
                  }
                },
                {
                  type: "div",
                  props: {
                    style: {
                      width: "90px",
                      height: "1px",
                      backgroundColor: "#C89B3C",
                      marginBottom: "28px"
                    }
                  }
                },
                {
                  type: "div",
                  props: {
                    style: {
                      fontFamily: "Cormorant Garamond",
                      fontStyle: "italic",
                      fontSize: "28px",
                      color: "#EFE5CE",
                      marginBottom: "10px"
                    },
                    children: blvOccLabel
                  }
                },
                {
                  type: "div",
                  props: {
                    style: {
                      fontFamily: "Cormorant Garamond",
                      fontWeight: 700,
                      fontSize: mainTitle.length > 26 ? "54px" : "68px",
                      color: "#FFFFFF",
                      textAlign: "center",
                      lineHeight: 1.08,
                      textShadow: "0 2px 18px rgba(0,0,0,0.55)"
                    },
                    children: recipient ? `For ${recipient}` : "A Private Note for You"
                  }
                },
                {
                  type: "div",
                  props: {
                    style: {
                      fontSize: "16px",
                      letterSpacing: "2px",
                      color: "#D5CBB8",
                      marginTop: "24px",
                      textTransform: "uppercase"
                    },
                    children: "Ambewela \xB7 Sri Lanka"
                  }
                }
              ]
            }
          }
        ]
      }
    };
    const satoriFnBlv = typeof import_satori.default === "function" ? import_satori.default : typeof import_satori.default?.default === "function" ? import_satori.default.default : import_satori.default?.default?.default;
    const svgBlv = await satoriFnBlv(blvTree, {
      width: 1200,
      height: 630,
      fonts: [
        { name: "Cormorant Garamond", data: fonts.serifBold, weight: 700, style: "normal" },
        { name: "Cormorant Garamond", data: fonts.serifItalic, weight: 400, style: "italic" },
        { name: "Plus Jakarta Sans", data: fonts.sansRegular, weight: 400, style: "normal" },
        { name: "Plus Jakarta Sans", data: fonts.sansBold, weight: 700, style: "normal" }
      ]
    });
    const resvgBlv = new import_resvg_js.Resvg(svgBlv, { fitTo: { mode: "width", value: 1200 } });
    return (0, import_sharp.default)(resvgBlv.render().asPng()).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
  }
  const isDarkPhoto = theme.isDark;
  const photoUrl = loadPhotoDataUrl(isDarkPhoto ? "charcoal" : "ivory");
  const tree = isDarkPhoto ? (() => {
    const titleFontSize = mainTitle.length > 34 ? 44 : mainTitle.length > 26 ? 52 : mainTitle.length > 18 ? 60 : 68;
    const sealSize = 96;
    const sealSvgUrl = buildOrganicWaxSealSvg(
      theme.sealColor,
      "#5C4415",
      "#F6DF98",
      "#DEC06D",
      sealSize
    );
    return {
      type: "div",
      props: {
        style: {
          position: "relative",
          width: "1200px",
          height: "630px",
          display: "flex",
          backgroundColor: "#191817",
          fontFamily: "Plus Jakarta Sans",
          overflow: "hidden"
        },
        children: [
          ...photoUrl ? [
            {
              type: "img",
              props: {
                src: photoUrl,
                width: 1200,
                height: 630,
                style: {
                  position: "absolute",
                  top: "0px",
                  left: "0px",
                  width: "1200px",
                  height: "630px",
                  objectFit: "cover"
                }
              }
            }
          ] : [],
          // Subtle dark vignette for effortless champagne ink legibility
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "0px",
                left: "0px",
                width: "1200px",
                height: "630px",
                background: "radial-gradient(ellipse at 50% 45%, rgba(16,14,12,0.18) 0%, rgba(12,11,10,0.48) 100%)",
                display: "flex"
              }
            }
          },
          // Upper occasion whisper centered on charcoal flap
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "76px",
                left: "0px",
                width: "1200px",
                display: "flex",
                justifyContent: "center",
                fontFamily: "Cormorant Garamond",
                fontStyle: "italic",
                fontSize: "26px",
                letterSpacing: "2.5px",
                color: "#DFC78B"
              },
              children: occasionLabel
            }
          },
          // Main recipient calligraphy centered cleanly above the charcoal deckle edge
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "132px",
                left: "120px",
                width: "960px",
                display: "flex",
                justifyContent: "center",
                textAlign: "center",
                fontFamily: "Cormorant Garamond",
                fontWeight: 700,
                fontSize: `${titleFontSize}px`,
                lineHeight: 1.08,
                color: "#FAF4E8",
                textShadow: "0 2px 18px rgba(0,0,0,0.45)"
              },
              children: mainTitle
            }
          },
          // Organic hand-poured gold wax seal directly on the photographed flap apex (x=600, y=354)
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: `${354 - sealSize / 2}px`,
                left: `${600 - sealSize / 2}px`,
                width: `${sealSize}px`,
                height: `${sealSize}px`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              },
              children: [
                {
                  type: "img",
                  props: {
                    src: sealSvgUrl,
                    width: sealSize,
                    height: sealSize,
                    style: {
                      position: "absolute",
                      top: "0px",
                      left: "0px",
                      width: `${sealSize}px`,
                      height: `${sealSize}px`
                    }
                  }
                },
                {
                  type: "div",
                  props: {
                    style: {
                      position: "relative",
                      display: "flex",
                      fontFamily: "Cormorant Garamond",
                      fontWeight: 700,
                      fontSize: sealInitial.length > 1 ? "30px" : "40px",
                      color: theme.sealTextColor
                    },
                    children: sealInitial
                  }
                }
              ]
            }
          },
          // Sender whisper centered gracefully beneath the seal
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "434px",
                left: "140px",
                width: "920px",
                display: "flex",
                justifyContent: "center",
                textAlign: "center",
                fontFamily: "Cormorant Garamond",
                fontStyle: "italic",
                fontSize: "28px",
                color: "#E6DCC8",
                textShadow: "0 1px 12px rgba(0,0,0,0.5)"
              },
              children: subLine
            }
          },
          // Quiet domain mark
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "554px",
                left: "0px",
                width: "1200px",
                display: "flex",
                justifyContent: "center",
                fontSize: "13px",
                letterSpacing: "3.5px",
                textTransform: "uppercase",
                color: "#C7B898"
              },
              children: "preciouswishes.com"
            }
          }
        ]
      }
    };
  })() : (() => {
    const titleFontSize = mainTitle.length > 34 ? 32 : mainTitle.length > 26 ? 38 : mainTitle.length > 18 ? 44 : 50;
    const waxMain = theme.id === "botanical-linen" ? "#4A6E54" : theme.id === "terracotta-atelier" ? "#B65235" : "#8E1B2B";
    const waxDark = theme.id === "botanical-linen" ? "#2E4735" : theme.id === "terracotta-atelier" ? "#7C321D" : "#5C0E18";
    const waxRim = theme.id === "botanical-linen" ? "#D2DFCC" : theme.id === "terracotta-atelier" ? "#F3D2AE" : "#DFBE7E";
    const waxHighlight = theme.id === "botanical-linen" ? "#64896D" : theme.id === "terracotta-atelier" ? "#CF6F51" : "#A83242";
    const sealSize = 72;
    const sealSvgUrl = buildOrganicWaxSealSvg(waxMain, waxDark, waxRim, waxHighlight, sealSize);
    return {
      type: "div",
      props: {
        style: {
          position: "relative",
          width: "1200px",
          height: "630px",
          display: "flex",
          backgroundColor: "#E5DDD0",
          fontFamily: "Plus Jakarta Sans",
          overflow: "hidden"
        },
        children: [
          ...photoUrl ? [
            {
              type: "img",
              props: {
                src: photoUrl,
                width: 1200,
                height: 630,
                style: {
                  position: "absolute",
                  top: "0px",
                  left: "0px",
                  width: "1200px",
                  height: "630px",
                  objectFit: "cover"
                }
              }
            }
          ] : [],
          // Subtle italic occasion mark printed inside the bright upper cotton flap
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "188px",
                left: "360px",
                width: "480px",
                display: "flex",
                justifyContent: "center",
                fontFamily: "Cormorant Garamond",
                fontStyle: "italic",
                fontSize: "21px",
                letterSpacing: "1.8px",
                color: "#6B584A"
              },
              children: occasionLabel
            }
          },
          // Hand-poured organic wax seal placed right on the tip of the photographed deckle flap (x=598, y=296)
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: `${296 - sealSize / 2}px`,
                left: `${598 - sealSize / 2}px`,
                width: `${sealSize}px`,
                height: `${sealSize}px`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center"
              },
              children: [
                {
                  type: "img",
                  props: {
                    src: sealSvgUrl,
                    width: sealSize,
                    height: sealSize,
                    style: {
                      position: "absolute",
                      top: "0px",
                      left: "0px",
                      width: `${sealSize}px`,
                      height: `${sealSize}px`
                    }
                  }
                },
                {
                  type: "div",
                  props: {
                    style: {
                      position: "relative",
                      display: "flex",
                      fontFamily: "Cormorant Garamond",
                      fontWeight: 700,
                      fontSize: sealInitial.length > 1 ? "22px" : "29px",
                      color: "#FCF7EE"
                    },
                    children: sealInitial
                  }
                }
              ]
            }
          },
          // Letterpress recipient calligraphy centered cleanly on the lower cotton envelope body
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "356px",
                left: "340px",
                width: "520px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px"
              },
              children: [
                {
                  type: "div",
                  props: {
                    style: {
                      fontFamily: "Cormorant Garamond",
                      fontWeight: 700,
                      fontSize: `${titleFontSize}px`,
                      lineHeight: 1.06,
                      color: "#251B14",
                      display: "flex",
                      textAlign: "center"
                    },
                    children: mainTitle
                  }
                },
                {
                  type: "div",
                  props: {
                    style: {
                      fontFamily: "Cormorant Garamond",
                      fontStyle: "italic",
                      fontSize: "21px",
                      color: "#5C4A3C",
                      display: "flex",
                      textAlign: "center"
                    },
                    children: subLine
                  }
                }
              ]
            }
          },
          // Ultra-quiet domain signature resting on the raw linen table right below the envelope
          {
            type: "div",
            props: {
              style: {
                position: "absolute",
                top: "544px",
                left: "320px",
                width: "560px",
                display: "flex",
                justifyContent: "center",
                fontSize: "13px",
                letterSpacing: "3.2px",
                textTransform: "uppercase",
                color: "#4F4236"
              },
              children: "preciouswishes.com"
            }
          }
        ]
      }
    };
  })();
  const satoriFn = typeof import_satori.default === "function" ? import_satori.default : typeof import_satori.default?.default === "function" ? import_satori.default.default : import_satori.default?.default?.default;
  const svg = await satoriFn(tree, {
    width: 1200,
    height: 630,
    fonts: [
      { name: "Cormorant Garamond", data: fonts.serifBold, weight: 700, style: "normal" },
      { name: "Cormorant Garamond", data: fonts.serifItalic, weight: 400, style: "italic" },
      { name: "Plus Jakarta Sans", data: fonts.sansRegular, weight: 400, style: "normal" },
      { name: "Plus Jakarta Sans", data: fonts.sansBold, weight: 700, style: "normal" }
    ]
  });
  const resvg = new import_resvg_js.Resvg(svg, {
    fitTo: { mode: "width", value: 1200 }
  });
  const pngBuffer = resvg.render().asPng();
  return (0, import_sharp.default)(pngBuffer).jpeg({ quality: 82, mozjpeg: true }).toBuffer();
}

// api/_src/og.ts
async function handler(req, res) {
  try {
    const slug = typeof req.query?.slug === "string" ? req.query.slug.trim() : "";
    const r = typeof req.query?.r === "string" ? req.query.r : "";
    const s = typeof req.query?.s === "string" ? req.query.s : "";
    const theme = typeof req.query?.theme === "string" ? req.query.theme : "";
    const occ = typeof req.query?.occ === "string" ? req.query.occ : "";
    const brand = typeof req.query?.brand === "string" ? req.query.brand : "";
    let renderInput = {
      recipientName: r,
      senderName: s,
      themeId: theme,
      occasion: occ,
      brand
    };
    if (slug) {
      const card = await getCardBySlug(slug);
      if (card) {
        const fromCard = ogInputFromCard(card);
        renderInput = {
          recipientName: fromCard.recipientName || r,
          senderName: fromCard.senderName || s,
          themeId: fromCard.themeId || theme,
          occasion: fromCard.occasion || occ,
          cardType: fromCard.cardType,
          message: fromCard.message
        };
      }
    }
    const jpegBuffer = await renderOgImagePng(renderInput);
    res.setHeader("Content-Type", "image/jpeg");
    res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800");
    return res.status(200).send(jpegBuffer);
  } catch (err) {
    console.error("[api/og] Render error:", err);
    return res.status(500).json({ error: "Failed to render OG image" });
  }
}
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
