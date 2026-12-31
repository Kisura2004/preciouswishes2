import { ADMIN_ACCOUNTS } from '../../server/adminAccounts';
import {
  ADMIN_SESSION_COOKIE,
  clearAdminSessionCookie,
  clearFailedLogins,
  createAdminSession,
  destroyAdminSession,
  getAdminSessionFromRequest,
  getRequestClientIp,
  hasAllowedRole,
  isLoginLocked,
  parseCookies,
  recordFailedLogin,
  safeEqualString,
  setAdminSessionCookie,
  verifyScryptHash,
} from '../../src/lib/server/adminSession';
import { getLiveAnalyticsSummary } from '../../src/lib/server/analyticsSummary';
import { getCardCreationAnalytics } from '../../src/lib/server/cardDb';
import { handleBellevueAdmin, handleBellevueCards } from '../../src/lib/server/bellevueApiHandlers';
import { handleWeddingAdminWeddings } from '../../src/lib/server/weddingApiHandlers';

const DUMMY_SCRYPT_HASH =
  'scrypt$32768$8$1$00000000000000000000000000000000$' + '00'.repeat(64);

function readBody(req: any): Record<string, any> {
  if (!req?.body) return {};
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return typeof req.body === 'object' ? req.body : {};
}

function getRoute(req: any): string {
  const raw = req.query?.route;
  let joined = Array.isArray(raw) ? raw.join('/') : typeof raw === 'string' ? raw : '';
  try {
    joined = decodeURIComponent(joined);
  } catch {
    // keep raw string if malformed percent-encoding
  }
  if (!joined) {
    const rawUrl = String(req.originalUrl || req.url || '').split('?')[0];
    const m = /^\/api\/admin\/(.+)$/i.exec(rawUrl);
    if (m) joined = m[1];
  }
  return joined.replace(/^\/+|\/+$/g, '').toLowerCase();
}

export default async function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const route = getRoute(req);

  // Legacy /api/bellevue/* rewrites routed through this single serverless function
  if (route === 'bellevue/admin') {
    return handleBellevueAdmin(req, res);
  }
  if (route === 'bellevue/cards') {
    return handleBellevueCards(req, res);
  }

  // POST /api/admin/login
  if (route === 'login') {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const ip = getRequestClientIp(req);
    const lock = await isLoginLocked(ip);
    if (lock.locked) {
      if (lock.retryAfterSec) res.setHeader('Retry-After', String(lock.retryAfterSec));
      return res.status(429).json({ error: 'Too many failed login attempts. Try again later.' });
    }

    const body = readBody(req);
    const rawUser = typeof body.username === 'string' ? body.username.trim() : '';
    const rawPass = typeof body.password === 'string' ? body.password : '';
    if (!rawUser || !rawPass) {
      await recordFailedLogin(ip);
      return res.status(401).json({ error: 'Invalid login' });
    }

    let matchedAccount = null as (typeof ADMIN_ACCOUNTS)[number] | null;
    for (const acct of ADMIN_ACCOUNTS) {
      if (safeEqualString(rawUser, acct.username)) {
        matchedAccount = acct;
      }
    }

    const passwordValid = await verifyScryptHash(rawPass, matchedAccount?.passwordHash || DUMMY_SCRYPT_HASH);
    if (!matchedAccount || !matchedAccount.passwordHash || !passwordValid) {
      const outcome = await recordFailedLogin(ip);
      if (outcome.locked) {
        return res.status(429).json({ error: 'Too many failed login attempts. Try again later.' });
      }
      return res.status(401).json({ error: 'Invalid login' });
    }

    await clearFailedLogins(ip);
    const session = await createAdminSession(matchedAccount.username, matchedAccount.role);
    setAdminSessionCookie(res, session.id, req);

    return res.status(200).json({
      authenticated: true,
      role: session.role,
      username: session.username,
      user: { username: session.username, role: session.role },
    });
  }

  // POST /api/admin/logout
  if (route === 'logout') {
    if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
    const cookies = parseCookies(req.headers?.cookie);
    await destroyAdminSession(cookies[ADMIN_SESSION_COOKIE]);
    clearAdminSessionCookie(res, req);
    return res.status(200).json({ ok: true });
  }

  // GET /api/admin/me
  if (route === 'me') {
    if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
    const session = await getAdminSessionFromRequest(req);
    if (!session) {
      return res.status(401).json({ authenticated: false, error: 'Unauthorized: Please sign in.' });
    }
    return res.status(200).json({
      authenticated: true,
      role: session.role,
      username: session.username,
      user: { username: session.username, role: session.role },
    });
  }

  // All remaining /api/admin/* routes require authentication
  const session = await getAdminSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized: Please sign in.' });
  }

  // /api/admin/bellevue/cards (bellevue_admin or main_admin)
  if (route === 'admin-bellevue/cards' || route === 'bellevue-cards') {
    if (!hasAllowedRole(session, ['bellevue_admin'])) {
      return res.status(403).json({ error: 'Forbidden: Insufficient permissions.' });
    }
    return handleBellevueCards(req, res);
  }

  // /api/admin/weddings (weddings_admin or main_admin)
  if (route === 'weddings') {
    if (!hasAllowedRole(session, ['weddings_admin'])) {
      return res.status(403).json({ error: 'Forbidden: Insufficient permissions.' });
    }
    return handleWeddingAdminWeddings(req, res);
  }

  // Everything else (including ALL /api/admin/analytics/*) is main_admin ONLY
  if (session.role !== 'main_admin') {
    return res.status(403).json({ error: 'Forbidden: Insufficient permissions.' });
  }

  if (route === 'analytics/summary') {
    if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
    try {
      const summary = await getLiveAnalyticsSummary();
      return res.status(200).json(summary);
    } catch (err: any) {
      return res.status(500).json({ error: err?.message || 'Failed to compute analytics.' });
    }
  }

  if (route === 'analytics/cards') {
    if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
    try {
      const analytics = await getCardCreationAnalytics();
      return res.status(200).json({ analytics });
    } catch (err: any) {
      return res.status(500).json({ error: err?.message || 'Failed to compute card analytics.' });
    }
  }

  if (route === 'analytics') {
    if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });
    try {
      const summary = await getLiveAnalyticsSummary();
      const pageViews: Record<string, number> = {};
      for (const p of summary.topPages || []) pageViews[p.label] = p.count;
      const referrers: Record<string, number> = {};
      for (const r of summary.referrers || []) referrers[r.label] = r.count;
      return res.status(200).json({
        analytics: {
          ...summary,
          totalPageViews: summary.visitors.last30d,
          events: {
            cardsCreated: summary.cards.totalCards,
            cardsShared: summary.sharing.totalShared,
            cardsOpened: summary.sharing.totalOpens,
          },
          pageViews,
          referrers,
        },
      });
    } catch (err: any) {
      return res.status(500).json({ error: err?.message || 'Failed to compute analytics.' });
    }
  }

  return res.status(404).json({ error: 'Admin endpoint not found.' });
}
