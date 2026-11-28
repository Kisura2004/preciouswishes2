import { getCardBySlug } from '../../../src/lib/server/cardDb';

export default async function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const id = String(req.query?.id || req.params?.id || '').trim();
    if (!id) {
      return res.status(400).json({ error: 'Missing shared card ID.' });
    }

    const card = await getCardBySlug(id);
    if (!card || (!card.design && !card.payload)) {
      return res.status(404).json({ error: 'Shared card layout not found.' });
    }

    return res.status(200).json({ design: card.design || card.payload, card });
  } catch (err: any) {
    console.error('[api/share/[id]] Lookup error:', err);
    return res.status(500).json({ error: err?.message || 'Failed to retrieve shared card.' });
  }
}
