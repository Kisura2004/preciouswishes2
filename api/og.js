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
  const cardType = input.cardType || (payload?.theme === "deepawali" ? "deepawali" : payload?.quickWishType ? "quick_wish" : payload?.theme === "halloween" ? "halloween" : payload?.theme === "christmas" ? "christmas" : "studio");
  const recipientName = cleanStr(
    input.recipientName || payload?.recipientName || designSummary.recipientName,
    80
  );
  const senderName = cleanStr(
    input.senderName || payload?.senderName || designSummary.senderName,
    80
  );
  const defaultOccasion = cardType === "christmas" ? "christmas" : cardType === "halloween" ? "halloween" : cardType === "deepawali" ? "deepawali" : "birthday";
  const occasion = cleanStr(input.occasion || payload?.occasion || (design ? designSummary.occasion : "") || defaultOccasion, 48) || defaultOccasion;
  const themeId = cleanStr(
    input.themeId || payload?.themeId || payload?.deepawaliThemeId || payload?.halloweenThemeId || payload?.halloweenStyle || payload?.quickWishType || payload?.templateId || designSummary.themeId,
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
      const cardType = wishData.theme === "deepawali" ? "deepawali" : wishData.theme === "halloween" ? "halloween" : wishData.theme === "christmas" ? "christmas" : wishData.quickWishType || slug.startsWith("qw_") ? "quick_wish" : "holiday";
      return {
        slug,
        cardType,
        recipientName: cleanStr(wishData.recipientName, 80),
        senderName: cleanStr(wishData.senderName, 80),
        title: cleanStr(wishData.templateTitle, 120),
        message: cleanStr(wishData.customMessage, 800),
        occasion: cleanStr(wishData.occasion || wishData.theme || "birthday", 48),
        themeId: cleanStr(
          wishData.themeId || wishData.deepawaliThemeId || wishData.halloweenThemeId || wishData.quickWishType || "",
          64
        ),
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
  halloween: "Halloween Greeting",
  deepawali: "Deepawali Blessing",
  christmas: "Holiday Greeting",
  "holidays-christmas": "Holiday Greeting",
  "get-well": "Thinking of You",
  getwell: "Thinking of You",
  "good-luck": "Good Luck Wish",
  goodluck: "Good Luck Wish",
  sympathy: "With Warm Sympathy",
  festivals: "Festival Greeting",
  "family-days": "Family Keepsake"
};
function resolveOgTheme(themeId, occasion, cardType) {
  const key = (themeId || "").toLowerCase();
  const occ = (occasion || "").toLowerCase();
  const type = (cardType || "").toLowerCase();
  if (type === "halloween" || occ === "halloween") {
    return {
      ...THEME_PALETTES["midnight-gold"],
      outerBg: "#160B1E",
      cardBg: "#22112D",
      cardBorder: "#EA580C",
      accentColor: "#FB923C",
      sealColor: "#EA580C",
      sealTextColor: "#FFF7ED",
      pillBg: "#361942",
      pillText: "#FDBA74"
    };
  }
  if (type === "deepawali" || occ === "deepawali") {
    return {
      ...THEME_PALETTES["midnight-gold"],
      outerBg: "#1A0A04",
      cardBg: "#2A1106",
      cardBorder: "#F59E0B",
      accentColor: "#FBBF24",
      sealColor: "#D97706",
      sealTextColor: "#FFFBEB",
      pillBg: "#3D1908",
      pillText: "#FDE68A"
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
async function renderOgImagePng(input) {
  const fonts = loadFonts();
  const theme = resolveOgTheme(input.themeId, input.occasion, input.cardType);
  const recipient = (input.recipientName || "").trim();
  const sender = (input.senderName || "").trim();
  const occasionKey = (input.occasion || "birthday").toLowerCase();
  const occasionLabel = OCCASION_LABELS[occasionKey] || theme.label;
  const mainTitle = recipient ? `A special card for ${recipient}` : "A special card just for you";
  const titleFontSize = mainTitle.length > 44 ? 42 : mainTitle.length > 32 ? 50 : mainTitle.length > 24 ? 56 : 62;
  const subLine = sender ? `Sent with love from ${sender}` : "Tap to break the wax seal & read your message";
  const tree = {
    type: "div",
    props: {
      style: {
        width: "1200px",
        height: "630px",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.outerBg,
        fontFamily: "Plus Jakarta Sans"
      },
      children: [
        // Outer Stationery Frame (exact explicit pixel dimensions so nothing clips)
        {
          type: "div",
          props: {
            style: {
              width: "1116px",
              height: "546px",
              backgroundColor: theme.cardBg,
              border: `3px solid ${theme.cardBorder}`,
              borderRadius: "28px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              padding: "40px 52px",
              boxSizing: "border-box",
              boxShadow: theme.isDark ? "0 24px 60px rgba(0, 0, 0, 0.5)" : "0 24px 60px rgba(40, 28, 20, 0.12)"
            },
            children: [
              // Top bar: Occasion pill + Decorative Wax Seal
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    width: "1008px"
                  },
                  children: [
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          backgroundColor: theme.pillBg,
                          color: theme.pillText,
                          padding: "10px 22px",
                          borderRadius: "999px",
                          fontSize: "18px",
                          fontWeight: 700,
                          letterSpacing: "2px",
                          textTransform: "uppercase"
                        },
                        children: occasionLabel
                      }
                    },
                    // Wax Seal Emblem
                    {
                      type: "div",
                      props: {
                        style: {
                          width: "72px",
                          height: "72px",
                          borderRadius: "999px",
                          backgroundColor: theme.sealColor,
                          border: `3px solid ${theme.accentColor}`,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: theme.sealTextColor,
                          fontFamily: "Cormorant Garamond",
                          fontWeight: 700,
                          fontSize: "28px",
                          boxShadow: "0 8px 20px rgba(0,0,0,0.18)"
                        },
                        children: "PW"
                      }
                    }
                  ]
                }
              },
              // Center Hero Copy
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "center",
                    gap: "16px",
                    width: "1008px"
                  },
                  children: [
                    {
                      type: "div",
                      props: {
                        style: {
                          width: "72px",
                          height: "4px",
                          backgroundColor: theme.accentColor,
                          borderRadius: "4px",
                          display: "flex"
                        }
                      }
                    },
                    {
                      type: "div",
                      props: {
                        style: {
                          fontFamily: "Cormorant Garamond",
                          fontSize: `${titleFontSize}px`,
                          fontWeight: 700,
                          lineHeight: 1.12,
                          color: theme.headlineColor,
                          display: "flex"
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
                          fontSize: "30px",
                          fontWeight: 400,
                          color: theme.subtextColor,
                          display: "flex"
                        },
                        children: subLine
                      }
                    }
                  ]
                }
              },
              // Bottom Signature Bar
              {
                type: "div",
                props: {
                  style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    borderTop: `1px solid ${theme.cardBorder}`,
                    paddingTop: "20px",
                    width: "1008px"
                  },
                  children: [
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          alignItems: "center"
                        },
                        children: [
                          {
                            type: "div",
                            props: {
                              style: {
                                width: "12px",
                                height: "12px",
                                borderRadius: "999px",
                                backgroundColor: theme.accentColor,
                                display: "flex",
                                marginRight: "14px"
                              }
                            }
                          },
                          {
                            type: "div",
                            props: {
                              style: {
                                fontFamily: "Cormorant Garamond",
                                fontWeight: 700,
                                fontSize: "26px",
                                color: theme.headlineColor,
                                display: "flex"
                              },
                              children: "PreciousWishes"
                            }
                          },
                          {
                            type: "div",
                            props: {
                              style: {
                                fontSize: "18px",
                                color: theme.subtextColor,
                                display: "flex",
                                marginLeft: "14px"
                              },
                              children: "\u2022 Interactive 3D Keepsake Card"
                            }
                          }
                        ]
                      }
                    },
                    {
                      type: "div",
                      props: {
                        style: {
                          display: "flex",
                          alignItems: "center",
                          backgroundColor: theme.accentColor,
                          color: theme.sealTextColor,
                          padding: "10px 26px",
                          borderRadius: "999px",
                          fontSize: "18px",
                          fontWeight: 700
                        },
                        children: "Tap to Open"
                      }
                    }
                  ]
                }
              }
            ]
          }
        }
      ]
    }
  };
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
  return resvg.render().asPng();
}

// api/_src/og.ts
async function handler(req, res) {
  try {
    const slug = typeof req.query?.slug === "string" ? req.query.slug.trim() : "";
    const r = typeof req.query?.r === "string" ? req.query.r : "";
    const s = typeof req.query?.s === "string" ? req.query.s : "";
    const theme = typeof req.query?.theme === "string" ? req.query.theme : "";
    const occ = typeof req.query?.occ === "string" ? req.query.occ : "";
    let renderInput = {
      recipientName: r,
      senderName: s,
      themeId: theme,
      occasion: occ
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
    const pngBuffer = await renderOgImagePng(renderInput);
    res.setHeader("Content-Type", "image/png");
    res.setHeader("Cache-Control", "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800");
    return res.status(200).send(pngBuffer);
  } catch (err) {
    console.error("[api/og] Render error:", err);
    return res.status(500).json({ error: "Failed to render OG image" });
  }
}
if(module.exports&&typeof module.exports.default==='function'){const _d=module.exports.default;Object.assign(_d,module.exports);module.exports=_d;}
