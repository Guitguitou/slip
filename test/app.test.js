import test from 'node:test';
import assert from 'node:assert/strict';
import { creerApp } from '../app.js';

function fauxSupabase({ error = null } = {}) {
  const votes = [];
  return {
    from: () => ({ insert: async (v) => { if (!error) votes.push(v.choix); return { error }; } }),
    rpc: async () => ({ error, data: [...new Set(votes)].map((choix) => ({ choix, total: votes.filter((v) => v === choix).length })) })
  };
}

async function avecApp(supabase, fn) {
  const serveur = creerApp(supabase).listen(0);
  await new Promise((ok) => serveur.once('listening', ok));
  try { await fn(`http://localhost:${serveur.address().port}`); } finally { serveur.close(); }
}

const voter = (base, corps) => fetch(`${base}/api/votes`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: corps });

test('un vote est compté', () => avecApp(fauxSupabase(), async (base) => {
  const res = await voter(base, '{"choix":"slip"}');
  assert.equal(res.status, 201);
  assert.deepEqual(await (await fetch(`${base}/api/votes`)).json(), { slip: 1, calecon: 0, rien: 0, employeur: 0 });
}));

test('un choix inconnu ou un JSON cassé est refusé', () => avecApp(fauxSupabase(), async (base) => {
  assert.equal((await voter(base, '{"choix":"string"}')).status, 422);
  assert.equal((await voter(base, '{')).status, 400);
}));

test('la page répond même sans Supabase', () => avecApp(null, async (base) => {
  assert.equal((await fetch(base)).status, 200);
  assert.equal((await fetch(`${base}/api/votes`)).status, 503);
}));

test('une erreur de base donne un 503', (t) => {
  t.mock.method(console, 'error', () => {});
  return avecApp(fauxSupabase({ error: new Error('boum') }), async (base) => {
    assert.equal((await voter(base, '{"choix":"slip"}')).status, 503);
  });
});
