import crypto from 'crypto';
import { getSupabaseAdmin } from './cardDb';

const BELLEVUE_COOKIE = 'pw_bellevue_session';
const SESSION_TTL_SECONDS = 60 * 60 * 12; // 12 hours

export const BELLEVUE_OCCASIONS: Record<string, { label: string; ogLabel: string; accent: string; previewMsg: (guest: string) => string }> = {
  birthday: {
    label: 'Birthday Wishes',
    ogLabel: 'Birthday Wishes',
    accent: '#C89B3C',
    previewMsg: (g) => `Happy Birthday ${g}! Bellevue Chalets by Pushella sent you a birthday card. Tap to open it.`,
  },
  honeymoon: {
    label: 'Honeymoon & Romance',
    ogLabel: 'Honeymoon Retreat',
    accent: '#B88B4A',
    previewMsg: (g) => `Congratulations ${g}! Warm honeymoon wishes from Bellevue Chalets by Pushella. Tap to open your card.`,
  },
  anniversary: {
    label: 'Anniversary Celebration',
    ogLabel: 'Anniversary Wishes',
    accent: '#C89B3C',
    previewMsg: (g) => `Happy Anniversary ${g}! A special anniversary note from Bellevue Chalets by Pushella. Tap to open it.`,
  },
  welcome: {
    label: 'Welcome to Bellevue Chalets',
    ogLabel: 'Welcome to Ambewela',
    accent: '#5D7A5C',
    previewMsg: (g) => `Welcome to Bellevue Chalets, ${g}! Open your personal welcome card from our Ambewela team.`,
  },
  'thank-you': {
    label: 'Thank You / Safe Travels',
    ogLabel: 'Warm Gratitude',
    accent: '#8E9B7F',
    previewMsg: (g) => `Thank you for staying with us, ${g}! A warm note from Bellevue Chalets by Pushella. Tap to open it.`,
  },
  family: {
    label: 'Family Getaway',
    ogLabel: 'Special Celebration',
    accent: '#C89B3C',
    previewMsg: (g) => `Warm wishes for your stay, ${g}! Open your personal card from Bellevue Chalets by Pushella.`,
  },
};

// In-memory fallback map when Supabase env vars are absent in local dev
const memoryBellevueCards = new Map<string, BellevueCardRecord>();

export interface BellevueCardRecord {
  slug: string; // clean public guest slug (e.g. maya-fernando)
  dbSlug: string; // internal cards.slug (e.g. blv_maya-fernando)
  guestName: string;
  occasion: string;
  headline: string;
  message: string;
  chaletNote: string;
  signOff: string;
  musicTrack: string;
  createdAt: string;
}

function getSecret(): string {
  return (
    process.env.BELLEVUE_SESSION_SECRET ||
    process.env.WEDDINGS_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    'pw-bellevue-ambewela-dev-secret'
  );
}

function getExpectedCredentials(): { username: string; password: string } {
  return {
    username: (process.env.BELLEVUE_ADMIN_USER || 'bellevueambewela').trim(),
    password: process.env.BELLEVUE_ADMIN_PASSWORD || 'bellevue1234',
  };
}

function safeEqual(a: string, b: string): boolean {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}

