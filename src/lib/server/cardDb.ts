import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import type { CardDesign, StoredCardRecord, StoredCardType } from '../../types';

// Load local env files when running outside Vite/Vercel injected runtime (zero external deps)
let envLoaded = false;
function ensureEnvLoaded() {
  if (envLoaded) return;
  envLoaded = true;
  if (process.env.VERCEL) return;
  try {
    const cwd = process.cwd();
    for (const fileName of ['.env.local', '.env']) {
      const fullPath = path.join(cwd, fileName);
      if (!fs.existsSync(fullPath)) continue;
      const lines = fs.readFileSync(fullPath, 'utf8').split(/\r?\n/);
      for (const rawLine of lines) {
        const line = rawLine.trim();
        if (!line || line.startsWith('#')) continue;
        const eqIdx = line.indexOf('=');
        if (eqIdx <= 0) continue;
        const key = line.slice(0, eqIdx).trim();
        let val = line.slice(eqIdx + 1).trim();
        if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
          val = val.slice(1, -1);
        }
        if (process.env[key] === undefined) {
          process.env[key] = val;
        }
      }
    }
  } catch {
    // Ignore local env loading errors in constrained environments
  }
}

const SLUG_ALPHABET = '23456789abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ';
const DEFAULT_SLUG_LENGTH = 7;

let cachedSupabase: SupabaseClient | null = null;
const memoryCardsCache = new Map<string, StoredCardRecord>();

export function getSupabaseAdmin(): SupabaseClient | null {
  ensureEnvLoaded();
  if (cachedSupabase) return cachedSupabase;

  const supabaseUrl =
    process.env.VITE_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    process.env.SUPABASE_URL;
  const serviceKey =
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.VITE_SUPABASE_PUBLISHABLE_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !serviceKey) return null;

  cachedSupabase = createClient(supabaseUrl, serviceKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  return cachedSupabase;
}

export function isValidSlug(raw: string): boolean {
  return typeof raw === 'string' && /^[A-Za-z0-9_-]{4,32}$/.test(raw.trim());
}

export function generateSafeSlug(length = DEFAULT_SLUG_LENGTH): string {
  let out = '';
  for (let i = 0; i < length; i++) {
    out += SLUG_ALPHABET.charAt(crypto.randomInt(0, SLUG_ALPHABET.length));
  }
  return out;
}

function cleanStr(val: unknown, maxLen = 200): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export function inferDesignSummary(design?: CardDesign | null): {
  recipientName: string;
  senderName: string;
  title: string;
  message: string;
  occasion: string;
  themeId: string;
  fontPairing: string;
  mediaUrls: string[];
} {
  if (!design) {
    return {
      recipientName: '',
      senderName: '',
      title: '',
      message: '',
      occasion: 'birthday',
      themeId: '',
      fontPairing: '',
      mediaUrls: [],
    };
  }

  const elements = Array.isArray(design.elements) ? design.elements : [];
  const textEls = elements.filter((e) => e.type === 'text' && e.text);
  const headlineEl =
    elements.find(
      (e) =>
        e.id?.endsWith('-hl') ||
        e.id?.includes('headline') ||
        e.id === 'init_title' ||
        (e.type === 'text' && (e.fontSize || 0) >= 22)
    ) || textEls[0];

  const messageEl =
    elements.find(
      (e) =>
        (e.id?.endsWith('-msg') || e.id?.includes('message') || e.id === 'init_msg') &&
        e.id !== headlineEl?.id
    ) ||
    textEls.find((e) => e.id !== headlineEl?.id) ||
    textEls[1];

  const mediaUrls: string[] = [];
  if (typeof design.backgroundImage === 'string' && /^https?:\/\//i.test(design.backgroundImage)) {
    mediaUrls.push(design.backgroundImage);
  }
  if (typeof design.coverImage === 'string' && /^https?:\/\//i.test(design.coverImage)) {
    mediaUrls.push(design.coverImage);
  }
  for (const el of elements) {
    if (el.type === 'image' && typeof el.src === 'string' && /^https?:\/\//i.test(el.src)) {
      if (!mediaUrls.includes(el.src)) mediaUrls.push(el.src);
    }
  }
  if (Array.isArray(design.mediaUrls)) {
    for (const u of design.mediaUrls) {
      if (typeof u === 'string' && u.trim() && !mediaUrls.includes(u.trim())) {
        mediaUrls.push(u.trim());
      }
    }
  }

  return {
    recipientName: cleanStr(design.recipientName, 80),
    senderName: cleanStr(design.senderName || (design as any).title, 80),
    title: cleanStr(design.coverTitle || headlineEl?.text, 120),
    message: cleanStr(messageEl?.text, 600),
    occasion: cleanStr(design.occasion || 'birthday', 48) || 'birthday',
    themeId: cleanStr(design.themeId || design.layoutVariant || '', 64),
    fontPairing: cleanStr(design.fontPairing || '', 48),
    mediaUrls: mediaUrls.slice(0, 12),
  };
}

