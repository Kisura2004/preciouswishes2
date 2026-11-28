import { saveCardToDb } from '../../src/lib/server/cardDb';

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
    if (!body.design) {
      return res.status(400).json({ error: 'Card design data is required.' });
    }

    const result = await saveCardToDb({
      slug: body.id || body.slug,
      cardType: 'studio',
      design: body.design,
      recipientName: body.recipientName,
      senderName: body.senderName,
      title: body.title,
      message: body.message,
      occasion: body.design?.occasion,
      themeId: body.themeId || body.design?.themeId || body.design?.layoutVariant,
    });

    return res.status(200).json({ id: result.slug, slug: result.slug, card: result.card });
  } catch (err: any) {
    console.error('[api/share] Error:', err);
    return res.status(500).json({ error: err?.message || 'Failed to save shared card.' });
  }
}
