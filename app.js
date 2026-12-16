import express from 'express';
import { fileURLToPath } from 'node:url';

export const CHOIX = ['slip', 'calecon', 'rien', 'employeur'];

const PANNE = { erreur: 'Le Minitel est en panne.' };

async function totaux(supabase) {
  const { data, error } = await supabase.rpc('resultats_votes');
  if (error) throw error;
  const votes = Object.fromEntries(CHOIX.map((c) => [c, 0]));
  for (const { choix, total } of data) votes[choix] = Number(total);
  return votes;
}

export function creerApp(supabase) {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.static(fileURLToPath(new URL('./public', import.meta.url))));
  app.use(express.json({ limit: '1kb' }));

  // Sans Supabase, le site reste debout : seul le sondage est coupé.
  app.use('/api', (_req, res, next) => (supabase ? next() : res.status(503).json(PANNE)));

  app.get('/api/votes', async (_req, res) => {
    res.json(await totaux(supabase));
  });

  app.post('/api/votes', async (req, res) => {
    const choix = req.body?.choix;
    if (!CHOIX.includes(choix)) return res.status(422).json({ erreur: 'Ce sous-vêtement n’existe pas.' });
    const { error } = await supabase.from('votes').insert({ choix });
    if (error) throw error;
    res.status(201).json(await totaux(supabase));
  });

  app.use((err, _req, res, _next) => {
    if (err.status >= 400 && err.status < 500) return res.status(err.status).json({ erreur: 'Requête illisible.' });
    console.error(err);
    res.status(503).json(PANNE);
  });

  return app;
}
