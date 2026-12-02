import { getSupabaseWeddingAdmin } from '../supabase-wedding';
import {
  autoSlugFromCoupleNames,
  validateWeddingSlug,
  WeddingDesignTheme,
  WeddingGuestRecord,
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

function normalizeTheme(raw?: string): WeddingDesignTheme {
  const val = (raw || '').trim() as WeddingDesignTheme;
  return ALLOWED_THEMES.has(val) ? val : 'kandyan';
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

  return rows.map((w) => ({
    ...w,
    schedule: Array.isArray(w.schedule) ? w.schedule : [],
    design_theme: normalizeTheme(w.design_theme),
    stats: statsMap.get(w.id)!,
  }));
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

  return {
    wedding: wedding as WeddingRecord,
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
      is_active: true,
    })
    .select('*')
    .single();

  if (insertErr || !createdWedding) {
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
      // Roll back wedding row if bulk guest import fails so state remains clean
      await supabase.from('weddings').delete().eq('id', weddingRecord.id);
      throw new WeddingApiError(500, err?.message || 'Failed to import guest list.');
    }
  }

  const totalSeats = sanitizedGuests.reduce((sum, g) => sum + g.seat_count, 0);
  return {
    ...weddingRecord,
    schedule,
    design_theme: designTheme,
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
  updates: { is_active?: boolean; design_theme?: WeddingDesignTheme }
): Promise<WeddingRecord> {
  const supabase = getSupabaseWeddingAdmin();
  const payload: Record<string, any> = {};
  if (typeof updates.is_active === 'boolean') {
    payload.is_active = updates.is_active;
  }
  if (updates.design_theme) {
    payload.design_theme = normalizeTheme(updates.design_theme);
  }

  const { data, error } = await supabase
    .from('weddings')
    .update(payload)
    .eq('id', weddingId)
    .select('*')
    .maybeSingle();

  if (error) throw new WeddingApiError(500, error.message);
  if (!data) throw new WeddingApiError(404, 'Wedding not found.');
  return data as WeddingRecord;
}

export async function deleteWeddingAdmin(weddingId: string): Promise<void> {
  const supabase = getSupabaseWeddingAdmin();
  const { error } = await supabase.from('weddings').delete().eq('id', weddingId);
  if (error) throw new WeddingApiError(500, error.message);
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
      'id, slug, couple_names, event_date, event_time, venue_name, venue_address, venue_map_url, dress_code, welcome_message, schedule, design_theme, is_active, created_at'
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

  return {
    status: 'found',
    wedding: {
      ...(data as WeddingRecord),
      schedule: Array.isArray((data as any).schedule) ? (data as any).schedule : [],
      design_theme: normalizeTheme((data as any).design_theme),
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
