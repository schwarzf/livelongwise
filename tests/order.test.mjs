// Neue Artikel stehen auf der Startseite und unter „Weiterlesen“ oben.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'node-html-parser';

const root = new URL('../site/', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');

for (const lang of ['de', 'en', 'es']) test(`Startseite und Weiterlesen (${lang}): neueste zuerst, alle Artikel nach Thema`, () => {
  const info = Object.fromEntries(readdirSync(new URL(`src/content/articles/${lang}`, root)).map((f) => {
    const s = read(`src/content/articles/${lang}/${f}`);
    return [`/${lang}/${f.replace('.mdx', '')}/`, { date: s.match(/^published: "(.+)"$/m)?.[1], category: s.match(/^category: (.+)$/m)?.[1] }];
  }).filter(([, a]) => a.date));
  const all = Object.keys(info);
  const links = (el, selector) => el.querySelectorAll(selector).map((a) => a.getAttribute('href'));
  const newestFirst = (list, where) => { const d = list.map((l) => info[l].date); assert.deepEqual(d, [...d].sort().reverse(), where); };

  const home = parse(read(`dist/${lang}/index.html`));
  const top = links(home, '.feature a');
  assert.deepEqual(top.map((l) => info[l].date), all.map((l) => info[l].date).sort().reverse().slice(0, 4));
  assert.deepEqual(links(home, '.topics li a').sort(), [...all].sort());
  for (const group of home.querySelectorAll('.topics section')) {
    const list = links(group, 'li a');
    newestFirst(list, group.querySelector('h3').text);
    assert.equal(new Set(list.map((l) => info[l].category)).size, 1);
  }
  for (const page of all) {
    const list = links(parse(read(`dist${page}index.html`)), '.more a');
    assert.equal(list.length, Math.min(5, all.length - 1), page);
    const same = list.map((l) => info[l].category === info[page].category);
    assert.deepEqual(same, [...same].sort((a, b) => b - a), page);
    newestFirst(list.filter((_, i) => same[i]), page);
    newestFirst(list.filter((_, i) => !same[i]), page);
  }
});

test('Alle Sprachen nennen dieselbe Veröffentlichung und denselben Bereich', () => {
  const byKey = (lang) => Object.fromEntries(readdirSync(new URL(`src/content/articles/${lang}`, root)).map((f) => read(`src/content/articles/${lang}/${f}`)).map((s) => [s.match(/^key: (.+)$/m)[1], s.match(/^published: "(.+)"$/m)?.[1] + s.match(/^category: (.+)$/m)?.[1]]));
  assert.deepEqual(byKey('de'), byKey('en'));
  assert.deepEqual(byKey('de'), byKey('es'));
});
