// Rechnet alle Lösungen des IQ-Tests unabhängig nach und prüft Auswertung und Ergebnis-Link.
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { solutions } from '../site/src/i18n/iq-solutions.ts';
import { ages, areas, decode, decodeChallenge, encode, encodeChallenge, estimate, items, mirror, optionCount, perArea, profile, rules, score, turn } from '../site/src/iq/quiz.mjs';

const of = (kind) => items.filter((q) => q.item.kind === kind).map((q) => q.item);
const key = JSON.stringify;

test('24 Aufgaben, sechs je Bereich, Antworten eindeutig', () => {
  assert.equal(items.length, 24);
  for (const area of areas) assert.equal(items.filter((q) => q.area === area).length, perArea);
  for (const { item } of items) {
    assert.ok(optionCount(item) >= 4);
    for (const options of item.kind === 'logic' ? Object.values(item.options) : [item.options]) assert.equal(new Set(options.map(key)).size, optionCount(item), key(item));
  }
});

test('Muster: Lösung folgt der Regel', () => {
  of('patterns').forEach((item, i) => assert.deepEqual(item.options[0], rules[i](2, 2)));
  for (let r = 0; r < 3; r++) {
    assert.equal(rules[4](r, 0).dots + rules[4](r, 1).dots, rules[4](r, 2).dots);
    assert.equal(rules[5](r, 0).seg ^ rules[5](r, 1).seg, rules[5](r, 2).seg);
  }
});

test('Zahlenreihen: Lösung folgt der Regel', () => {
  const next = [(s) => s.at(-1) + 4, (s) => s.at(-1) * 3, (s) => s.at(-1) + s.length, (s) => s.at(-1) + (s.length % 2 ? 5 : -3), (s) => s.at(-1) + s.at(-2), (s) => (s.length % 2 ? s.at(-2) - 3 : s.at(-2) * 2)];
  const start = [1, 1, 1, 1, 2, 2];
  of('numbers').forEach((item, i) => {
    for (let n = start[i]; n < item.series.length; n++) assert.equal(next[i](item.series.slice(0, n)), item.series[n], `Reihe ${i + 1}`);
    assert.equal(next[i](item.series), item.options[0]);
  });
});

test('Logik: nachrechenbare Schlüsse stimmen', () => {
  // Kleine Welten: Jedes Ding hat drei Eigenschaften (Bits). Ein Schluss gilt, wenn er in jeder passenden Welt stimmt.
  const worlds = Array.from({ length: 256 }, (_, w) => Array.from({ length: 8 }, (_, k) => k).filter((k) => w & (1 << k)));
  const all = (a, b) => (w) => w.every((x) => !(x & a) || x & b);
  const some = (a, b) => (w) => w.some((x) => x & a && x & b);
  const none = (a, b) => (w) => !some(a, b)(w);
  const someNot = (a, b) => (w) => w.some((x) => x & a && !(x & b));
  const valid = (premises, options) => options.map((o) => worlds.filter((w) => premises.every((p) => p(w))).every(o));
  assert.deepEqual(valid([all(1, 2), none(2, 4), (w) => [1, 2, 4].every((b) => w.some((x) => x & b))], [none(1, 4), all(2, 1), some(1, 4), all(4, 1)]), [true, false, false, false]);
  assert.deepEqual(valid([some(1, 2), all(2, 4)], [some(1, 4), all(1, 4), all(4, 2), someNot(1, 4)]), [true, false, false, false]);
  const boxes = ['B', 'A', 'C'].filter((k) => [k === 'A', k !== 'B', k !== 'A'].filter(Boolean).length === 1);
  assert.deepEqual(boxes, ['B']);
  assert.match(items.find((q) => q.item.kind === 'logic' && q.item.text.de.includes('Schlüssel')).item.options.de[0], /In B/);
});

test('Drehen: nur die Lösung ist eine Drehung der Vorlage', () => {
  for (const { base, options } of of('shape')) {
    const turns = [0, 1, 2, 3].map((k) => key(turn(base, k)));
    assert.deepEqual(options.map((o) => turns.includes(key(o))), [true, false, false, false, false]);
    assert.notEqual(key(options[0]), key(turn(base, 0)), 'Lösung ist nicht gedreht');
    assert.ok(!turns.includes(key(mirror(base))), 'Vorlage ist symmetrisch');
    for (const o of options) assert.ok(Math.max(...o.flat()) <= 4);
  }
});

