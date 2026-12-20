import crypto from 'crypto';
import { getSupabaseWeddingAdmin } from '../supabase-wedding';
import {
  autoSlugFromCoupleNames,
  normalizeWeddingCustomization,
  validateWeddingSlug,
  WeddingCoverMode,
  WeddingDesignTheme,
  WeddingGuestRecord,
  WeddingPageCustomization,
  WeddingRecord,
  WeddingRsvpStatus,
  WeddingScheduleItem,
  WeddingStatsSummary,
  WeddingWithStats,
} from '../weddingTypes';

const ALLOWED_THEMES = new Set<WeddingDesignTheme>([
  'kandyan',
  'traditional',
  'western',
  'military',
  'ivory-letterpress',
  'emerald-foil',
  'botanical-linen',
  'editorial-minimal',
]);

const WEDDING_COVER_BUCKET = 'wedding-covers';
const MAX_COVER_IMAGE_BYTES = 750 * 1024; // Enforces fast edge-cached WebP payloads
let coverBucketReadyPromise: Promise<void> | null = null;

function normalizeTheme(raw?: string): WeddingDesignTheme {
  const val = (raw || '').trim() as WeddingDesignTheme;
  return ALLOWED_THEMES.has(val) ? val : 'kandyan';
}

function cleanCoverImageUrl(raw: unknown): string {
  if (typeof raw !== 'string') return '';
  const trimmed = raw.trim().slice(0, 1000);
  if (!trimmed) return '';
  if (/^\/(?!\/)/.test(trimmed)) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    // Reject invalid URLs
  }
  return '';
}

function getExpectedSupabaseOrigin(): string {
  const supabaseUrl =
    process.env.SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    '';
  try {
    return supabaseUrl ? new URL(supabaseUrl).origin : '';
  } catch {
    return '';
  }
}

function validateAllowedCoverUrlForWrite(raw: unknown, slug: string): string {
  const cleaned = cleanCoverImageUrl(raw);
  if (!cleaned) return '';
  if (cleaned.startsWith('/assets/weddings/')) {
    return cleaned;
  }
  const expectedOrigin = getExpectedSupabaseOrigin();
  try {
    const parsed = new URL(cleaned);
    const expectedPrefix = `/storage/v1/object/public/${WEDDING_COVER_BUCKET}/${slug}/`;
    if (expectedOrigin && parsed.origin === expectedOrigin && parsed.pathname.startsWith(expectedPrefix)) {
      return cleaned;
    }
  } catch {
    // reject invalid URL
  }
  throw new WeddingApiError(
    400,
    'Cover image URL must point to a managed wedding cover asset or uploaded cover photo.'
  );
}

function normalizeCoverMode(raw?: unknown, coverUrl?: string): WeddingCoverMode {
  if (raw === 'image' && coverUrl && coverUrl.length > 0) {
    return 'image';
  }
  return 'pattern';
}

function verifyImageMagicBytes(buffer: Buffer, mime: string): boolean {
  if (mime === 'image/webp') {
    return (
      buffer.length >= 12 &&
      buffer.toString('ascii', 0, 4) === 'RIFF' &&
      buffer.toString('ascii', 8, 12) === 'WEBP'
    );
  }
  if (mime === 'image/jpeg') {
    return buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  }
  if (mime === 'image/png') {
    return (
      buffer.length >= 8 &&
      buffer[0] === 0x89 &&
      buffer[1] === 0x50 &&
      buffer[2] === 0x4e &&
      buffer[3] === 0x47 &&
      buffer[4] === 0x0d &&
      buffer[5] === 0x0a &&
      buffer[6] === 0x1a &&
      buffer[7] === 0x0a
    );
  }
  if (mime === 'image/avif') {
    if (buffer.length < 12 || buffer.toString('ascii', 4, 8) !== 'ftyp') return false;
    const brandWindow = buffer.toString('ascii', 8, Math.min(buffer.length, 32));
    return brandWindow.includes('avif') || brandWindow.includes('avis');
  }
  return false;
}

