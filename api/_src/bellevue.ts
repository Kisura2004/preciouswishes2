import { handleBellevueAdmin, handleBellevueCards } from '../../src/lib/server/bellevueApiHandlers';

export default async function handler(req: any, res: any) {
  const resource = String(req.query?.resource || '').toLowerCase();
  if (resource === 'admin') {
    return handleBellevueAdmin(req, res);
  }
  if (resource === 'cards') {
    return handleBellevueCards(req, res);
  }
  return res.status(404).json({ error: 'Unknown Bellevue resource.' });
}
