import { createHandlers, blobStore } from './_lib.js';
const h = createHandlers(blobStore);
export default async function handler(req, res) {
  if (req.method === 'GET') return h.getProgress(req, res);
  if (req.method === 'PUT' || req.method === 'POST') return h.putProgress(req, res);
  res.status(405).json({ error: 'Metode tidak didukung.' });
}
