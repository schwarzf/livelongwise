// Frage des Tages, „Neu“, Link je Aussage und Zitierhilfe.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { parse } from 'node-html-parser';
import { launch, origin, visitor } from './visitor.mjs';

let browser;
before(async () => { browser = await launch(); });
after(() => browser?.close());
const pages = new Map();
const dist = (path) => {
  if (!pages.has(path)) pages.set(path, parse(readFileSync(new URL(`../site/dist/${path}index.html`, import.meta.url), 'utf8')));
  return pages.get(path);
};

test('Frage des Tages wechselt täglich, löst auf und sendet und speichert nichts', async () => {
  const seen = new Set();
  for (const day of [1, 2, 3, 4]) {
    const { context, page, requests, errors } = await visitor(browser);
    await page.clock.setFixedTime(new Date(2027, 0, day, 12));
    await page.goto(`${origin}/de/`);
    await page.waitForLoadState('networkidle');
    const before = requests.length;
    const question = await page.innerText('.daily .prompt');
    assert.match(question, /^\p{Lu}.+\?$/u);
    seen.add(question);
    assert.equal(await page.isVisible('.daily .solution'), false);
    await page.click('.daily [data-pick=open]');
    assert.match(await page.innerText('.daily .solution'), /^(Richtig|Nicht ganz)\. Die Antwort lautet: (Ja|Noch offen|Nein)\. \S/);
    assert.equal(requests.length, before);
    assert.equal(await page.evaluate(() => localStorage.length + sessionStorage.length), 0);
    assert.deepEqual(errors, []);
    await page.click('.daily .solution a');
    await page.waitForURL(/#/);
    await page.locator(':target.claim').waitFor();
    await context.close();
  }
  assert.equal(seen.size, 4);
});

test('Frage des Tages ist eine echte Frage, die Antwort passt zum Urteil', () => {
  for (const lang of ['de', 'en', 'es']) {
    const list = JSON.parse(dist(`${lang}/`).querySelector('#daily-data').rawText);
    assert.equal(list.length, 60, 'Die Startseite lädt höchstens 60 Fragen mit');
    for (const x of list) {
      assert.match(x.name, lang === 'es' ? /¿.+\?$/ : /^\p{Lu}[^?]+\?$/u);
      assert.equal(x.answer, { supported: 'yes', risk: 'no', 'no-benefit': 'no' }[x.verdict] ?? 'open', x.name);
      const [path, anchor] = x.path.slice(1).split('#');
      assert.ok(dist(path).querySelector(`.claim[id="${anchor}"]`), `${x.path} führt ins Leere`);
    }
  }
});

test('„Neu“ nennt jeden Artikel und jede These, neueste zuerst', () => {
  for (const [lang, path, theses] of [['de', 'de/neu/', 'de/thesen/'], ['en', 'en/new/', 'en/theses/'], ['es', 'es/novedades/', 'es/tesis/']]) {
    const links = dist(path).querySelectorAll('.news li a').map((a) => a.getAttribute('href'));
    for (const a of dist(`${lang}/`).querySelectorAll('.topics li a')) if (!/\/(themen|topics|temas)\//.test(a.getAttribute('href'))) assert.ok(links.includes(a.getAttribute('href')), a.getAttribute('href'));
    for (const x of dist(theses).querySelectorAll('.thesis')) assert.ok(links.includes(`/${theses}#${x.getAttribute('aria-labelledby')}`), x.getAttribute('aria-labelledby'));
    const days = dist(path).querySelectorAll('.news h2 time').map((t) => t.getAttribute('datetime'));
    assert.deepEqual(days, [...days].sort().reverse());
  }
});

test('Jede Aussage hat einen eigenen Link, jeder Artikel eine Zitierangabe', () => {
  for (const path of ['de/biohacking/', 'en/longevity-basics/', 'es/longevidad-lo-basico/']) {
    const page = dist(path);
    for (const c of page.querySelectorAll('.claim')) assert.equal(c.querySelector('.anchor').getAttribute('href'), `#${c.id}`);
    assert.match(page.querySelector('.cite-box .reference').text, new RegExp(`Livelongwise \\(\\d{4}\\): .+ ${origin}/${path}`.replace(origin, 'https://livelongwise.com')));
  }
});