export interface SaveCardInput {
  slug?: string;
  id?: string;
  cardType?: StoredCardType;
  recipientName?: string;
  senderName?: string;
  title?: string;
  message?: string;
  occasion?: string;
  themeId?: string;
  fontPairing?: string;
  mediaUrls?: string[];
  design?: CardDesign | null;
  payload?: Record<string, any> | null;
}

export function normalizeIncomingCard(input: SaveCardInput): Omit<StoredCardRecord, 'slug' | 'createdAt' | 'views'> & { requestedSlug?: string } {
  const design = input.design || null;
  const designSummary = inferDesignSummary(design);
  const payload = input.payload || null;

  const cardType: StoredCardType =
    input.cardType ||
    (payload?.quickWishType
      ? 'quick_wish'
      : payload?.theme === 'christmas'
        ? 'christmas'
        : 'studio');

  const recipientName = cleanStr(
    input.recipientName || payload?.recipientName || designSummary.recipientName,
    80
  );
  const senderName = cleanStr(
    input.senderName || payload?.senderName || designSummary.senderName,
    80
  );
  const defaultOccasion = cardType === 'christmas' ? 'christmas' : 'birthday';
  const occasion =
    cleanStr(input.occasion || payload?.occasion || (design ? designSummary.occasion : '') || defaultOccasion, 48) ||
    defaultOccasion;
  const themeId = cleanStr(
    input.themeId ||
      payload?.themeId ||
      payload?.quickWishType ||
      payload?.templateId ||
      designSummary.themeId,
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

  const mediaUrls = Array.isArray(input.mediaUrls)
    ? input.mediaUrls.filter((u) => typeof u === 'string' && u.trim()).slice(0, 12)
    : designSummary.mediaUrls;

  // Keep studio design synchronized with top-level metadata
  const enrichedDesign: CardDesign | null = design
    ? {
        ...design,
        aspectRatio: 'portrait',
        ...(recipientName ? { recipientName } : {}),
        ...(senderName ? { senderName } : {}),
        ...(themeId ? { themeId } : {}),
        ...(fontPairing ? { fontPairing } : {}),
        ...(mediaUrls.length > 0 ? { mediaUrls } : {}),
      }
    : null;

  const requestedCandidate = cleanStr(input.slug || input.id || '', 32);

  return {
    requestedSlug: isValidSlug(requestedCandidate) ? requestedCandidate : undefined,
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
    payload,
  };
}

function rowToRecord(row: any): StoredCardRecord {
  return {
    slug: row.slug,
    cardType: (row.card_type || 'studio') as StoredCardType,
    recipientName: row.recipient_name || '',
    senderName: row.sender_name || '',
    title: row.title || '',
    message: row.message || '',
    occasion: row.occasion || 'birthday',
    themeId: row.theme_id || '',
    fontPairing: row.font_pairing || '',
    mediaUrls: Array.isArray(row.media_urls) ? row.media_urls : [],
    design: row.design || null,
    payload: row.payload || null,
    views: typeof row.views === 'number' ? row.views : 0,
    createdAt: row.created_at || new Date().toISOString(),
  };
}

export async function saveCardToDb(input: SaveCardInput): Promise<{ slug: string; card: StoredCardRecord; persistedToDb: boolean }> {
  const normalized = normalizeIncomingCard(input);
  const supabase = getSupabaseAdmin();
  const createdAt = new Date().toISOString();

  // Retry up to 5 times if an auto-generated slug hits a primary-key collision
  const maxAttempts = normalized.requestedSlug ? 1 : 5;
  let lastError: unknown = null;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const slug =
      attempt === 0 && normalized.requestedSlug
        ? normalized.requestedSlug
        : generateSafeSlug(DEFAULT_SLUG_LENGTH);

    const record: StoredCardRecord = {
      slug,
      cardType: normalized.cardType,
      recipientName: normalized.recipientName,
      senderName: normalized.senderName,
      title: normalized.title,
      message: normalized.message,
      occasion: normalized.occasion,
      themeId: normalized.themeId,
      fontPairing: normalized.fontPairing,
      mediaUrls: normalized.mediaUrls,
      design: normalized.design,
      payload: normalized.payload
        ? { ...normalized.payload, id: slug, slug }
        : null,
      views: 0,
      createdAt,
    };

    if (supabase) {
      try {
        const dbRow = {
          slug: record.slug,
          card_type: record.cardType,
          recipient_name: record.recipientName,
          sender_name: record.senderName,
          title: record.title,
          message: record.message,
          occasion: record.occasion,
          theme_id: record.themeId,
          font_pairing: record.fontPairing || '',
          media_urls: record.mediaUrls || [],
          design: record.design || null,
          payload: record.payload || null,
          updated_at: createdAt,
        };

        // If caller explicitly supplied an ID/slug (e.g. legacy caller), upsert cleanly; otherwise insert to enforce collision check
        const query = normalized.requestedSlug
          ? supabase.from('cards').upsert(dbRow, { onConflict: 'slug' })
          : supabase.from('cards').insert(dbRow);

        const { error } = await query;
        if (!error) {
          memoryCardsCache.set(slug, record);
          return { slug, card: record, persistedToDb: true };
        }

        // 23505 = unique_violation -> retry with a fresh slug
        if ((error as any).code === '23505' && !normalized.requestedSlug) {
          lastError = error;
          continue;
        }
        lastError = error;
        console.warn('[cardDb] Supabase insert warning:', error.message);
      } catch (err) {
        lastError = err;
        console.warn('[cardDb] Supabase request failed:', err);
      }
    }

    // Store in process memory fallback so offline/local testing works cleanly
    if (!memoryCardsCache.has(slug) || normalized.requestedSlug) {
      memoryCardsCache.set(slug, record);
      return { slug, card: record, persistedToDb: false };
    }
  }

  // Final safety fallback
  const fallbackSlug = generateSafeSlug(8);
  const fallbackRecord: StoredCardRecord = {
    slug: fallbackSlug,
    cardType: normalized.cardType,
    recipientName: normalized.recipientName,
    senderName: normalized.senderName,
    title: normalized.title,
    message: normalized.message,
    occasion: normalized.occasion,
    themeId: normalized.themeId,
    fontPairing: normalized.fontPairing,
    mediaUrls: normalized.mediaUrls,
    design: normalized.design,
    payload: normalized.payload,
    views: 0,
    createdAt,
  };
  if (lastError) {
    console.warn('[cardDb] Falling back to in-memory cache after error:', lastError);
  }
  memoryCardsCache.set(fallbackSlug, fallbackRecord);
  return { slug: fallbackSlug, card: fallbackRecord, persistedToDb: false };
}

