// Rechnet die Übungsaufgaben nach und prüft, was auf den Seiten steht.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'node-html-parser';
import { distribution, layout, patterns, rotation, series } from '../site/src/iq/practice.mjs';
import { items, normal, turn } from '../site/src/iq/quiz.mjs';
import { practice, practicePaths } from '../site/src/i18n/practice.ts';
import { dist } from './visitor.mjs';

const key = JSON.stringify;
const main = (path) => parse(readFileSync(`${dist}${path}index.html`, 'utf8')).querySelector('main');
const langs = ['de', 'en', 'es'];

test('Zahlenreihen: Die gezeigten Schritte führen genau zur Lösung', () => {
  const apply = { '+': (a, b) => a + b, '−': (a, b) => a - b, '×': (a, b) => a * b, ':': (a, b) => a / b };
  for (const { series: s, steps, lag = 1 } of series) {
    if (!steps) { for (let i = 2; i < s.length; i++) assert.equal(s[i], s[i - 1] * s[i - 2]); continue; }
    assert.equal(steps.length, s.length - lag);
    steps.forEach((step, i) => assert.equal(apply[step[0]](s[i], Number(step.slice(1))), s[i + lag], `${s}: Schritt ${i + 1}`));
  }
});

test('Muster: Regeln stimmen, genau eine Antwort ist richtig', () => {
  for (const p of patterns) {
    const { options } = layout(p);
    assert.equal(options.length, 5);
    assert.equal(new Set(options.map(key)).size, 5, key(options));
    assert.deepEqual(options[p.place], p.rule(2, 2));
  }
  for (let r = 0; r < 3; r++) {
    const [dots, either, both] = [3, 5, 6].map((i) => [0, 1, 2].map((c) => patterns[i].rule(r, c)));
    assert.equal(dots[0].dots - dots[1].dots, dots[2].dots);
    assert.equal(either[0].seg | either[1].seg, either[2].seg);
    assert.equal(both[0].seg & both[1].seg, both[2].seg);
  }
  // Je Zeile und Spalte jede Form und jede Anzahl beziehungsweise Füllung genau einmal.
  for (const [i, second] of [[4, 'n'], [7, 'f']]) for (const prop of ['s', second]) for (let a = 0; a < 3; a++) {
    assert.equal(new Set([0, 1, 2].map((b) => patterns[i].rule(a, b)[prop])).size, 3);
    assert.equal(new Set([0, 1, 2].map((b) => patterns[i].rule(b, a)[prop])).size, 3);
  }
});

test('Drehen: nur die Lösung ist eine Drehung der Vorlage', () => {
  const turned = [0, 1, 2, 3].map((n) => key(turn(rotation.base, n)));
  rotation.options.forEach((o, i) => assert.equal(turned.includes(key(normal(o))), i === rotation.place, `Antwort ${i}`));
});

test('Keine Übungsaufgabe verrät eine Aufgabe des IQ-Tests', () => {
  const used = items.map(({ item }) => key(item.kind === 'numbers' ? item.series : item.kind === 'patterns' ? item.cells : item.kind === 'shape' ? turn(item.base, 0) : ''));
  for (const s of series) assert.ok(!used.includes(key(s.series.slice(0, -1))), key(s.series));
  for (const p of patterns) assert.ok(!used.includes(key(layout(p).cells)));
  for (let n = 0; n < 4; n++) assert.ok(!used.includes(key(turn(rotation.base, n))));
});

test('IQ-Verteilung entspricht der Normalverteilung', () => {
  const pdf = (x) => Math.exp(-(((x - 100) / 15) ** 2) / 2) / (15 * Math.sqrt(2 * Math.PI));
  for (const [from, to, percent] of distribution) {
    let sum = 0;
    for (let x = from || 0; x < (to || 220); x += 0.01) sum += pdf(x + 0.005) * 0.01;
    assert.equal(Math.round(sum * 100), percent, `${from} bis ${to}`);
  }
  assert.equal(distribution.reduce((a, d) => a + d[2], 0), 100);
});

for (const lang of langs) {
  test(`Übungsseiten (${lang}): alle Aufgaben mit zugeklappter Lösung, Weg zum Test und zur anderen Übung`, () => {
    for (const kind of ['numbers', 'patterns']) {
      const page = main(practicePaths[kind][lang]);
      const tasks = page.querySelectorAll('.exercise');
      assert.equal(tasks.length, (kind === 'numbers' ? series : patterns).length);
      tasks.forEach((task, i) => {
        const details = task.querySelector('details');
        assert.ok(details && !details.hasAttribute('open'));
        const answer = kind === 'numbers' ? String(series[i].series.at(-1)) : 'ABCDE'[patterns[i].place];
        assert.equal(details.querySelector('.answer b').text, answer);
        // Die Lösung einer Zahlenreihe steht nicht schon in der Aufgabe.
        if (kind === 'numbers') { details.remove(); assert.ok(!new RegExp(`\\b${answer}\\b`).test(task.querySelector('.series').text)); }
      });
      assert.equal(practice[lang][kind].why.length, tasks.length);
      const links = page.querySelectorAll('a').map((a) => a.getAttribute('href'));
      const other = kind === 'numbers' ? 'patterns' : 'numbers';
      for (const path of [practicePaths[other][lang], { de: 'de/iq-test/', en: 'en/iq-test/', es: 'es/test-de-ci/' }[lang]]) assert.ok(links.includes(`/${path}`), path);
    }
  });
  test(`Testseite (${lang}): vier Beispiele, Fragen mit Quellen, Hinweis auf fehlende Eichung`, () => {
    const page = main({ de: 'de/iq-test/', en: 'en/iq-test/', es: 'es/test-de-ci/' }[lang]);
    assert.equal(page.querySelectorAll('.exercise').length, 4);
    assert.equal(page.querySelectorAll('.faq h3').length, 5);
    assert.equal(page.querySelectorAll('.refs li').length, 3);
    assert.match(page.querySelector('.about').text, /13/);
    for (const kind of ['numbers', 'patterns']) assert.ok(page.querySelector(`a[href="/${practicePaths[kind][lang]}"]`));
  });
}
