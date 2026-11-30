import crypto from 'crypto';
import { ensureWeddingEnvLoaded } from '../supabase-wedding';

export const WEDDING_SESSION_COOKIE = 'pw_wedding_session';
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

interface WeddingSessionPayload {
  role: 'weddings';
  username: string;
  iat: number;
  exp: number;
}

function getSigningSecret(): string {
  ensureWeddingEnvLoaded();
  const secret =
    process.env.WEDDING_SESSION_SECRET ||
    process.env.SUPABASE_JWT_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.SUPABASE_SECRET_KEY ||
    process.env.WEDDING_ADMIN_PASSWORD ||
    '';

  if (!secret) {
    throw new Error('Missing server signing secret for wedding admin session.');
  }
  return secret;
}

function safeEqualText(a: string, b: string): boolean {
  const digestA = crypto.createHash('sha256').update(a, 'utf8').digest();
  const digestB = crypto.createHash('sha256').update(b, 'utf8').digest();
  return crypto.timingSafeEqual(digestA, digestB);
}

export function verifyWeddingCredentials(username: string, password: string): boolean {
  ensureWeddingEnvLoaded();
  const envUser = (process.env.WEDDING_ADMIN_USERNAME || '').trim();
  const envPass = process.env.WEDDING_ADMIN_PASSWORD || '';

  if (!envUser || !envPass) {
    return false;
  }

  const cleanUser = (username || '').trim();
  if (!cleanUser || !password) {
    return false;
  }

  return safeEqualText(cleanUser, envUser) && safeEqualText(password, envPass);
}

export function createWeddingSessionToken(username: string): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const payload: WeddingSessionPayload = {
    role: 'weddings',
    username,
    iat: nowSec,
    exp: nowSec + SESSION_TTL_SECONDS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSigningSecret())
    .update(encodedPayload, 'utf8')
    .digest('base64url');

  return `${encodedPayload}.${sig}`;
}

export function verifyWeddingSessionToken(token: string | undefined | null): WeddingSessionPayload | null {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;

  const [encodedPayload, sig] = parts;
  if (!encodedPayload || !sig) return null;

  try {
    const expectedSig = crypto
      .createHmac('sha256', getSigningSecret())
      .update(encodedPayload, 'utf8')
      .digest('base64url');

    if (!safeEqualText(sig, expectedSig)) return null;

    const decoded = JSON.parse(Buffer.from(encodedPayload, 'base64url').toString('utf8')) as WeddingSessionPayload;
    if (!decoded || decoded.role !== 'weddings' || typeof decoded.exp !== 'number') {
      return null;
    }

    const nowSec = Math.floor(Date.now() / 1000);
    if (decoded.exp <= nowSec) {
      return null;
    }

    return decoded;
  } catch {
    return null;
  }
}

export function parseCookieHeader(cookieHeader: string | undefined): Record<string, string> {
  const map: Record<string, string> = {};
  if (!cookieHeader) return map;

  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const key = part.slice(0, idx).trim();
    const val = part.slice(idx + 1).trim();
    try {
      map[key] = decodeURIComponent(val);
    } catch {
      map[key] = val;
    }
  }
  return map;
}

export function getWeddingSessionFromRequest(req: { headers?: Record<string, any> }): WeddingSessionPayload | null {
  const cookies = parseCookieHeader(req?.headers?.cookie as string | undefined);
  return verifyWeddingSessionToken(cookies[WEDDING_SESSION_COOKIE]);
}

function isHttpsRequest(req: { headers?: Record<string, any> }): boolean {
  const proto = String(req?.headers?.['x-forwarded-proto'] || '').toLowerCase();
  const host = String(req?.headers?.host || '').toLowerCase();
  if (proto === 'https') return true;
  if (process.env.VERCEL && host && !host.includes('localhost') && !host.includes('127.0.0.1')) {
    return true;
  }
  return false;
}

export function buildWeddingSessionCookie(token: string, req: { headers?: Record<string, any> }): string {
  const base = `${WEDDING_SESSION_COOKIE}=${encodeURIComponent(token)}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${SESSION_TTL_SECONDS}`;
  return isHttpsRequest(req) ? `${base}; Secure` : base;
}

export function buildClearWeddingSessionCookie(req: { headers?: Record<string, any> }): string {
  const base = `${WEDDING_SESSION_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
  return isHttpsRequest(req) ? `${base}; Secure` : base;
}
