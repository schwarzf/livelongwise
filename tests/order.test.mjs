// Neue Artikel stehen auf der Startseite und unter „Weiterlesen“ oben.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { parse } from 'node-html-parser';

const root = new URL('../site/', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');

for (const lang of ['de', 'en']) test(`Neueste Artikel zuerst (${lang})`, () => {
  const date = Object.fromEntries(readdirSync(new URL(`src/content/articles/${lang}`, root)).map((f) => [`/${lang}/${f.replace('.mdx', '')}/`, read(`src/content/articles/${lang}/${f}`).match(/^published: "(.+)"$/m)?.[1]]).filter(([, d]) => d));
  const check = (page, selector, count) => {
    const links = parse(read(`dist${page}index.html`)).querySelectorAll(selector).map((a) => a.getAttribute('href'));
    assert.equal(links.length, count, page);
    const dates = links.map((l) => date[l]);
    assert.deepEqual(dates, [...dates].sort().reverse(), page);
  };
  const all = Object.keys(date);
  check(`/${lang}/`, '.feature a', all.length);
  for (const page of all) check(page, '.more a', all.length - 1);
});

test('Beide Sprachen nennen dieselbe Veröffentlichung', () => {
  const byKey = (lang) => Object.fromEntries(readdirSync(new URL(`src/content/articles/${lang}`, root)).map((f) => read(`src/content/articles/${lang}/${f}`)).map((s) => [s.match(/^key: (.+)$/m)[1], s.match(/^published: "(.+)"$/m)?.[1]]));
  assert.deepEqual(byKey('de'), byKey('en'));
});