async function ensureWeddingCoverBucket(): Promise<void> {
  if (coverBucketReadyPromise) return coverBucketReadyPromise;
  coverBucketReadyPromise = (async () => {
    try {
      const supabase = getSupabaseWeddingAdmin();
      const { data: existing, error: getErr } = await supabase.storage.getBucket(WEDDING_COVER_BUCKET);
      if (existing && !getErr) return;

      const { error: createErr } = await supabase.storage.createBucket(WEDDING_COVER_BUCKET, {
        public: true,
        fileSizeLimit: 2 * 1024 * 1024,
        allowedMimeTypes: ['image/webp', 'image/jpeg', 'image/png', 'image/avif'],
      });
      if (createErr && !/already exists/i.test(createErr.message || '')) {
        throw new WeddingApiError(500, createErr.message || 'Failed to prepare wedding cover storage.');
      }
    } catch (err) {
      coverBucketReadyPromise = null;
      throw err;
    }
  })();
  return coverBucketReadyPromise;
}

export async function uploadWeddingAssetDataUrl(
  weddingId: string,
  dataUrl: string,
  kind = 'asset'
): Promise<string> {
  const supabase = getSupabaseWeddingAdmin();
  const { data: curr, error: currErr } = await supabase
    .from('weddings')
    .select('slug')
    .eq('id', weddingId)
    .maybeSingle();
  if (currErr) throw new WeddingApiError(500, currErr.message);
  if (!curr) throw new WeddingApiError(404, 'Wedding not found.');
  const safeKind = kind.replace(/[^a-z0-9_-]/gi, '').slice(0, 20) || 'asset';
  return uploadWeddingCoverDataUrl((curr as { slug: string }).slug, dataUrl, safeKind);
}

async function uploadWeddingCoverDataUrl(
  slug: string,
  dataUrl: string,
  kindPrefix = ''
): Promise<string> {
  const match = /^data:(image\/(?:webp|jpeg|jpg|png|avif));base64,([A-Za-z0-9+/=\s]+)$/i.exec(
    (dataUrl || '').trim()
  );
  if (!match) {
    throw new WeddingApiError(
      400,
      'Invalid cover image encoding. Please upload a JPG, PNG, WebP, or AVIF image.'
    );
  }

  const rawMime = match[1].toLowerCase();
  const mime = rawMime === 'image/jpg' ? 'image/jpeg' : rawMime;
  const extMap: Record<string, string> = {
    'image/webp': 'webp',
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/avif': 'avif',
  };
  const ext = extMap[mime] || 'webp';
  const buffer = Buffer.from(match[2].replace(/\s+/g, ''), 'base64');

  if (!buffer.length || buffer.length > MAX_COVER_IMAGE_BYTES) {
    throw new WeddingApiError(
      400,
      'Cover image exceeds optimized 750 KB budget. Please re-select the photo to auto-optimize.'
    );
  }

  if (!verifyImageMagicBytes(buffer, mime)) {
    throw new WeddingApiError(
      400,
      'Uploaded cover bytes do not match the declared image format.'
    );
  }

  await ensureWeddingCoverBucket();
  const supabase = getSupabaseWeddingAdmin();
  const suffix = kindPrefix ? `${kindPrefix}-` : '';
  const filePath = `${slug}/${slug}-${suffix}${crypto.randomBytes(4).toString('hex')}.${ext}`;

  const { error: upErr } = await supabase.storage.from(WEDDING_COVER_BUCKET).upload(filePath, buffer, {
    contentType: mime,
    cacheControl: '31536000',
    upsert: true,
  });

  if (upErr) {
    throw new WeddingApiError(500, upErr.message || 'Failed to store optimized wedding cover.');
  }

  const { data } = supabase.storage.from(WEDDING_COVER_BUCKET).getPublicUrl(filePath);
  if (!data?.publicUrl) {
    throw new WeddingApiError(500, 'Could not resolve public URL for wedding cover image.');
  }
  return data.publicUrl;
}

