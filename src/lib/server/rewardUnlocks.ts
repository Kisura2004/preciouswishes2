import crypto from 'crypto';
import { getSupabaseAdmin } from './cardDb';

export const ALLOWED_REWARD_FEATURES = new Set(['doodles', 'handwritten_card']);
export const MIN_REWARD_WATCH_MS = 9000;
export const MAX_INIT_REQUESTS_PER_HOUR = 15;
export const INIT_RATE_WINDOW_MS = 60 * 60 * 1000;

const initRateBuckets = new Map<string, number[]>();

export function getClientIp(req: any): string {
  const xff = req?.headers?.['x-forwarded-for'];
  if (typeof xff === 'string' && xff.trim()) {
    return xff.split(',')[0].trim().slice(0, 64);
  }
  const realIp = req?.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim().slice(0, 64);
  }
  const remoteAddr = req?.socket?.remoteAddress || req?.connection?.remoteAddress || 'unknown';
  return String(remoteAddr).trim().slice(0, 64);
}

export function checkInitRateLimit(ip: string): { allowed: boolean; retryAfterSec?: number } {
  const now = Date.now();
  const cutoff = now - INIT_RATE_WINDOW_MS;

  // Periodically prune stale IP buckets
  if (initRateBuckets.size > 500) {
    for (const [key, timestamps] of initRateBuckets.entries()) {
      const fresh = timestamps.filter((ts) => ts > cutoff);
      if (fresh.length === 0) initRateBuckets.delete(key);
      else initRateBuckets.set(key, fresh);
    }
  }

  const existing = (initRateBuckets.get(ip) || []).filter((ts) => ts > cutoff);
  if (existing.length >= MAX_INIT_REQUESTS_PER_HOUR) {
    const oldest = existing[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((oldest + INIT_RATE_WINDOW_MS - now) / 1000));
    initRateBuckets.set(ip, existing);
    return { allowed: false, retryAfterSec };
  }

  existing.push(now);
  initRateBuckets.set(ip, existing);
  return { allowed: true };
}

export function generateClaimNonce(): string {
  return crypto.randomBytes(16).toString('hex');
}

export function isValidDraftId(raw: unknown): raw is string {
  return typeof raw === 'string' && raw.trim().length >= 1 && raw.trim().length <= 128;
}

export function isValidClaimNonce(raw: unknown): raw is string {
  return typeof raw === 'string' && /^[0-9a-f]{32}$/i.test(raw.trim());
}

export function isDoodleCardRequest(body: any): boolean {
  if (!body || typeof body !== 'object') return false;
  if (body.featureKey === 'doodles' || body.featureKey === 'handwritten_card') return true;
  if (
    Array.isArray(body.featureKeys) &&
    (body.featureKeys.includes('doodles') || body.featureKeys.includes('handwritten_card'))
  ) {
    return true;
  }
  const theme = String(body.themeId || '').trim().toLowerCase();
  if (theme === 'doodles' || theme === 'christmas-handwritten') return true;
  const mode = String(body.payload?.mode || '').trim().toLowerCase();
  if (mode === 'doodles' || mode === 'handwritten') return true;
  const designTheme = String(body.design?.themeId || '').trim().toLowerCase();
  if (designTheme === 'doodles' || designTheme === 'christmas-handwritten') return true;
  return false;
}

export const isHandwrittenCardRequest = isDoodleCardRequest;

export function extractDraftIdFromCardBody(body: any): string {
  const raw = body?.draftId || body?.draft_id || body?.payload?.draftId || '';
  return typeof raw === 'string' ? raw.trim() : '';
}

export async function hasUnlockedReward(
  draftId: string,
  featureKey = 'doodles'
): Promise<boolean> {
  if (!isValidDraftId(draftId)) return false;
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const keys =
    featureKey === 'doodles' || featureKey === 'handwritten_card'
      ? ['doodles', 'handwritten_card']
      : [featureKey];

  const { data, error } = await supabase
    .from('card_unlocks')
    .select('id')
    .eq('draft_id', draftId.trim())
    .in('feature_key', keys)
    .eq('status', 'unlocked')
    .limit(1);

  if (error) {
    throw new Error(`Failed to verify unlock status: ${error.message}`);
  }
  return Array.isArray(data) && data.length > 0;
}

export async function initRewardUnlock(
  draftId: string,
  featureKey: string
): Promise<{ alreadyUnlocked: true } | { alreadyUnlocked: false; claimNonce: string }> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const cleanDraftId = draftId.trim();
  const alreadyUnlocked = await hasUnlockedReward(cleanDraftId, featureKey);
  if (alreadyUnlocked) {
    return { alreadyUnlocked: true };
  }

  const claimNonce = generateClaimNonce();
  const { error } = await supabase.from('card_unlocks').insert({
    draft_id: cleanDraftId,
    feature_key: featureKey,
    claim_nonce: claimNonce,
    status: 'pending',
    provider: 'hilltop_vast',
  });

  if (error) {
    throw new Error(`Failed to create unlock session: ${error.message}`);
  }

  return { alreadyUnlocked: false, claimNonce };
}

export interface CompleteRewardResult {
  ok: boolean;
  unlocked?: true;
  status?: 403 | 404 | 409;
  error?: string;
  remainingSeconds?: number;
}

export async function completeRewardUnlock(claimNonce: string): Promise<CompleteRewardResult> {
  const supabase = getSupabaseAdmin();
  if (!supabase) {
    throw new Error('Supabase client is not configured.');
  }

  const cleanNonce = claimNonce.trim().toLowerCase();
  const { data: row, error: fetchError } = await supabase
    .from('card_unlocks')
    .select('id, status, created_at')
    .eq('claim_nonce', cleanNonce)
    .maybeSingle();

  if (fetchError) {
    throw new Error(`Failed to look up unlock session: ${fetchError.message}`);
  }

  if (!row) {
    return { ok: false, status: 404, error: 'Unlock session not found.' };
  }

  if (row.status === 'unlocked') {
    return { ok: true, unlocked: true };
  }

  if (row.status !== 'pending') {
    return { ok: false, status: 409, error: 'Unlock session is no longer pending.' };
  }

  const createdMs = new Date(row.created_at).getTime();
  const elapsedMs = Date.now() - createdMs;
  if (!Number.isFinite(createdMs) || elapsedMs < MIN_REWARD_WATCH_MS) {
    const remainingSeconds = Math.max(
      1,
      Math.ceil((MIN_REWARD_WATCH_MS - Math.max(0, elapsedMs)) / 1000)
    );
    return {
      ok: false,
      status: 403,
      error: 'Please watch the full video before unlocking this feature.',
      remainingSeconds,
    };
  }

  const { data: updated, error: updateError } = await supabase
    .from('card_unlocks')
    .update({
      status: 'unlocked',
      unlocked_at: new Date().toISOString(),
    })
    .eq('id', row.id)
    .eq('status', 'pending')
    .select('id')
    .maybeSingle();

  if (updateError) {
    throw new Error(`Failed to finalize unlock: ${updateError.message}`);
  }

  if (!updated) {
    // Re-check in case a concurrent request already unlocked it
    const { data: recheck } = await supabase
      .from('card_unlocks')
      .select('status')
      .eq('id', row.id)
      .maybeSingle();
    if (recheck?.status === 'unlocked') {
      return { ok: true, unlocked: true };
    }
    return { ok: false, status: 409, error: 'Unlock session is no longer pending.' };
  }

  return { ok: true, unlocked: true };
}
