import {
  buildClearWeddingSessionCookie,
  buildWeddingSessionCookie,
  createWeddingSessionToken,
  getWeddingSessionFromRequest,
  verifyWeddingCredentials,
} from './weddingAuth';
import {
  createWeddingWithGuests,
  deleteWeddingAdmin,
  getWeddingExportData,
  getWeddingLookupBySlug,
  listWeddingsWithStats,
  searchWeddingGuestsByName,
  submitWeddingRsvp,
  updateWeddingAdmin,
  uploadWeddingAssetDataUrl,
  WeddingApiError,
} from './weddingDb';
import { getCardCreationAnalytics } from './cardDb';

function parseBody(req: any): Record<string, any> {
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

function getQueryParam(req: any, key: string): string {
  const fromQuery = req?.query?.[key];
  if (typeof fromQuery === 'string') return fromQuery;
  if (Array.isArray(fromQuery) && typeof fromQuery[0] === 'string') return fromQuery[0];
  try {
    const rawUrl = req?.originalUrl || req?.url || '';
    const qIdx = rawUrl.indexOf('?');
    if (qIdx >= 0) {
      return new URLSearchParams(rawUrl.slice(qIdx)).get(key) || '';
    }
  } catch {
    // ignore
  }
  return '';
}

function setNoStoreJsonHeaders(res: any) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
}

function handleError(res: any, err: unknown) {
  if (err instanceof WeddingApiError) {
    return res.status(err.status).json({ error: err.message });
  }
  console.error('[Weddings API Error]:', err);
  return res.status(500).json({ error: (err as any)?.message || 'Internal server error.' });
}

export async function handleWeddingAdminLogin(req: any, res: any) {
  setNoStoreJsonHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const body = parseBody(req);
    const username = typeof body.username === 'string' ? body.username.trim() : '';
    const password = typeof body.password === 'string' ? body.password : '';

    if (!verifyWeddingCredentials(username, password)) {
      return res.status(401).json({ error: 'Invalid credentials.' });
    }

    const token = createWeddingSessionToken(username);
    res.setHeader('Set-Cookie', buildWeddingSessionCookie(token, req));
    return res.status(200).json({
      authenticated: true,
      role: 'weddings',
      username,
    });
  } catch (err) {
    return handleError(res, err);
  }
}

export async function handleWeddingAdminMe(req: any, res: any) {
  setNoStoreJsonHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const session = getWeddingSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ authenticated: false, error: 'Unauthorized' });
  }

  return res.status(200).json({
    authenticated: true,
    role: session.role,
    username: session.username,
  });
}

export async function handleWeddingAdminLogout(req: any, res: any) {
  setNoStoreJsonHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  res.setHeader('Set-Cookie', buildClearWeddingSessionCookie(req));
  return res.status(200).json({ success: true });
}

export async function handleWeddingAdminWeddings(req: any, res: any) {
  setNoStoreJsonHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();

  const session = getWeddingSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized: Wedding admin session required.' });
  }

  try {
    if (req.method === 'GET') {
      const weddingId = getQueryParam(req, 'weddingId');
      if (weddingId) {
        const exportData = await getWeddingExportData(weddingId);
        return res.status(200).json(exportData);
      }
      const weddings = await listWeddingsWithStats();
      return res.status(200).json({ weddings });
    }

    if (req.method === 'POST') {
      const body = parseBody(req);
      const wedding = await createWeddingWithGuests({
        slug: body.slug,
        couple_names: body.couple_names,
        event_date: body.event_date,
        event_time: body.event_time,
        venue_name: body.venue_name,
        venue_address: body.venue_address,
        venue_map_url: body.venue_map_url,
        dress_code: body.dress_code,
        welcome_message: body.welcome_message,
        schedule: body.schedule,
        design_theme: body.design_theme,
        cover_mode: body.cover_mode,
        cover_image_url: body.cover_image_url,
        cover_image_data: body.cover_image_data,
        dietary_enabled: body.dietary_enabled,
        guests: body.guests,
      });
      return res.status(201).json({ wedding });
    }

    if (req.method === 'PATCH') {
      const body = parseBody(req);
      const weddingId = cleanId(body.id || getQueryParam(req, 'weddingId'));
      if (!weddingId) return res.status(400).json({ error: 'Wedding ID is required.' });
      const wedding = await updateWeddingAdmin(weddingId, {
        is_active: body.is_active,
        dietary_enabled: body.dietary_enabled,
        design_theme: body.design_theme,
        cover_mode: body.cover_mode,
        cover_image_url: body.cover_image_url,
        cover_image_data: body.cover_image_data,
        couple_names: body.couple_names,
        event_date: body.event_date,
        event_time: body.event_time,
        venue_name: body.venue_name,
        venue_address: body.venue_address,
        venue_map_url: body.venue_map_url,
        dress_code: body.dress_code,
        welcome_message: body.welcome_message,
        customization: body.customization,
      });
      return res.status(200).json({ wedding });
    }

    if (req.method === 'DELETE') {
      const body = parseBody(req);
      const weddingId = cleanId(getQueryParam(req, 'weddingId') || body.id);
      if (!weddingId) return res.status(400).json({ error: 'Wedding ID is required.' });
      await deleteWeddingAdmin(weddingId);
      return res.status(200).json({ success: true });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return handleError(res, err);
  }
}