function signToken(username: string): string {
  const exp = Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS;
  const payload = Buffer.from(JSON.stringify({ role: 'bellevue', username, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string | undefined): { username: string } | null {
  if (!token || !token.includes('.')) return null;
  const [payload, sig] = token.split('.');
  if (!payload || !sig) return null;
  const expected = crypto.createHmac('sha256', getSecret()).update(payload).digest('base64url');
  if (!safeEqual(sig, expected)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (parsed?.role !== 'bellevue' || typeof parsed?.username !== 'string') return null;
    if (typeof parsed?.exp !== 'number' || parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return { username: parsed.username };
  } catch {
    return null;
  }
}

function parseCookies(cookieHeader: string | undefined): Record<string, string> {
  const out: Record<string, string> = {};
  if (!cookieHeader) return out;
  for (const part of cookieHeader.split(';')) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const k = part.slice(0, idx).trim();
    const v = part.slice(idx + 1).trim();
    out[k] = decodeURIComponent(v);
  }
  return out;
}

export function isBellevueAuthenticated(req: any): { username: string } | null {
  const cookies = parseCookies(req.headers?.cookie);
  return verifyToken(cookies[BELLEVUE_COOKIE]);
}

function setSessionCookie(res: any, token: string) {
  const isProd = Boolean(process.env.VERCEL || process.env.NODE_ENV === 'production');
  const cookie = [
    `${BELLEVUE_COOKIE}=${encodeURIComponent(token)}`,
    'HttpOnly',
    'Path=/',
    'SameSite=Lax',
    `Max-Age=${SESSION_TTL_SECONDS}`,
    ...(isProd && process.env.VERCEL ? ['Secure'] : []),
  ].join('; ');
  res.setHeader('Set-Cookie', cookie);
}

function clearSessionCookie(res: any) {
  const cookie = [`${BELLEVUE_COOKIE}=`, 'HttpOnly', 'Path=/', 'SameSite=Lax', 'Max-Age=0'].join('; ');
  res.setHeader('Set-Cookie', cookie);
}

export function slugifyGuestName(raw: string): string {
  const base = String(raw || '')
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 48);
  return base || `guest-${Date.now().toString(36)}`;
}

function rowToBellevueCard(row: any): BellevueCardRecord | null {
  if (!row || typeof row.slug !== 'string') return null;
  return {
    slug: row.slug,
    dbSlug: row.slug,
    guestName: row.guest_name || 'Our Guest',
    occasion: row.occasion || 'welcome',
    headline: row.headline || 'Warm Wishes from Bellevue Chalets',
    message: row.message || '',
    chaletNote: row.chalet_note || '',
    signOff: row.sign_off || 'Bellevue Chalets by Pushella',
    musicTrack: row.music_track || 'anniversary',
    createdAt: row.created_at || new Date().toISOString(),
  };
}

export async function getBellevueCardBySlug(rawGuestSlug: string): Promise<BellevueCardRecord | null> {
  const cleanSlug = slugifyGuestName(rawGuestSlug);

  const supabase = getSupabaseAdmin();
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('bellevue_cards')
        .select('*')
        .eq('slug', cleanSlug)
        .maybeSingle();
      if (!error && data) {
        const rec = rowToBellevueCard(data);
        if (rec) {
          memoryBellevueCards.set(cleanSlug, rec);
          return rec;
        }
      }
    } catch (err) {
      console.warn('[bellevue] Supabase lookup error:', err);
    }
  }

  return memoryBellevueCards.get(cleanSlug) || null;
}

function readJsonBody(req: any): Record<string, any> {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') {
    try {
      return JSON.parse(req.body);
    } catch {
      return {};
    }
  }
  return {};
}

export async function handleBellevueAdmin(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  const action = String(req.query?.action || '').toLowerCase();

  if (action === 'me') {
    const session = isBellevueAuthenticated(req);
    if (!session) {
      return res.status(401).json({ authenticated: false });
    }
    return res.status(200).json({ authenticated: true, role: 'bellevue', username: session.username });
  }

  if (action === 'logout' && req.method === 'POST') {
    clearSessionCookie(res);
    return res.status(200).json({ ok: true });
  }

  if (action === 'login' && req.method === 'POST') {
    const body = readJsonBody(req);
    const username = String(body.username || '').trim();
    const password = String(body.password || '');
    const expected = getExpectedCredentials();

    if (safeEqual(username, expected.username) && safeEqual(password, expected.password)) {
      const token = signToken(expected.username);
      setSessionCookie(res, token);
      return res.status(200).json({
        authenticated: true,
        role: 'bellevue',
        username: expected.username,
      });
    }
    return res.status(401).json({ authenticated: false, error: 'Invalid credentials.' });
  }

  return res.status(400).json({ error: 'Unknown action.' });
}

