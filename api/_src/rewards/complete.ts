import {
  completeRewardUnlock,
  isValidClaimNonce,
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

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
    const claimNonce = body.claimNonce;

    if (!isValidClaimNonce(claimNonce)) {
      return res.status(400).json({ error: 'A valid claimNonce is required.' });
    }

    const result = await completeRewardUnlock(claimNonce);
    if (!result.ok) {
      return res.status(result.status || 400).json({
        error: result.error || 'Failed to complete reward unlock.',
        ...(result.remainingSeconds !== undefined
          ? { remainingSeconds: result.remainingSeconds }
          : {}),
      });
    }

    return res.status(200).json({ unlocked: true });
  } catch (err: any) {
    console.error('[api/rewards/complete] Error:', err);
    return res.status(500).json({ error: err?.message || 'Failed to complete reward unlock.' });
  }
}