function cleanId(val: unknown): string {
  return typeof val === 'string' ? val.trim() : '';
}

export async function handleWeddingUploadImage(req: any, res: any) {
  setNoStoreJsonHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const session = getWeddingSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized: Wedding admin session required.' });
  }

  try {
    const body = parseBody(req);
    const weddingId = cleanId(body.weddingId || body.id);
    const imageData = typeof body.imageData === 'string' ? body.imageData : '';
    const kind = typeof body.kind === 'string' ? body.kind : 'asset';
    if (!weddingId || !imageData) {
      return res.status(400).json({ error: 'weddingId and imageData are required.' });
    }
    const url = await uploadWeddingAssetDataUrl(weddingId, imageData, kind);
    return res.status(200).json({ url });
  } catch (err) {
    return handleError(res, err);
  }
}

export async function handleCardAnalytics(req: any, res: any) {
  setNoStoreJsonHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  const session = getWeddingSessionFromRequest(req);
  if (!session) {
    return res.status(401).json({ error: 'Unauthorized: Admin session required.' });
  }

  try {
    const analytics = await getCardCreationAnalytics();
    return res.status(200).json({ analytics });
  } catch (err) {
    return handleError(res, err);
  }
}

export async function handleWeddingAdminUnified(req: any, res: any) {
  setNoStoreJsonHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();

  const action = getQueryParam(req, 'action').trim().toLowerCase();
  if (action === 'login') return handleWeddingAdminLogin(req, res);
  if (action === 'me') return handleWeddingAdminMe(req, res);
  if (action === 'logout') return handleWeddingAdminLogout(req, res);
  if (action === 'upload-image') return handleWeddingUploadImage(req, res);
  if (action === 'card-analytics') return handleCardAnalytics(req, res);
  if (!action || action === 'weddings') return handleWeddingAdminWeddings(req, res);

  return res.status(400).json({ error: 'Unknown wedding admin action.' });
}

export async function handlePublicWeddingBySlug(req: any, res: any) {
  setNoStoreJsonHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'GET') return res.status(405).json({ error: 'Method not allowed' });

  try {
    const slug = getQueryParam(req, 'slug');
    if (!slug) {
      return res.status(400).json({ error: 'Slug is required.' });
    }
    const lookup = await getWeddingLookupBySlug(slug);
    if (lookup.status === 'paused') {
      return res.status(403).json({
        status: 'paused',
        couple_names: lookup.couple_names,
        error: 'This wedding invitation is currently paused or private.',
      });
    }
    if (lookup.status === 'not_found') {
      return res.status(404).json({ status: 'not_found', error: 'Wedding invitation not found.' });
    }
    return res.status(200).json({ wedding: lookup.wedding });
  } catch (err) {
    return handleError(res, err);
  }
}

export async function handleWeddingRsvp(req: any, res: any) {
  setNoStoreJsonHeaders(res);
  if (req.method === 'OPTIONS') return res.status(200).end();

  try {
    if (req.method === 'GET') {
      const mode = getQueryParam(req, 'mode').trim().toLowerCase();
      if (mode === 'wedding') {
        return handlePublicWeddingBySlug(req, res);
      }
      const slug = getQueryParam(req, 'slug');
      const weddingId = getQueryParam(req, 'weddingId');
      const q = getQueryParam(req, 'q') || getQueryParam(req, 'name');
      const guests = await searchWeddingGuestsByName({
        slug,
        weddingId,
        query: q,
      });
      return res.status(200).json({ guests });
    }

    if (req.method === 'POST') {
      const body = parseBody(req);
      const updatedGuest = await submitWeddingRsvp({
        slug: body.slug,
        weddingId: body.weddingId,
        guestId: body.guestId,
        rsvpStatus: body.rsvpStatus,
        attendingCount: body.attendingCount,
        dietaryNotes: body.dietaryNotes,
        guestMessage: body.guestMessage,
      });
      return res.status(200).json({ guest: updatedGuest });
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    return handleError(res, err);
  }
}
