import {
  ALLOWED_REWARD_FEATURES,
  checkInitRateLimit,
  getClientIp,
  initRewardUnlock,
  isValidDraftId,
} from '../../../src/lib/server/rewardUnlocks';

export default async function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store, max-age=0');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const ip = getClientIp(req);
  const rate = checkInitRateLimit(ip);
  if (!rate.allowed) {
    res.setHeader('Retry-After', String(rate.retryAfterSec || 3600));
    return res.status(429).json({
      error: 'Too many unlock requests. Please try again later.',
    });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const draftId = body.draftId;
    const featureKey = typeof body.featureKey === 'string' ? body.featureKey.trim() : '';

    if (!ALLOWED_REWARD_FEATURES.has(featureKey)) {
      return res.status(400).json({ error: 'Invalid or unsupported featureKey.' });
    }

    if (!isValidDraftId(draftId)) {
      return res.status(400).json({ error: 'A valid draftId is required.' });
    }

    const result = await initRewardUnlock(draftId, featureKey);
    return res.status(200).json(result);
  } catch (err: any) {
    console.error('[api/rewards/init] Error:', err);
    return res.status(500).json({ error: err?.message || 'Failed to initialize reward unlock.' });
  }
}
