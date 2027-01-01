import assert from 'node:assert/strict';
import test from 'node:test';
import { tokenizeWithGlossary } from '../data/bilingualGlossary';

test('tokenizeWithGlossary matches longest phrases before shorter ones', () => {
  const segs = tokenizeWithGlossary('Prendi la Dragon Soul o il Dragon e poi il Baron.');
  const terms = segs.filter((s) => s.kind === 'term').map((s) => s.entry.id);
  assert.deepEqual(terms, ['dragon-soul', 'dragon', 'baron-nashor']);
});

test('tokenizeWithGlossary preserves original casing and avoids partial-word matches', () => {
  const segs = tokenizeWithGlossary('La wave e le WAVE non devono toccare waveforme o recallare.');
  const terms = segs.filter((s) => s.kind === 'term').map((s) => s.value);
  assert.deepEqual(terms, ['wave', 'WAVE']);
});

test('tokenizeWithGlossary handles empty text and Italian-only text cleanly', () => {
  assert.deepEqual(tokenizeWithGlossary(''), []);
  const plain = tokenizeWithGlossary('Una semplice frase in italiano senza termini inglesi.');
  assert.equal(plain.length, 1);
  assert.equal(plain[0].kind, 'text');
});

test('tokenizeWithGlossary matches multi-word LoL concepts and aliases', () => {
  const segs = tokenizeWithGlossary('Con prio e slow push fai crash, poi vai cross-map verso i Voidgrubs.');
  const terms = segs.filter((s) => s.kind === 'term').map((s) => s.entry.id);
  assert.deepEqual(terms, ['priority', 'slow-push', 'crash', 'cross-map', 'voidgrubs']);
});

test('tokenizeWithGlossary recognizes A1.02 map geometry, jungle plant, and invade terms', () => {
  const segs = tokenizeWithGlossary(
    "Controlla il Tri-bush, usa il Blast Cone o Scryer's Bloom ed evita un Late invade nel choke point."
  );
  const terms = segs.filter((s) => s.kind === 'term').map((s) => s.entry.id);
  assert.deepEqual(terms, ['tri-bush', 'blast-cone', 'scryers-bloom', 'late-invade', 'choke-point']);
});