export async function handleBellevueCards(req: any, res: any) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  // Public single-guest read for /bellevuechalets/:guestSlug
  if (req.method === 'GET' && String(req.query?.public || '') === '1') {
    const rawSlug = String(req.query?.slug || '').trim();
    if (!rawSlug) return res.status(400).json({ error: 'Missing slug.' });
    const card = await getBellevueCardBySlug(rawSlug);
    if (!card) return res.status(404).json({ error: 'Guest card not found.' });
    return res.status(200).json({ card });
  }

  // All other operations require Bellevue admin session
  const session = isBellevueAuthenticated(req);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized.' });
  }

  const supabase = getSupabaseAdmin();

  if (req.method === 'GET') {
    if (supabase) {
      try {
        const { data, error } = await supabase
          .from('bellevue_cards')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(100);
        if (!error && Array.isArray(data)) {
          const cards = data.map(rowToBellevueCard).filter(Boolean) as BellevueCardRecord[];
          return res.status(200).json({ cards });
        }
      } catch (err) {
        console.warn('[bellevue] Supabase list error:', err);
      }
    }
    const cards = Array.from(memoryBellevueCards.values()).sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
    return res.status(200).json({ cards });
  }

  if (req.method === 'POST') {
    const body = readJsonBody(req);
    const guestName = String(body.guestName || '').trim().slice(0, 80);
    if (!guestName) {
      return res.status(400).json({ error: 'Guest name is required.' });
    }
    const rawOcc = String(body.occasion || 'welcome').toLowerCase();
    const occasion = BELLEVUE_OCCASIONS[rawOcc] ? rawOcc : 'welcome';
    const headline = String(body.headline || '').trim().slice(0, 120) || BELLEVUE_OCCASIONS[occasion].label;
    const message = String(body.message || '').trim().slice(0, 1000);
    const chaletNote = String(body.chaletNote || '').trim().slice(0, 100);
    const signOff = String(body.signOff || '').trim().slice(0, 80) || 'Bellevue Chalets by Pushella';
    const musicTrack = 'none';

    const baseSlug = slugifyGuestName(guestName);
    let slug = baseSlug;
    let attempt = 1;
    while (attempt < 50) {
      const existing = await getBellevueCardBySlug(slug);
      if (!existing) break;
      attempt += 1;
      slug = `${baseSlug}-${attempt}`;
    }

    const createdAt = new Date().toISOString();
    const record: BellevueCardRecord = {
      slug,
      dbSlug: slug,
      guestName,
      occasion,
      headline,
      message,
      chaletNote,
      signOff,
      musicTrack,
      createdAt,
    };

    memoryBellevueCards.set(slug, record);

    if (supabase) {
      const { error } = await supabase.from('bellevue_cards').upsert({
        slug,
        guest_name: guestName,
        occasion,
        headline,
        message,
        chalet_note: chaletNote,
        sign_off: signOff,
        music_track: musicTrack,
        created_at: createdAt,
      });
      if (error) {
        console.error('[bellevue] Supabase insert error:', error);
        return res.status(500).json({ error: 'Failed to save guest card.' });
      }
    }

    return res.status(201).json({
      card: record,
      url: `/bellevuechalets/${slug}`,
    });
  }

  if (req.method === 'DELETE') {
    const rawSlug = String(req.query?.slug || '').trim();
    if (!rawSlug) return res.status(400).json({ error: 'Missing slug.' });
    const cleanSlug = slugifyGuestName(rawSlug);
    memoryBellevueCards.delete(cleanSlug);
    if (supabase) {
      try {
        await supabase.from('bellevue_cards').delete().eq('slug', cleanSlug);
      } catch (err) {
        console.warn('[bellevue] Supabase delete warning:', err);
      }
    }
    return res.status(200).json({ ok: true });
  }

  return res.status(405).json({ error: 'Method not allowed.' });
}
