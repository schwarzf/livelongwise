// Prüft die Rechnung des Tests „Biologisches Alter“.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { decode, difference, encode, encodeShort, limits, maxAge, minAge, parts, questions } from '../site/src/bio/model.mjs';

// Fester Zufall, damit jeder Lauf dasselbe prüft.
let seed = 7;
const random = (n) => { seed = (seed * 48271) % 2147483647; return seed % n; };

const answer = (values) => questions.map((q) => values[q.id] ?? null);
const best = answer(Object.fromEntries(questions.map((q) => [q.id, q.years.indexOf(Math.min(...q.years))])));
const worst = answer(Object.fromEntries(questions.map((q) => [q.id, q.years.indexOf(Math.max(...q.years))])));

test('Einzelwerte entsprechen den Risikoverhältnissen der Studien', () => {
  const single = (id, i) => Math.round(questions.find((q) => q.id === id).years[i] * 10) / 10;
  assert.deepEqual([single('smoking', 1), single('smoking', 2)], [2.6, 9.9]);
  assert.deepEqual([single('activity', 0), single('activity', 2)], [-1.9, 1.9]);
  assert.deepEqual([single('pressure', 1), single('pressure', 2)], [0.7, 3.3]);
  assert.deepEqual([single('pulse', 0), single('pulse', 2)], [-1.1, 2.6]);
  assert.deepEqual([single('balance', 1), single('sleep', 3), single('alcohol', 3)], [6.1, 2.4, 3]);
});

test('Jede Frage hat eine neutrale Antwort und eine vorhandene, gelesene Quelle', () => {
  assert.equal(new Set(questions.map((q) => q.id)).size, 12);
  for (const q of questions) {
    assert.ok(q.years.includes(0), q.id);
    assert.doesNotMatch(readFileSync(new URL(`../data/sources/${q.source}.yaml`, import.meta.url), 'utf8'), /search-result/, q.source);
  }
});

test('Ohne Antworten bleibt das Alter gleich, Grenzen gelten', () => {
  assert.equal(difference(answer({})), 0);
  assert.equal(difference(best), -5);
  assert.equal(difference(worst), limits[1]);
  assert.equal(difference(answer({ smoking: 2 })), 10);
});

test('Eine gesündere Antwort macht nie älter', () => {
  // Zufällige Ausgangslagen mit festem Startwert, damit der Test immer gleich läuft.
  for (let k = 0; k < 400; k++) {
    const base = questions.map((q) => (random(4) ? random(q.years.length) : null));
    questions.forEach((q, i) => {
      const byYears = q.years.map((y, o) => ({ y, d: difference(base.with(i, o)) })).sort((a, b) => a.y - b.y);
      byYears.forEach((x, n) => { if (n) assert.ok(x.d >= byYears[n - 1].d, q.id); });
    });
  }
});

test('Stärkster Einfluss steht zuerst, offene Fragen fehlen', () => {
  assert.deepEqual(parts(answer({ smoking: 1, balance: 1, plants: 0 })).map((p) => p.id), ['balance', 'smoking', 'plants']);
});

test('Kurzer Link enthält nur den Unterschied, der ganze Alter und Antworten', () => {
  for (let d = limits[0]; d <= limits[1]; d++) assert.deepEqual(decode(encodeShort(d)), { d: d || 0 });
  for (let round = 0; round < 200; round++) {
    const answers = questions.map((q) => (random(4) ? random(q.years.length) : null));
    const age = minAge + random(maxAge - minAge + 1);
    assert.deepEqual(decode(encode(age, answers)), { d: difference(answers), age, answers });
  }
  const none = 'x'.repeat(questions.length);
  for (const bad of ['', '#d=', '#d=21', '#d=-11', '#d=3x', '#d=1.5', '#d=<b>', '#e=40-6.6.6.6', `#a=17-${none}`, `#a=99-${none}`, `#a=40-${none}x`, `#a=40-3${none.slice(1)}`, `#a=40-<${none.slice(1)}`]) assert.equal(decode(bad), null, bad);
});
