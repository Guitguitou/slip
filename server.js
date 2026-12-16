import { createClient } from '@supabase/supabase-js';
import { creerApp } from './app.js';

const url = process.env.SUPABASE_URL;
const cle = process.env.SUPABASE_ANON_KEY;
const supabase = url && cle ? createClient(url, cle, { auth: { persistSession: false } }) : null;
if (!supabase) console.warn('SUPABASE_URL ou SUPABASE_ANON_KEY absente : le sondage est coupé.');

const port = process.env.PORT || 3000;
const serveur = creerApp(supabase).listen(port, '0.0.0.0', () => console.log(`Slip prêt sur http://localhost:${port}`));
process.on('SIGTERM', () => serveur.close());
