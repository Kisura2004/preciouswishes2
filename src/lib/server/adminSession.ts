import crypto from 'crypto';
import fs from 'fs';
import os from 'os';
import path from 'path';
import { getSupabaseAdmin } from './cardDb';

export type AdminRole = 'main_admin' | 'bellevue_admin' | 'weddings_admin';

export interface AdminSession {
  id: string;
  username: string;
  role: AdminRole;
  createdAt: number;
  expiresAt: number;
}

export const ADMIN_SESSION_COOKIE = 'pw_admin_session';
export const ADMIN_SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours
export const ADMIN_SESSION_TTL_SECONDS = 8 * 60 * 60; // 8 hours

const LOCKOUT_MAX_ATTEMPTS = 5;
const LOCKOUT_DURATION_MS = 15 * 60 * 1000; // 15 minutes
const SCRYPT_MAX_MEM = 64 * 1024 * 1024;

const SESSIONS_FILE = path.join(os.tmpdir(), 'pw_admin_sessions_v2.json');

interface FailedLoginRecord {
  count: number;
  firstAttemptAt: number;
  lockedUntil: number;
}

const sessions = new Map<string, AdminSession>();
const failedAttempts = new Map<string, FailedLoginRecord>();
let sessionsLoaded = false;

function loadSessionsOnce(): void {
  if (sessionsLoaded) return;
  sessionsLoaded = true;
  try {
    if (fs.existsSync(SESSIONS_FILE)) {
      const raw = fs.readFileSync(SESSIONS_FILE, 'utf8');
      const parsed = JSON.parse(raw || '{}');
      const now = Date.now();
      for (const [id, sess] of Object.entries(parsed)) {
        const s = sess as AdminSession;
        if (s && typeof s.id === 'string' && typeof s.expiresAt === 'number' && s.expiresAt > now) {
          sessions.set(id, s);
        }
      }
    }
  } catch {
    // Start fresh if temp store is unreadable
  }
}

function persistSessions(): void {
  try {
    const obj: Record<string, AdminSession> = {};
    const now = Date.now();
    for (const [id, s] of sessions.entries()) {
      if (s.expiresAt > now) obj[id] = s;
      else sessions.delete(id);
    }
    fs.writeFileSync(SESSIONS_FILE, JSON.stringify(obj), { encoding: 'utf8', mode: 0o600 });
  } catch {
    // Non-fatal in read-only environments
  }
}

function pruneExpiredSessions(): void {
  const now = Date.now();
  let changed = false;
  for (const [id, s] of sessions.entries()) {
    if (s.expiresAt <= now) {
      sessions.delete(id);
      changed = true;
    }
  }
  if (changed) persistSessions();
}

export function getRequestClientIp(req: any): string {
  const fwd = req?.headers?.['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim().slice(0, 64);
  }
  const realIp = req?.headers?.['x-real-ip'];
  if (typeof realIp === 'string' && realIp.trim()) {
    return realIp.trim().slice(0, 64);
  }
  return String(req?.socket?.remoteAddress || req?.ip || 'unknown').slice(0, 64);
}

export async function isLoginLocked(ip: string): Promise<{ locked: boolean; retryAfterSec?: number }> {
  const now = Date.now();
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('admin_login_attempts')
        .select('count, first_attempt_at, locked_until')
        .eq('ip', ip)
        .maybeSingle();
      if (!error && data) {
        const lockedMs = data.locked_until ? Date.parse(String(data.locked_until)) : 0;
        if (lockedMs > now) {
          return { locked: true, retryAfterSec: Math.ceil((lockedMs - now) / 1000) };
        }
        if (lockedMs > 0 && lockedMs <= now) {
          await supabase.from('admin_login_attempts').delete().eq('ip', ip);
        }
        return { locked: false };
      }
      if (!error) return { locked: false };
    } catch {
      // Fall back to in-memory tracker below
    }
  }

  const rec = failedAttempts.get(ip);
  if (!rec) return { locked: false };
  if (rec.lockedUntil > now) {
    return { locked: true, retryAfterSec: Math.ceil((rec.lockedUntil - now) / 1000) };
  }
  if (rec.lockedUntil > 0 && rec.lockedUntil <= now) {
    failedAttempts.delete(ip);
  }
  return { locked: false };
}

