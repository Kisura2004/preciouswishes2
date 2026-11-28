import { getCardBySlug, incrementCardViews } from '../../../src/lib/server/cardDb';

export default async function handler(req: any, res: any) {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');

  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const slug = String(req.query?.slug || req.params?.slug || '').trim();
    if (!slug) {
      return res.status(400).json({ error: 'Missing card slug.' });
    }

    const card = await getCardBySlug(slug);
    if (!card) {
      return res.status(404).json({ error: 'Card not found.' });
    }

    // Fire-and-forget view tracking
    incrementCardViews(slug).catch(() => {});

    return res.status(200).json({ card });
  } catch (err: any) {
    console.error('[api/cards/[slug]] Lookup error:', err);
    return res.status(500).json({ error: err?.message || 'Failed to retrieve card.' });
  }
}
