import { getCardBySlug } from '../../src/lib/server/cardDb';
import { renderOgImagePng, ogInputFromCard } from '../../src/lib/server/ogRenderer';

export default async function handler(req: any, res: any) {
  try {
    const slug = typeof req.query?.slug === 'string' ? req.query.slug.trim() : '';
    const r = typeof req.query?.r === 'string' ? req.query.r : '';
    const s = typeof req.query?.s === 'string' ? req.query.s : '';
    const theme = typeof req.query?.theme === 'string' ? req.query.theme : '';
    const occ = typeof req.query?.occ === 'string' ? req.query.occ : '';
    const brand = typeof req.query?.brand === 'string' ? req.query.brand : '';

    let renderInput: any = {
      recipientName: r,
      senderName: s,
      themeId: theme,
      occasion: occ,
      brand,
    };

    if (slug) {
      const card = await getCardBySlug(slug);
      if (card) {
        const fromCard = ogInputFromCard(card);
        renderInput = {
          recipientName: fromCard.recipientName || r,
          senderName: fromCard.senderName || s,
          themeId: fromCard.themeId || theme,
          occasion: fromCard.occasion || occ,
          cardType: fromCard.cardType,
          message: fromCard.message,
        } as any;
      }
    }

    const jpegBuffer = await renderOgImagePng(renderInput);
    res.setHeader('Content-Type', 'image/jpeg');
    res.setHeader('Cache-Control', 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800');
    return res.status(200).send(jpegBuffer);
  } catch (err: any) {
    console.error('[api/og] Render error:', err);
    return res.status(500).json({ error: 'Failed to render OG image' });
  }
}