export async function recordFailedLogin(ip: string): Promise<{ locked: boolean; remaining: number }> {
  const now = Date.now();
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('admin_login_attempts')
        .select('count, first_attempt_at')
        .eq('ip', ip)
        .maybeSingle();
      if (!error) {
        const firstMs = data?.first_attempt_at ? Date.parse(String(data.first_attempt_at)) : 0;
        const resetWindow = !data || !firstMs || now - firstMs > LOCKOUT_DURATION_MS;
        const nextCount = resetWindow ? 1 : Number(data.count || 0) + 1;
        const locked = nextCount >= LOCKOUT_MAX_ATTEMPTS;
        await supabase.from('admin_login_attempts').upsert({
          ip,
          count: nextCount,
          first_attempt_at: resetWindow ? new Date(now).toISOString() : data.first_attempt_at,
          locked_until: locked ? new Date(now + LOCKOUT_DURATION_MS).toISOString() : null,
        });
        return { locked, remaining: Math.max(0, LOCKOUT_MAX_ATTEMPTS - nextCount) };
      }
    } catch {
      // Fall back to in-memory tracker below
    }
  }

  const existing = failedAttempts.get(ip);
  if (!existing || now - existing.firstAttemptAt > LOCKOUT_DURATION_MS) {
    failedAttempts.set(ip, { count: 1, firstAttemptAt: now, lockedUntil: 0 });
    return { locked: false, remaining: LOCKOUT_MAX_ATTEMPTS - 1 };
  }
  existing.count += 1;
  if (existing.count >= LOCKOUT_MAX_ATTEMPTS) {
    existing.lockedUntil = now + LOCKOUT_DURATION_MS;
    return { locked: true, remaining: 0 };
  }
  return { locked: false, remaining: LOCKOUT_MAX_ATTEMPTS - existing.count };
}

export async function clearFailedLogins(ip: string): Promise<void> {
  failedAttempts.delete(ip);
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      await supabase.from('admin_login_attempts').delete().eq('ip', ip);
    } catch {
      // Non-fatal
    }
  }
}

export function verifyScryptHash(plain: string, storedHash: string): Promise<boolean> {
  return new Promise((resolve) => {
    if (!plain || !storedHash || typeof storedHash !== 'string') {
      return resolve(false);
    }
    const parts = storedHash.split('$');
    if (parts.length !== 6 || parts[0] !== 'scrypt') {
      return resolve(false);
    }
    const N = Number(parts[1]);
    const r = Number(parts[2]);
    const p = Number(parts[3]);
    const saltHex = parts[4];
    const hashHex = parts[5];

    if (!Number.isFinite(N) || !Number.isFinite(r) || !Number.isFinite(p) || !saltHex || !hashHex) {
      return resolve(false);
    }

    let salt: Buffer;
    let expected: Buffer;
    try {
      salt = Buffer.from(saltHex, 'hex');
      expected = Buffer.from(hashHex, 'hex');
    } catch {
      return resolve(false);
    }
    if (salt.length === 0 || expected.length === 0) {
      return resolve(false);
    }

    crypto.scrypt(plain, salt, expected.length, { N, r, p, maxmem: SCRYPT_MAX_MEM }, (err, derived) => {
      if (err || derived.length !== expected.length) {
        return resolve(false);
      }
      try {
        resolve(crypto.timingSafeEqual(derived, expected));
      } catch {
        resolve(false);
      }
    });
  });
}

export function safeEqualString(a: string, b: string): boolean {
  const hashA = crypto.createHash('sha256').update(String(a), 'utf8').digest();
  const hashB = crypto.createHash('sha256').update(String(b), 'utf8').digest();
  return crypto.timingSafeEqual(hashA, hashB);
}

export async function createAdminSession(username: string, role: AdminRole): Promise<AdminSession> {
  const now = Date.now();
  const id = crypto.randomBytes(32).toString('hex');
  const session: AdminSession = {
    id,
    username,
    role,
    createdAt: now,
    expiresAt: now + ADMIN_SESSION_TTL_MS,
  };

  loadSessionsOnce();
  pruneExpiredSessions();
  sessions.set(id, session);
  persistSessions();

  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      await supabase.from('admin_sessions').insert({
        id,
        username,
        role,
        created_at: new Date(now).toISOString(),
        expires_at: new Date(session.expiresAt).toISOString(),
      });
    } catch (err) {
      console.warn('[adminSession] Failed to persist session to Supabase:', err);
    }
  }

  return session;
}

