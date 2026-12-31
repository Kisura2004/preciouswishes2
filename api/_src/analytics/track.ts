import { getSupabaseAdmin } from '../../../src/lib/server/cardDb';

const ALLOWED_EVENTS = new Set([
  'pageview',
  'card_created',
  'card_shared',
  'card_opened',
  'return_card_clicked',
  'weddings_whatsapp_clicked',
]);
const ALLOWED_DEVICES = new Set(['mobile', 'desktop', 'tablet']);

function sanitizePath(raw: unknown): string {
  if (typeof raw !== 'string') return '/';
  const noQuery = raw.split('?')[0].split('#')[0].trim() || '/';
  const prefixed = noQuery.startsWith('/') ? noQuery : `/${noQuery}`;
  // Mask private card slugs so zero private card URLs are stored in analytics
  if (/^\/(c|v|w|card|view|open)\/[^/]+/i.test(prefixed)) {
    return prefixed.replace(/^\/([^/]+)\/.+$/, '/$1/[card]');
  }
  return prefixed.slice(0, 120);
}

function sanitizeReferrer(raw: unknown): string {
  if (typeof raw !== 'string' || !raw.trim()) return 'Direct';
  const trimmed = raw.trim().slice(0, 80);
  if (/^https?:\/\//i.test(trimmed)) {
    try {
      return new URL(trimmed).hostname.replace(/^www\./i, '').slice(0, 60) || 'Direct';
    } catch {
      return 'Direct';
    }
  }
  return trimmed.replace(/^www\./i, '').slice(0, 60) || 'Direct';
}

export default async function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // POST: Record anonymized analytics beacon (public event tracking)
  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
      const eventType = String(body.eventType || 'pageview').trim().toLowerCase();
      if (!ALLOWED_EVENTS.has(eventType)) {
        return res.status(200).json({ ok: true, ignored: true });
      }

      const rawDevice = String(body.device || 'desktop').trim().toLowerCase();
      const device = ALLOWED_DEVICES.has(rawDevice) ? rawDevice : 'desktop';
      const path = sanitizePath(body.path);
      const referrer = sanitizeReferrer(body.referrer);
      const channel =
        typeof body.channel === 'string'
          ? body.channel.trim().toLowerCase().slice(0, 32)
          : eventType === 'card_shared'
          ? referrer.toLowerCase().slice(0, 32)
          : '';

      const supabase = getSupabaseAdmin();
      if (supabase) {
        await supabase.from('analytics_events').insert({
          event_type: eventType,
          path,
          referrer,
          device,
          channel,
        });
      }
      return res.status(200).json({ ok: true });
    } catch {
      // Never break client UX on beacon failure
      return res.status(200).json({ ok: false });
    }
  }

  // GET /api/analytics/track is always blocked; admin analytics live under /api/admin/analytics/*
  if (req.method === 'GET') {
    return res.status(401).json({ error: 'Unauthorized: Use GET /api/admin/analytics/* with main_admin session.' });
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