const LEGACY_FIRESTORE_BASE =
  'https://firestore.googleapis.com/v1/projects/ai-studio-applet-webapp-25985/databases/ai-studio-preciouswishes-0e845a06-c331-4128-a02a-91829b9f9a5c/documents';

function decodeFirestoreValue(val: any): any {
  if (!val || typeof val !== 'object') return undefined;
  if ('stringValue' in val) return val.stringValue;
  if ('integerValue' in val) return Number(val.integerValue);
  if ('doubleValue' in val) return Number(val.doubleValue);
  if ('booleanValue' in val) return Boolean(val.booleanValue);
  if ('nullValue' in val) return null;
  if ('arrayValue' in val) {
    return Array.isArray(val.arrayValue?.values) ? val.arrayValue.values.map(decodeFirestoreValue) : [];
  }
  if ('mapValue' in val) {
    const out: Record<string, any> = {};
    const fields = val.mapValue?.fields || {};
    for (const [k, v] of Object.entries(fields)) {
      out[k] = decodeFirestoreValue(v);
    }
    return out;
  }
  return undefined;
}

async function fetchFirestoreDocRest(collectionName: string, slug: string): Promise<Record<string, any> | null> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 2000);
  try {
    const res = await fetch(`${LEGACY_FIRESTORE_BASE}/${collectionName}/${encodeURIComponent(slug)}`, {
      signal: controller.signal,
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { fields?: Record<string, any> };
    if (!json?.fields) return null;
    const decoded: Record<string, any> = {};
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

async function fetchFromLegacyFirestore(slug: string): Promise<StoredCardRecord | null> {
  try {
    const sharedData = await fetchFirestoreDocRest('shared_cards', slug);
    if (sharedData?.design) {
      const summary = inferDesignSummary(sharedData.design);
      return {
        slug,
        cardType: 'studio',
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
        createdAt: sharedData.createdAt || new Date().toISOString(),
      };
    }

    const wishData = await fetchFirestoreDocRest('interactive_wishes', slug);
    if (wishData) {
      const cardType: StoredCardType =
        wishData.theme === 'christmas'
          ? 'christmas'
          : wishData.quickWishType || slug.startsWith('qw_')
            ? 'quick_wish'
            : 'holiday';
      return {
        slug,
        cardType,
        recipientName: cleanStr(wishData.recipientName, 80),
        senderName: cleanStr(wishData.senderName, 80),
        title: cleanStr(wishData.templateTitle, 120),
        message: cleanStr(wishData.customMessage, 800),
        occasion: cleanStr(wishData.occasion || wishData.theme || 'birthday', 48),
        themeId: cleanStr(wishData.themeId || wishData.quickWishType || '', 64),
        design: null,
        payload: wishData,
        createdAt: wishData.createdAt || new Date().toISOString(),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export async function getCardBySlug(
  slug: string,
  extraFallbackMap?: Record<string, any>
): Promise<StoredCardRecord | null> {
  if (!isValidSlug(slug)) return null;
  const cleanSlug = slug.trim();

  // 1. Primary store: Supabase Postgres (`cards` table)
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('cards')
        .select('*')
        .eq('slug', cleanSlug)
        .maybeSingle();

      if (!error && data) {
        const record = rowToRecord(data);
        memoryCardsCache.set(cleanSlug, record);
        return record;
      }
    } catch (err) {
      console.warn('[cardDb] Supabase lookup warning:', err);
    }
  }

  // 2. Process memory cache (dev / fallback resilience)
  const mem = memoryCardsCache.get(cleanSlug);
  if (mem) return mem;

  // 3. Optional Express /tmp cache fallback
  if (extraFallbackMap && extraFallbackMap[cleanSlug]) {
    const raw = extraFallbackMap[cleanSlug];
    if (raw?.design || raw?.elements) {
      const designObj = raw.design || raw;
      const summary = inferDesignSummary(designObj);
      return {
        slug: cleanSlug,
        cardType: 'studio',
        recipientName: summary.recipientName,
        senderName: summary.senderName,
        title: summary.title,
        message: summary.message,
        occasion: summary.occasion,
        themeId: summary.themeId,
        fontPairing: summary.fontPairing,
        mediaUrls: summary.mediaUrls,
        design: designObj,
        payload: null,
      };
    }
    if (raw?.senderName) {
      const normalized = normalizeIncomingCard({ slug: cleanSlug, payload: raw });
      return { slug: cleanSlug, ...normalized };
    }
  }

  // 4. Legacy Firebase Firestore fallback for pre-upgrade cards
  const firestoreCard = await fetchFromLegacyFirestore(cleanSlug);
  if (firestoreCard) {
    memoryCardsCache.set(cleanSlug, firestoreCard);
    return firestoreCard;
  }

  return null;
}

export function cacheMemoryCard(slug: string, card: StoredCardRecord) {
  memoryCardsCache.set(slug, card);
}

export interface CardCreationAnalytics {
  totalCards: number;
  totalViews: number;
  handwrittenCards: number;
  created24h: number;
  created7d: number;
  created30d: number;
  byType: Array<{ label: string; count: number }>;
  byOccasion: Array<{ label: string; count: number }>;
  dailyLast14: Array<{ date: string; count: number }>;
}

/**
 * Returns strictly aggregate numeric counts only.
 * Never reads or returns names, messages, slugs, images, or card payloads.
 */
export async function getCardCreationAnalytics(): Promise<CardCreationAnalytics> {
  const supabase = getSupabaseAdmin();
  const empty: CardCreationAnalytics = {
    totalCards: 0,
    totalViews: 0,
    handwrittenCards: 0,
    created24h: 0,
    created7d: 0,
    created30d: 0,
    byType: [],
    byOccasion: [],
    dailyLast14: [],
  };
  if (!supabase) return empty;

  const { data, error } = await supabase
    .from('cards')
    .select('card_type, theme_id, occasion, views, created_at')
    .order('created_at', { ascending: false })
    .limit(5000);

  if (error || !Array.isArray(data)) return empty;

  const now = Date.now();
  const DAY_MS = 24 * 60 * 60 * 1000;
  let totalViews = 0;
  let handwrittenCards = 0;
  let created24h = 0;
  let created7d = 0;
  let created30d = 0;
  const typeCounts = new Map<string, number>();
  const occCounts = new Map<string, number>();
  const dailyMap = new Map<string, number>();

  // Pre-seed last 14 UTC dates so chart always has a smooth 14-day axis
  for (let i = 13; i >= 0; i--) {
    const d = new Date(now - i * DAY_MS).toISOString().slice(0, 10);
    dailyMap.set(d, 0);
  }

  for (const row of data) {
    const views = Number((row as any).views) || 0;
    totalViews += views;
    if (
      (row as any).theme_id === 'doodles' ||
      (row as any).theme_id === 'christmas-handwritten' ||
      (row as any).card_type === 'doodles'
    ) {
      handwrittenCards += 1;
    }

    const typeKey = String((row as any).card_type || 'studio').trim() || 'studio';
    typeCounts.set(typeKey, (typeCounts.get(typeKey) || 0) + 1);

    const occKey = String((row as any).occasion || 'other').trim().toLowerCase() || 'other';
    occCounts.set(occKey, (occCounts.get(occKey) || 0) + 1);

    const createdMs = Date.parse(String((row as any).created_at || ''));
    if (Number.isFinite(createdMs)) {
      const age = now - createdMs;
      if (age <= DAY_MS) created24h += 1;
      if (age <= 7 * DAY_MS) created7d += 1;
      if (age <= 30 * DAY_MS) created30d += 1;
      const dayKey = new Date(createdMs).toISOString().slice(0, 10);
      if (dailyMap.has(dayKey)) {
        dailyMap.set(dayKey, (dailyMap.get(dayKey) || 0) + 1);
      }
    }
  }

  const sortDesc = (map: Map<string, number>) =>
    Array.from(map.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count);

  return {
    totalCards: data.length,
    totalViews,
    handwrittenCards,
    created24h,
    created7d,
    created30d,
    byType: sortDesc(typeCounts),
    byOccasion: sortDesc(occCounts).slice(0, 8),
    dailyLast14: Array.from(dailyMap.entries()).map(([date, count]) => ({ date, count })),
  };
}

export async function incrementCardViews(slug: string): Promise<void> {
  if (!isValidSlug(slug)) return;
  const supabase = getSupabaseAdmin();
  if (!supabase) return;
  try {
    const { data } = await supabase.from('cards').select('views').eq('slug', slug).maybeSingle();
    if (data) {
      await supabase
        .from('cards')
        .update({ views: (Number(data.views) || 0) + 1 })
        .eq('slug', slug);
    }
  } catch {
    // Non-fatal analytics update
  }
}