test('Würfelnetz: Lösung liegt beim Falten gegenüber', () => {
  for (const { net, ask, options } of of('net')) {
    // Würfel über das Netz rollen und merken, welche Seite auf welchem Feld landet.
    const faces = {};
    const at = Object.fromEntries(Object.entries(net).map(([k, p]) => [p.join(), k]));
    const roll = ([x, y], [d, u, n, s, e, w]) => {
      const k = at[[x, y].join()];
      if (!k || faces[k] !== undefined) return;
      faces[k] = d;
      roll([x + 1, y], [e, w, n, s, u, d]);
      roll([x - 1, y], [w, e, n, s, d, u]);
      roll([x, y + 1], [s, n, d, u, e, w]);
      roll([x, y - 1], [n, s, u, d, e, w]);
    };
    roll(Object.values(net)[0], [0, 5, 1, 4, 2, 3]);
    assert.equal(new Set(Object.values(faces)).size, 6, 'Netz ergibt keinen Würfel');
    assert.equal(faces[options[0]], 5 - faces[ask]);
  }
});

test('Auswertung', () => {
  assert.deepEqual(score(items.map(() => 0)), [6, 6, 6, 6]);
  assert.deepEqual(score(items.map(() => null)), [0, 0, 0, 0]);
  assert.deepEqual(score(items.map((q) => (q.area === 'logic' ? 0 : 1))), [0, 0, 6, 0]);
  assert.equal(estimate([3, 3, 4, 3]), 100);
  assert.equal(estimate([0, 0, 0, 0]), 70);
  assert.equal(estimate([6, 6, 6, 6]), 135);
  let last = 0;
  for (let raw = 0; raw <= 24; raw++) { const iq = estimate([raw, 0, 0, 0]); assert.ok(iq >= last); last = iq; }
  assert.deepEqual(profile([5, 2, 3, 2]), { strengths: ['patterns'], weaknesses: ['numbers', 'space'] });
  assert.deepEqual(profile([2, 1, 1, 0]), { strengths: [], weaknesses: ['space'] });
  assert.deepEqual(profile([3, 3, 3, 3]), { strengths: [], weaknesses: [] });
});

test('Ergebnis-Link: hin und zurück, Unsinn wird abgelehnt', () => {
  for (const age of ages) assert.deepEqual(decode(encode(age, [6, 0, 3, 5])), { age, scores: [6, 0, 3, 5] });
  for (const bad of ['', '#', '#e=99-1.1.1.1', '#e=40-7.1.1.1', '#e=40-1.1.1', '#e=40-1.1.1.1<script>', '#e=40-1.1.1.1.1']) assert.equal(decode(bad), null, bad);
});

test('Erklärungen: je Aufgabe eine, und sie nennen die richtige Lösung', () => {
  const quarter = { de: ['Vierteldrehung nach rechts', 'halben Drehung', 'Vierteldrehung nach links'], en: ['quarter turn to the right', 'half turn', 'quarter turn to the left'], es: ['cuarto de vuelta a la derecha', 'media vuelta', 'cuarto de vuelta a la izquierda'] };
  for (const lang of ['de', 'en', 'es']) for (const area of areas) {
    const texts = solutions[lang][area];
    assert.equal(texts.length, perArea);
    items.filter((q) => q.area === area).forEach(({ item }, i) => {
      const text = texts[i];
      if (item.kind === 'numbers') assert.match(text, new RegExp(`\\b${item.options[0]}\\.$`), text);
      // Der Kern der richtigen Antwort steht in der Erklärung, z. B. „Anna“ oder „schwer“.
      if (item.kind === 'logic') assert.ok(text.toLowerCase().includes(item.options[lang][0].replace(/\.$/, '').toLowerCase().split(' ').at(-1)), text);
      if (item.kind === 'net') assert.ok(new RegExp(`\\b${item.ask}\\b`).test(text) && new RegExp(`\\b${item.options[0]}\\b`).test(text), text);
      if (item.kind === 'shape') {
        // Rechts herum gedreht heißt am Bildschirm: rechts wird unten, also (x, y) zu (-y, x).
        const turns = [1, 2, 3].find((n) => key(turn(item.base, n)) === key(item.options[0]));
        assert.ok(text.includes(quarter[lang][turns - 1]), `${text} (${turns})`);
      }
    });
  }
});

test('Link zum Herausfordern enthält nur Punkte und lehnt alles andere ab', () => {
  assert.equal(encodeChallenge([6, 0, 3, 5]), '#v=6.0.3.5');
  assert.deepEqual(decodeChallenge('#v=6.0.3.5'), [6, 0, 3, 5]);
  for (const bad of ['', '#', '#v=7.1.1.1', '#v=1.1.1', '#v=1.1.1.1.1', '#v=1.1.1.1<script>', '#e=40-1.1.1.1']) assert.equal(decodeChallenge(bad), null, bad);
  assert.equal(decode('#v=1.1.1.1'), null);
});