async function deleteManagedCoverByUrl(
  coverUrl?: string | null,
  expectedSlug?: string
): Promise<void> {
  if (!coverUrl) return;
  try {
    const parsed = new URL(coverUrl);
    const expectedOrigin = getExpectedSupabaseOrigin();
    if (expectedOrigin && parsed.origin !== expectedOrigin) {
      return;
    }
    const marker = `/storage/v1/object/public/${WEDDING_COVER_BUCKET}/`;
    const idx = parsed.pathname.indexOf(marker);
    if (idx < 0) return;
    const objectPath = decodeURIComponent(parsed.pathname.slice(idx + marker.length) || '');
    if (!objectPath) return;
    if (expectedSlug && !objectPath.startsWith(`${expectedSlug}/`)) {
      return;
    }
    const supabase = getSupabaseWeddingAdmin();
    await supabase.storage.from(WEDDING_COVER_BUCKET).remove([objectPath]);
  } catch {
    // Non-fatal cleanup error (handles malformed URLs / URIError safely)
  }
}

function cleanText(val: unknown, maxLen = 400): string {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

function normalizeSchedule(raw: unknown): WeddingScheduleItem[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .map((item) => ({
      time: cleanText((item as any)?.time, 40),
      title: cleanText((item as any)?.title, 120),
      description: cleanText((item as any)?.description, 320),
    }))
    .filter((item) => item.time || item.title);
}

export interface CreateGuestInput {
  full_name: string;
  table_number: string;
  seat_count: number;
  guest_group?: string;
}

export interface CreateWeddingInput {
  slug?: string;
  couple_names: string;
  event_date: string;
  event_time: string;
  venue_name: string;
  venue_address: string;
  venue_map_url: string;
  dress_code: string;
  welcome_message: string;
  schedule: WeddingScheduleItem[];
  design_theme: WeddingDesignTheme;
  cover_mode?: WeddingCoverMode;
  cover_image_url?: string;
  cover_image_data?: string;
  dietary_enabled?: boolean;
  guests: CreateGuestInput[];
}

export class WeddingApiError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function listWeddingsWithStats(): Promise<WeddingWithStats[]> {
  const supabase = getSupabaseWeddingAdmin();

  const { data: weddings, error: weddingErr } = await supabase
    .from('weddings')
    .select('*')
    .order('created_at', { ascending: false });

  if (weddingErr) {
    throw new WeddingApiError(500, weddingErr.message || 'Failed to load weddings.');
  }

  const rows = (weddings || []) as WeddingRecord[];
  if (rows.length === 0) return [];

  const weddingIds = rows.map((r) => r.id);
  const { data: guestRows, error: guestErr } = await supabase
    .from('wedding_guests')
    .select('wedding_id, seat_count, rsvp_status, attending_count')
    .in('wedding_id', weddingIds);

  if (guestErr) {
    throw new WeddingApiError(500, guestErr.message || 'Failed to load RSVP statistics.');
  }

  const statsMap = new Map<string, WeddingStatsSummary>();
  for (const w of rows) {
    statsMap.set(w.id, {
      totalGuests: 0,
      totalReservedSeats: 0,
      attendingParties: 0,
      attendingHeads: 0,
      declinedParties: 0,
      pendingParties: 0,
    });
  }

  for (const g of guestRows || []) {
    const s = statsMap.get(g.wedding_id);
    if (!s) continue;
    s.totalGuests += 1;
    s.totalReservedSeats += Number(g.seat_count) || 0;
    if (g.rsvp_status === 'attending') {
      s.attendingParties += 1;
      s.attendingHeads += Number(g.attending_count) || 0;
    } else if (g.rsvp_status === 'declined') {
      s.declinedParties += 1;
    } else {
      s.pendingParties += 1;
    }
  }

  return rows.map((w) => {
    const cleanCoverUrl = cleanCoverImageUrl((w as any).cover_image_url);
    return {
      ...w,
      schedule: Array.isArray(w.schedule) ? w.schedule : [],
      design_theme: normalizeTheme(w.design_theme),
      cover_mode: normalizeCoverMode((w as any).cover_mode, cleanCoverUrl),
      cover_image_url: cleanCoverUrl,
      customization: normalizeWeddingCustomization((w as any).customization),
      stats: statsMap.get(w.id)!,
    };
  });
}

export async function getWeddingExportData(weddingId: string): Promise<{
  wedding: WeddingRecord;
  guests: WeddingGuestRecord[];
}> {
  const supabase = getSupabaseWeddingAdmin();

  const { data: wedding, error: wErr } = await supabase
    .from('weddings')
    .select('*')
    .eq('id', weddingId)
    .maybeSingle();

  if (wErr) throw new WeddingApiError(500, wErr.message);
  if (!wedding) throw new WeddingApiError(404, 'Wedding not found.');

  const { data: guests, error: gErr } = await supabase
    .from('wedding_guests')
    .select('*')
    .eq('wedding_id', weddingId)
    .order('table_number', { ascending: true })
    .order('full_name', { ascending: true });

  if (gErr) throw new WeddingApiError(500, gErr.message);

  const rawWedding = wedding as WeddingRecord;
  const cleanCoverUrl = cleanCoverImageUrl((rawWedding as any).cover_image_url);

  return {
    wedding: {
      ...rawWedding,
      design_theme: normalizeTheme(rawWedding.design_theme),
      cover_mode: normalizeCoverMode((rawWedding as any).cover_mode, cleanCoverUrl),
      cover_image_url: cleanCoverUrl,
    },
    guests: (guests || []) as WeddingGuestRecord[],
  };
}

export async function createWeddingWithGuests(
  input: CreateWeddingInput
): Promise<WeddingWithStats> {
  const coupleNames = cleanText(input.couple_names, 140);
  if (!coupleNames) {
    throw new WeddingApiError(400, 'Couple names are required.');
  }

  const candidateSlug = input.slug?.trim() || autoSlugFromCoupleNames(coupleNames);
  const slugCheck = validateWeddingSlug(candidateSlug);
  if (!slugCheck.valid) {
    throw new WeddingApiError(400, slugCheck.error || 'Invalid couple URL slug.');
  }

  const supabase = getSupabaseWeddingAdmin();

  // Check collision against existing weddings
  const { data: existing, error: existErr } = await supabase
    .from('weddings')
    .select('id')
    .eq('slug', slugCheck.slug)
    .maybeSingle();

  if (existErr) throw new WeddingApiError(500, existErr.message);
  if (existing) {
    throw new WeddingApiError(
      409,
      `The link "/${slugCheck.slug}" is already taken. Choose another slug.`
    );
  }

  const sanitizedGuests = (Array.isArray(input.guests) ? input.guests : [])
    .map((g) => ({
      full_name: cleanText(g.full_name, 140),
      table_number: cleanText(String(g.table_number ?? ''), 40) || 'TBA',
      seat_count: Math.max(1, Math.min(30, Math.floor(Number(g.seat_count) || 1))),
      guest_group: cleanText(g.guest_group, 80),
    }))
    .filter((g) => g.full_name.length > 0);

  const schedule = normalizeSchedule(input.schedule);
  const designTheme = normalizeTheme(input.design_theme);

  let uploadedCoverUrl = '';
  let finalCoverUrl = input.cover_mode === 'image'
    ? validateAllowedCoverUrlForWrite(input.cover_image_url, slugCheck.slug)
    : '';
  if (input.cover_mode === 'image' && input.cover_image_data) {
    uploadedCoverUrl = await uploadWeddingCoverDataUrl(slugCheck.slug, input.cover_image_data);
    finalCoverUrl = uploadedCoverUrl;
  }
  const finalCoverMode = normalizeCoverMode(input.cover_mode, finalCoverUrl);
  if (finalCoverMode === 'pattern') {
    finalCoverUrl = '';
  }

  const { data: createdWedding, error: insertErr } = await supabase
    .from('weddings')
    .insert({
      slug: slugCheck.slug,
      couple_names: coupleNames,
      event_date: cleanText(input.event_date, 120),
      event_time: cleanText(input.event_time, 80),
      venue_name: cleanText(input.venue_name, 160),
      venue_address: cleanText(input.venue_address, 300),
      venue_map_url: cleanText(input.venue_map_url, 600),
      dress_code: cleanText(input.dress_code, 140),
      welcome_message: cleanText(input.welcome_message, 1200),
      schedule,
      design_theme: designTheme,
      cover_mode: finalCoverMode,
      cover_image_url: finalCoverUrl,
      dietary_enabled: input.dietary_enabled !== false,
      is_active: true,
    })
    .select('*')
    .single();

  if (insertErr || !createdWedding) {
    if (uploadedCoverUrl) {
      await deleteManagedCoverByUrl(uploadedCoverUrl);
    }
    throw new WeddingApiError(500, insertErr?.message || 'Failed to create wedding record.');
  }

  const weddingRecord = createdWedding as WeddingRecord;

  if (sanitizedGuests.length > 0) {
    const chunkSize = 400;
    try {
      for (let i = 0; i < sanitizedGuests.length; i += chunkSize) {
        const batch = sanitizedGuests.slice(i, i + chunkSize).map((g) => ({
          wedding_id: weddingRecord.id,
          full_name: g.full_name,
          table_number: g.table_number,
          seat_count: g.seat_count,
          guest_group: g.guest_group,
          rsvp_status: 'pending' as WeddingRsvpStatus,
          attending_count: 0,
        }));

        const { error: guestInsertErr } = await supabase
          .from('wedding_guests')
          .insert(batch);

        if (guestInsertErr) {
          throw guestInsertErr;
        }
      }
    } catch (err: any) {
      // Roll back wedding row & cover image if bulk guest import fails so state remains clean
      await supabase.from('weddings').delete().eq('id', weddingRecord.id);
      if (uploadedCoverUrl) {
        await deleteManagedCoverByUrl(uploadedCoverUrl);
      }
      throw new WeddingApiError(500, err?.message || 'Failed to import guest list.');
    }
  }

  const totalSeats = sanitizedGuests.reduce((sum, g) => sum + g.seat_count, 0);
  return {
    ...weddingRecord,
    schedule,
    design_theme: designTheme,
    cover_mode: finalCoverMode,
    cover_image_url: finalCoverUrl,
    stats: {
      totalGuests: sanitizedGuests.length,
      totalReservedSeats: totalSeats,
      attendingParties: 0,
      attendingHeads: 0,
      declinedParties: 0,
      pendingParties: sanitizedGuests.length,
    },
  };
}

export async function updateWeddingAdmin(
  weddingId: string,
  updates: {
    is_active?: boolean;
    dietary_enabled?: boolean;
    design_theme?: WeddingDesignTheme;
    cover_mode?: WeddingCoverMode;
    cover_image_url?: string;
    cover_image_data?: string;
    couple_names?: string;
    event_date?: string;
    event_time?: string;
    venue_name?: string;
    venue_address?: string;
    venue_map_url?: string;
    dress_code?: string;
    welcome_message?: string;
    customization?: WeddingPageCustomization;
  }
): Promise<WeddingRecord> {
  const supabase = getSupabaseWeddingAdmin();
  const touchesCover =
    updates.cover_mode !== undefined ||
    updates.cover_image_url !== undefined ||
    updates.cover_image_data !== undefined;
  const touchesCustomization = updates.customization !== undefined;

  let existingRow: { slug: string; cover_image_url?: string; cover_mode?: string } | null = null;
  if (touchesCover || touchesCustomization) {
    const { data: curr, error: currErr } = await supabase
      .from('weddings')
      .select('slug, cover_mode, cover_image_url')
      .eq('id', weddingId)
      .maybeSingle();
    if (currErr) throw new WeddingApiError(500, currErr.message);
    if (!curr) throw new WeddingApiError(404, 'Wedding not found.');
    existingRow = curr as any;
  }

  const payload: Record<string, any> = {};
  if (typeof updates.is_active === 'boolean') {
    payload.is_active = updates.is_active;
  }
  if (typeof updates.dietary_enabled === 'boolean') {
    payload.dietary_enabled = updates.dietary_enabled;
  }
  if (updates.design_theme) {
    payload.design_theme = normalizeTheme(updates.design_theme);
  }
  if (typeof updates.couple_names === 'string') {
    const cleaned = cleanText(updates.couple_names, 140);
    if (cleaned) payload.couple_names = cleaned;
  }
  if (typeof updates.event_date === 'string') {
    payload.event_date = cleanText(updates.event_date, 120);
  }
  if (typeof updates.event_time === 'string') {
    payload.event_time = cleanText(updates.event_time, 80);
  }
  if (typeof updates.venue_name === 'string') {
    payload.venue_name = cleanText(updates.venue_name, 160);
  }
  if (typeof updates.venue_address === 'string') {
    payload.venue_address = cleanText(updates.venue_address, 300);
  }
  if (typeof updates.venue_map_url === 'string') {
    payload.venue_map_url = cleanText(updates.venue_map_url, 600);
  }
  if (typeof updates.dress_code === 'string') {
    payload.dress_code = cleanText(updates.dress_code, 140);
  }
  if (typeof updates.welcome_message === 'string') {
    payload.welcome_message = cleanText(updates.welcome_message, 1200);
  }
  if (touchesCustomization && existingRow) {
    const normalized = normalizeWeddingCustomization(updates.customization);
    // Enforce managed storage URLs or curated /assets/weddings/ assets for security
    const safePageBg = normalized.page_bg_image_url
      ? validateAllowedCoverUrlForWrite(normalized.page_bg_image_url, existingRow.slug)
      : '';
    const safeHero = normalized.hero_image_url
      ? validateAllowedCoverUrlForWrite(normalized.hero_image_url, existingRow.slug)
      : '';
    const safeGallery = (normalized.gallery_images || []).map((u) =>
      validateAllowedCoverUrlForWrite(u, existingRow!.slug)
    );
    payload.customization = {
      ...normalized,
      page_bg_image_url: safePageBg,
      hero_image_url: safeHero,
      gallery_images: safeGallery.filter(Boolean).slice(0, 6),
    };
  }

  let newUploadedUrl = '';
  let previousManagedUrlToDelete = '';

  if (touchesCover && existingRow) {
    if (updates.cover_mode === 'pattern') {
      payload.cover_mode = 'pattern';
      payload.cover_image_url = '';
      if (existingRow.cover_image_url) {
        previousManagedUrlToDelete = existingRow.cover_image_url;
      }
    } else if (updates.cover_image_data) {
      newUploadedUrl = await uploadWeddingCoverDataUrl(existingRow.slug, updates.cover_image_data);
      payload.cover_mode = 'image';
      payload.cover_image_url = newUploadedUrl;
      if (existingRow.cover_image_url && existingRow.cover_image_url !== newUploadedUrl) {
        previousManagedUrlToDelete = existingRow.cover_image_url;
      }
    } else if (updates.cover_image_url !== undefined) {
      const cleanUrl = validateAllowedCoverUrlForWrite(updates.cover_image_url, existingRow.slug);
      payload.cover_image_url = cleanUrl;
      payload.cover_mode = normalizeCoverMode(updates.cover_mode || 'image', cleanUrl);
      if (existingRow.cover_image_url && existingRow.cover_image_url !== cleanUrl) {
        previousManagedUrlToDelete = existingRow.cover_image_url;
      }
    } else if (updates.cover_mode === 'image') {
      const preservedUrl = cleanCoverImageUrl(existingRow.cover_image_url);
      if (!preservedUrl) {
        throw new WeddingApiError(
          400,
          'Please upload a cover image before switching cover mode to image.'
        );
      }
      payload.cover_mode = 'image';
      payload.cover_image_url = preservedUrl;
    }
  }

  if (Object.keys(payload).length === 0) {
    throw new WeddingApiError(400, 'No valid update fields provided.');
  }

  const { data, error } = await supabase
    .from('weddings')
    .update(payload)
    .eq('id', weddingId)
    .select('*')
    .maybeSingle();

  if (error) {
    if (newUploadedUrl) {
      await deleteManagedCoverByUrl(newUploadedUrl, existingRow?.slug);
    }
    throw new WeddingApiError(500, error.message);
  }
  if (!data) {
    if (newUploadedUrl) {
      await deleteManagedCoverByUrl(newUploadedUrl, existingRow?.slug);
    }
    throw new WeddingApiError(404, 'Wedding not found.');
  }

  if (previousManagedUrlToDelete) {
    await deleteManagedCoverByUrl(previousManagedUrlToDelete, existingRow?.slug);
  }

  const record = data as WeddingRecord;
  const normalizedUrl = cleanCoverImageUrl((record as any).cover_image_url);
  return {
    ...record,
    design_theme: normalizeTheme(record.design_theme),
    cover_mode: normalizeCoverMode((record as any).cover_mode, normalizedUrl),
    cover_image_url: normalizedUrl,
    customization: normalizeWeddingCustomization((record as any).customization),
  };
}

export async function deleteWeddingAdmin(weddingId: string): Promise<void> {
  const supabase = getSupabaseWeddingAdmin();
  const { data: existing } = await supabase
    .from('weddings')
    .select('slug, cover_image_url')
    .eq('id', weddingId)
    .maybeSingle();

  const { error } = await supabase.from('weddings').delete().eq('id', weddingId);
  if (error) throw new WeddingApiError(500, error.message);

  if ((existing as any)?.cover_image_url) {
    await deleteManagedCoverByUrl((existing as any).cover_image_url, (existing as any).slug);
  }
}

export type WeddingLookupResult =
  | { status: 'found'; wedding: WeddingRecord }
  | { status: 'paused'; couple_names: string }
  | { status: 'not_found' };

export async function getWeddingLookupBySlug(rawSlug: string): Promise<WeddingLookupResult> {
  const slugCheck = validateWeddingSlug(rawSlug);
  if (!slugCheck.valid) return { status: 'not_found' };

  const supabase = getSupabaseWeddingAdmin();
  const { data, error } = await supabase
    .from('weddings')
    .select(
      'id, slug, couple_names, event_date, event_time, venue_name, venue_address, venue_map_url, dress_code, welcome_message, schedule, design_theme, cover_mode, cover_image_url, dietary_enabled, customization, is_active, created_at'
    )
    .eq('slug', slugCheck.slug)
    .maybeSingle();

  if (error) {
    throw new WeddingApiError(500, error.message);
  }

  if (!data) return { status: 'not_found' };
  if (!(data as any).is_active) {
    return {
      status: 'paused',
      couple_names: cleanText((data as any).couple_names, 140),
    };
  }

  const cleanCoverUrl = cleanCoverImageUrl((data as any).cover_image_url);

  return {
    status: 'found',
    wedding: {
      ...(data as WeddingRecord),
      schedule: Array.isArray((data as any).schedule) ? (data as any).schedule : [],
      design_theme: normalizeTheme((data as any).design_theme),
      cover_mode: normalizeCoverMode((data as any).cover_mode, cleanCoverUrl),
      cover_image_url: cleanCoverUrl,
      dietary_enabled: (data as any).dietary_enabled !== false,
      customization: normalizeWeddingCustomization((data as any).customization),
    },
  };
}

export async function getActiveWeddingBySlug(rawSlug: string): Promise<WeddingRecord | null> {
  const result = await getWeddingLookupBySlug(rawSlug);
  return result.status === 'found' ? result.wedding : null;
}

export interface SafeGuestLookupItem {
  id: string;
  full_name: string;
  table_number: string;
  seat_count: number;
  guest_group: string;
  rsvp_status: WeddingRsvpStatus;
  attending_count: number;
  dietary_notes: string;
  guest_message: string;
}

export async function searchWeddingGuestsByName(params: {
  slug?: string;
  weddingId?: string;
  query: string;
}): Promise<SafeGuestLookupItem[]> {
  const rawQuery = (params.query || '').trim();
  if (rawQuery.length < 2) {
    return [];
  }

  const supabase = getSupabaseWeddingAdmin();
  let targetWeddingId = cleanText(params.weddingId, 64);

  if (!targetWeddingId && params.slug) {
    const wedding = await getActiveWeddingBySlug(params.slug);
    if (!wedding) {
      throw new WeddingApiError(404, 'Wedding invitation not found.');
    }
    targetWeddingId = wedding.id;
  } else if (targetWeddingId) {
    const { data: activeRow } = await supabase
      .from('weddings')
      .select('id')
      .eq('id', targetWeddingId)
      .eq('is_active', true)
      .maybeSingle();
    if (!activeRow) {
      throw new WeddingApiError(404, 'Wedding invitation not found.');
    }
  } else {
    throw new WeddingApiError(400, 'Wedding identifier is required.');
  }

  // Escape ILIKE wildcards so "%" or "_" cannot dump the full guest table
  const safePattern = rawQuery.replace(/[\\%_]/g, '\\$&');

  const { data, error } = await supabase
    .from('wedding_guests')
    .select(
      'id, full_name, table_number, seat_count, guest_group, rsvp_status, attending_count, dietary_notes, guest_message'
    )
    .eq('wedding_id', targetWeddingId)
    .ilike('full_name', `%${safePattern}%`)
    .order('full_name', { ascending: true })
    .limit(12);

  if (error) {
    throw new WeddingApiError(500, error.message);
  }

  return (data || []) as SafeGuestLookupItem[];
}

export async function submitWeddingRsvp(input: {
  slug?: string;
  weddingId?: string;
  guestId: string;
  rsvpStatus: WeddingRsvpStatus;
  attendingCount?: number;
  dietaryNotes?: string;
  guestMessage?: string;
}): Promise<SafeGuestLookupItem> {
  const guestId = cleanText(input.guestId, 64);
  if (!guestId) {
    throw new WeddingApiError(400, 'Guest selection is required.');
  }

  if (input.rsvpStatus !== 'attending' && input.rsvpStatus !== 'declined') {
    throw new WeddingApiError(400, 'RSVP status must be attending or declined.');
  }

  const supabase = getSupabaseWeddingAdmin();

  let targetWeddingId = cleanText(input.weddingId, 64);
  if (!targetWeddingId && input.slug) {
    const wedding = await getActiveWeddingBySlug(input.slug);
    if (!wedding) {
      throw new WeddingApiError(404, 'Wedding invitation not found.');
    }
    targetWeddingId = wedding.id;
  } else if (targetWeddingId) {
    const { data: activeRow } = await supabase
      .from('weddings')
      .select('id')
      .eq('id', targetWeddingId)
      .eq('is_active', true)
      .maybeSingle();
    if (!activeRow) {
      throw new WeddingApiError(404, 'Wedding invitation not found.');
    }
  } else {
    throw new WeddingApiError(400, 'Wedding identifier is required.');
  }

  // Ensure the guest strictly belongs to this active wedding
  const { data: guestRow, error: fetchErr } = await supabase
    .from('wedding_guests')
    .select('id, wedding_id, seat_count')
    .eq('id', guestId)
    .eq('wedding_id', targetWeddingId)
    .maybeSingle();

  if (fetchErr) throw new WeddingApiError(500, fetchErr.message);
  if (!guestRow) throw new WeddingApiError(404, 'Guest record not found for this wedding.');

  const maxSeats = Math.max(1, Number(guestRow.seat_count) || 1);
  const finalAttendingCount =
    input.rsvpStatus === 'declined'
      ? 0
      : Math.max(1, Math.min(maxSeats, Math.floor(Number(input.attendingCount) || maxSeats)));

  const { data: updated, error: updErr } = await supabase
    .from('wedding_guests')
    .update({
      rsvp_status: input.rsvpStatus,
      attending_count: finalAttendingCount,
      dietary_notes: cleanText(input.dietaryNotes, 400),
      guest_message: cleanText(input.guestMessage, 600),
      rsvp_updated_at: new Date().toISOString(),
    })
    .eq('id', guestId)
    .eq('wedding_id', targetWeddingId)
    .select(
      'id, full_name, table_number, seat_count, guest_group, rsvp_status, attending_count, dietary_notes, guest_message'
    )
    .single();

  if (updErr || !updated) {
    throw new WeddingApiError(500, updErr?.message || 'Failed to save RSVP.');
  }

  return updated as SafeGuestLookupItem;
}
