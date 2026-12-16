import test from 'node:test';
import assert from 'node:assert/strict';
import { VERDICTS, momentDe } from '../public/verdicts.js';

test('chaque jour de la semaine a son verdict', () => {
  const jours = Array.from({ length: 7 }, (_, i) => momentDe(new Date(2026, 11, 14 + i, 12)));
  assert.deepEqual(jours, ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche']);
  for (const jour of [...jours, 'nuit']) assert.ok(VERDICTS[jour].lignes.length > 1);
});

test('la nuit va de 23 h à 6 h', () => {
  assert.equal(momentDe(new Date(2026, 11, 18, 22, 59)), 'vendredi');
  assert.equal(momentDe(new Date(2026, 11, 18, 23, 0)), 'nuit');
  assert.equal(momentDe(new Date(2026, 11, 19, 5, 59)), 'nuit');
  assert.equal(momentDe(new Date(2026, 11, 19, 6, 0)), 'samedi');
});
