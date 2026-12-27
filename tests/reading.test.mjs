// Themenfilter, Lesezeit, geschützte Leerzeichen und Navigationspfad.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { parse } from 'node-html-parser';
import { bind } from '../site/after-build.mjs';
import { launch, origin, visitor } from './visitor.mjs';

let browser;
before(async () => { browser = await launch(); });
after(() => browser?.close());
const root = new URL('../site/dist/', import.meta.url);
const pages = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.html'));

test('Themenfilter zeigt nur das gewählte Thema, zählt richtig und sendet nichts', async () => {
  for (const path of ['de/was-wirkt/', 'en/what-works/', 'es/que-funciona/']) {
    const { context, page, requests, errors } = await visitor(browser);
    await page.goto(`${origin}/${path}`);
    await page.waitForLoadState('networkidle');
    const before = requests.length;
    const visible = () => page.locator('.group li:visible').count();
    const all = await visible();
    let sum = 0;
    for (const button of await page.locator('.filter [data-show]:not([data-show=""])').all()) {
      await button.click();
      const count = await visible();
      assert.ok(count > 0 && count < all, path);
      assert.match(await page.innerText('.filter [role=status]'), new RegExp(`^${count} `));
      assert.equal(await page.locator('.filter [aria-pressed=true]').count(), 1);
      // Kein Urteil ohne Aussagen, kein Sprungziel ins Leere.
      assert.equal(await page.locator('.group:visible').count(), await page.locator('.toc li:not([hidden])').count());
      sum += count;
    }
    assert.equal(sum, all, path);
    await page.click('.filter [data-show=""]');
    assert.equal(await visible(), all);
    assert.equal(requests.length, before);
    assert.deepEqual(errors, []);
    await context.close();
  }
});

test('Ohne JavaScript stehen alle Aussagen da und der Filter fehlt', async () => {
  const { context, page } = await visitor(browser, { javaScriptEnabled: false });
  await page.goto(`${origin}/de/was-wirkt/`);
  assert.equal(await page.isVisible('.filter'), false);
  assert.ok(await page.locator('.group li:visible').count() > 60);
  await context.close();
});

test('Lesezeit steht auf der Startseite und im Artikel gleich', () => {
  for (const lang of ['de', 'en', 'es']) {
    for (const card of parse(readFileSync(new URL(`${lang}/index.html`, root), 'utf8')).querySelectorAll('.feature')) {
      const time = card.querySelector('.small').text.split(' · ')[1];
      const minutes = parseInt(time, 10);
      assert.ok(minutes >= 2 && minutes <= 30, time);
      const article = readFileSync(new URL(`.${card.querySelector('a').getAttribute('href')}index.html`, root), 'utf8');
      assert.ok(parse(article).querySelector('.meta p').text.endsWith(time), card.text);
    }
  }
});

test('Zahl und Einheit werden nie getrennt', () => {
  assert.equal(bind('18 % und 120 mmHg, 3 kgs, 5 Tage'), '18\u00a0% und 120\u00a0mmHg, 3 kgs, 5 Tage');
  for (const file of pages) assert.doesNotMatch(readFileSync(new URL(file, root), 'utf8'), /\d (%|mmHg)/, file);
});

test('Navigationspfad: Trennzeichen steht auf dem Handy nie allein in einer Zeile', async () => {
  const { context, page } = await visitor(browser, { viewport: { width: 360, height: 800 } });
  await page.goto(`${origin}/de/was-haelt-dem-test-stand/`);
  const heights = await page.locator('.meta li').evaluateAll((items) => items.map((li) => li.offsetHeight - li.lastElementChild.offsetHeight));
  assert.ok(heights.every((h) => Math.abs(h) <= 2), String(heights));
  await context.close();
});
