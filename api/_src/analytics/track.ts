import { getSupabaseAdmin, getCardCreationAnalytics } from '../../../src/lib/server/cardDb';
import { getWeddingSessionFromRequest } from '../../../src/lib/server/weddingAuth';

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

  // POST: Record anonymized analytics beacon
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

  // GET ?mode=summary: Admin-only strictly anonymized aggregate analytics (reject unauthenticated requests)
  if (req.method === 'GET') {
    const session = getWeddingSessionFromRequest(req);
    if (!session) {
      return res.status(401).json({ error: 'Unauthorized: Admin session required to view analytics.' });
    }
    try {
      const supabase = getSupabaseAdmin();
      const cards = await getCardCreationAnalytics();

      const now = Date.now();
      const DAY_MS = 24 * 60 * 60 * 1000;
      const dailyMap = new Map<
        string,
        { date: string; visitors: number; created: number; shared: number }
      >();

      for (let i = 13; i >= 0; i--) {
        const d = new Date(now - i * DAY_MS).toISOString().slice(0, 10);
        dailyMap.set(d, { date: d, visitors: 0, created: 0, shared: 0 });
      }
      for (const c of cards.dailyLast14) {
        const entry = dailyMap.get(c.date);
        if (entry) entry.created = c.count;
      }

      let totalPageViews = 0;
      let visitors24h = 0;
      let visitors7d = 0;
      let visitors30d = 0;
      let cardsShared = 0;
      let cardsOpenedEvents = 0;
      const devices = { mobile: 0, desktop: 0, tablet: 0 };
      const pageCounts = new Map<string, number>();
      const refCounts = new Map<string, number>();
      const channelCounts = new Map<string, number>();

      if (supabase) {
        const sinceIso = new Date(now - 30 * DAY_MS).toISOString();
        const { data: events, error } = await supabase
          .from('analytics_events')
          .select('event_type, path, referrer, device, channel, created_at')
          .gte('created_at', sinceIso)
          .order('created_at', { ascending: false })
          .limit(5000);

        if (!error && Array.isArray(events)) {
          for (const ev of events) {
            const type = String((ev as any).event_type || '');
            const createdMs = Date.parse(String((ev as any).created_at || ''));
            const age = Number.isFinite(createdMs) ? now - createdMs : Infinity;
            const dayKey = Number.isFinite(createdMs)
              ? new Date(createdMs).toISOString().slice(0, 10)
              : '';
            const dayEntry = dailyMap.get(dayKey);

            if (type === 'pageview') {
              totalPageViews += 1;
              if (age <= DAY_MS) visitors24h += 1;
              if (age <= 7 * DAY_MS) visitors7d += 1;
              if (age <= 30 * DAY_MS) visitors30d += 1;

              const dev = String((ev as any).device || 'desktop');
              if (dev === 'mobile') devices.mobile += 1;
              else if (dev === 'tablet') devices.tablet += 1;
              else devices.desktop += 1;

              const p = sanitizePath((ev as any).path);
              pageCounts.set(p, (pageCounts.get(p) || 0) + 1);

              const r = sanitizeReferrer((ev as any).referrer);
              refCounts.set(r, (refCounts.get(r) || 0) + 1);

              if (dayEntry) dayEntry.visitors += 1;
            } else if (type === 'card_shared') {
              cardsShared += 1;
              const ch = String((ev as any).channel || 'link').trim() || 'link';
              channelCounts.set(ch, (channelCounts.get(ch) || 0) + 1);
              if (dayEntry) dayEntry.shared += 1;
            } else if (type === 'card_opened') {
              cardsOpenedEvents += 1;
            }
          }
        }
      }

      const sortTop = (map: Map<string, number>, limit = 8) =>
        Array.from(map.entries())
          .map(([label, count]) => ({ label, count }))
          .sort((a, b) => b.count - a.count)
          .slice(0, limit);

      return res.status(200).json({
        generatedAt: new Date().toISOString(),
        visitors: {
          last30d: totalPageViews,
          last24h: visitors24h,
          last7d: visitors7d,
          totalTracked: visitors30d,
        },
        cards,
        sharing: {
          totalShared: cardsShared,
          totalOpens: Math.max(cards.totalViews, cardsOpenedEvents),
          channels: sortTop(channelCounts, 6),
        },
        devices,
        topPages: sortTop(pageCounts, 8),
        referrers: sortTop(refCounts, 8),
        dailyTrend: Array.from(dailyMap.values()),
      });
    } catch (err: any) {
      return res.status(500).json({ error: err?.message || 'Failed to compute analytics.' });
    }
  }

  return res.status(405).json({ error: 'Method not allowed' });
}