export async function getAdminSessionById(sessionId: string | undefined): Promise<AdminSession | null> {
  if (!sessionId || typeof sessionId !== 'string' || !/^[a-f0-9]{64}$/.test(sessionId)) {
    return null;
  }
  const now = Date.now();

  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('admin_sessions')
        .select('id, username, role, created_at, expires_at')
        .eq('id', sessionId)
        .maybeSingle();
      if (!error) {
        if (!data) {
          sessions.delete(sessionId);
          return null;
        }
        const expiresAt = Date.parse(String(data.expires_at));
        const createdAt = Date.parse(String(data.created_at));
        if (!Number.isFinite(expiresAt) || expiresAt <= now) {
          await supabase.from('admin_sessions').delete().eq('id', sessionId);
          sessions.delete(sessionId);
          return null;
        }
        const validRoles: AdminRole[] = ['main_admin', 'bellevue_admin', 'weddings_admin'];
        if (!validRoles.includes(data.role as AdminRole)) {
          return null;
        }
        const sess: AdminSession = {
          id: String(data.id),
          username: String(data.username),
          role: data.role as AdminRole,
          createdAt: Number.isFinite(createdAt) ? createdAt : now,
          expiresAt,
        };
        sessions.set(sess.id, sess);
        return sess;
      }
    } catch {
      // Fall back to in-memory store
    }
  }

  loadSessionsOnce();
  const session = sessions.get(sessionId);
  if (!session) return null;
  if (session.expiresAt <= now) {
    sessions.delete(sessionId);
    persistSessions();
    return null;
  }
  return session;
}

export async function destroyAdminSession(sessionId: string | undefined): Promise<void> {
  if (!sessionId) return;
  loadSessionsOnce();
  if (sessions.delete(sessionId)) {
    persistSessions();
  }
  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      await supabase.from('admin_sessions').delete().eq('id', sessionId);
    } catch {
      // Non-fatal
    }
  }
}

export function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader || typeof cookieHeader !== 'string') return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const rawVal = part.slice(idx + 1).trim();
    try {
      out[key] = decodeURIComponent(rawVal);
    } catch {
      out[key] = rawVal;
    }
  }
  return out;
}

export async function getAdminSessionFromRequest(req: any): Promise<AdminSession | null> {
  const cookies = parseCookies(req?.headers?.cookie);
  return getAdminSessionById(cookies[ADMIN_SESSION_COOKIE]);
}

function shouldSetSecureCookie(req: any): boolean {
  const proto = String(req?.headers?.['x-forwarded-proto'] || '').toLowerCase();
  const host = String(req?.headers?.host || '').toLowerCase();
  const isProd = process.env.NODE_ENV === 'production' || Boolean(process.env.VERCEL);
  const isLocal = host.includes('localhost') || host.includes('127.0.0.1');
  if (proto === 'https' || Boolean(req?.secure)) return true;
  if (isProd && !isLocal) return true;
  return false;
}

export function setAdminSessionCookie(res: any, sessionId: string, req: any): void {
  const parts = [
    `${ADMIN_SESSION_COOKIE}=${sessionId}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Strict',
    `Max-Age=${ADMIN_SESSION_TTL_SECONDS}`,
  ];
  if (shouldSetSecureCookie(req)) {
    parts.push('Secure');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function clearAdminSessionCookie(res: any, req: any): void {
  const parts = [
    `${ADMIN_SESSION_COOKIE}=`,
    'HttpOnly',
    'Path=/',
    'SameSite=Strict',
    'Max-Age=0',
  ];
  if (shouldSetSecureCookie(req)) {
    parts.push('Secure');
  }
  res.setHeader('Set-Cookie', parts.join('; '));
}

export function hasAllowedRole(session: AdminSession | null, allowedRoles: AdminRole[]): boolean {
  if (!session) return false;
  if (session.role === 'main_admin') return true;
  return allowedRoles.includes(session.role);
}

export function requireAdminAuth(allowedRoles: AdminRole[]) {
  return async (req: any, res: any, next: any) => {
    try {
      const session = await getAdminSessionFromRequest(req);
      if (!session) {
        return res.status(401).json({ error: 'Unauthorized: Please sign in.' });
      }
      if (!hasAllowedRole(session, allowedRoles)) {
        return res.status(403).json({ error: 'Forbidden: Insufficient permissions.' });
      }
      req.adminSession = session;
      next();
    } catch {
      return res.status(500).json({ error: 'Session verification failed.' });
    }
  };
}
