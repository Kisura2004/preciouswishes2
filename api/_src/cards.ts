import { saveCardToDb, normalizeIncomingCard } from '../../src/lib/server/cardDb';
import {
  extractDraftIdFromCardBody,
  hasUnlockedReward,
  isHandwrittenCardRequest,
} from '../../src/lib/server/rewardUnlocks';

export default async function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body || {};
    if (!body.design && !body.payload && !body.message && !body.senderName && !body.recipientName) {
      return res.status(400).json({ error: 'Card design or message payload is required.' });
    }

    if (isHandwrittenCardRequest(body)) {
      const draftId = extractDraftIdFromCardBody(body);
      const unlocked = draftId ? await hasUnlockedReward(draftId, 'handwritten_card') : false;
      if (!unlocked) {
        return res.status(403).json({
          error: 'Unlock required: complete the rewarded video to publish a handwritten card.',
          code: 'UNLOCK_REQUIRED',
          featureKey: 'handwritten_card',
        });
      }
    }

    const result = await saveCardToDb({
      slug: body.slug || body.id,
      cardType: body.cardType,
      recipientName: body.recipientName,
      senderName: body.senderName,
      title: body.title,
      message: body.message,
      occasion: body.occasion,
      themeId: body.themeId,
      fontPairing: body.fontPairing,
      mediaUrls: body.mediaUrls,
      design: body.design,
      payload: body.payload,
    });

    const summary = normalizeIncomingCard(body);
    return res.status(200).json({
      slug: result.slug,
      id: result.slug,
      persistedToDb: result.persistedToDb,
      card: result.card,
      summary: {
        recipientName: summary.recipientName,
        senderName: summary.senderName,
        occasion: summary.occasion,
        themeId: summary.themeId,
      },
    });
  } catch (err: any) {
    console.error('[api/cards] Failed to save card:', err);
    return res.status(500).json({ error: err?.message || 'Failed to save card.' });
  }
}
