// Prüft die gebaute Website in einem echten Browser: Darstellung, Umschalter, Weiterleitung, Datensparsamkeit.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { extname, join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const origin = 'https://livelongwise.com';
const dist = fileURLToPath(new URL('../site/dist/', import.meta.url));
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png' };
const paths = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('index.html')).map((f) => `/${f.replace(/index\.html$/, '')}`);
const local = '/opt/pw-browsers/chromium';
let browser;
before(async () => { browser = await chromium.launch(existsSync(local) ? { executablePath: local } : { channel: 'chrome' }); });
after(() => browser?.close());

/** Neuer Besucher. Liefert die Website aus site/dist und lässt keine Anfrage ins Internet. */
async function visitor(options = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 800 }, locale: 'de-DE', ...options });
  const external = [];
  const errors = [];
  await context.route('**/*', (route) => {
    const url = new URL(route.request().url());
    if (url.origin !== origin) { external.push(url); return route.fulfill({ status: 200, contentType: 'image/gif', body: '' }); }
    const file = join(dist, url.pathname.endsWith('/') ? `${url.pathname}index.html` : url.pathname);
    return existsSync(file) ? route.fulfill({ body: readFileSync(file), contentType: types[extname(file)] ?? 'text/plain' }) : route.fulfill({ status: 404, body: '' });
  });
  const page = await context.newPage();
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('response', (r) => { if (r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
  return { context, page, external, errors };
}
const theme = (page) => page.evaluate(() => ({ dark: getComputedStyle(document.body).backgroundColor === 'rgb(12, 26, 41)', stored: localStorage.getItem('theme') }));

test('Alle Seiten laden fehlerfrei, passen aufs Handy und speichern nichts', async () => {
  const { context, page, external, errors } = await visitor();
  for (const path of paths) {
    await page.goto(origin + path, { waitUntil: 'load' });
    if (path === '/') await page.waitForURL(`${origin}/de/`);
    const state = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, stored: localStorage.length + sessionStorage.length }));
    assert.ok(state.width <= 390, `${path} ist ${state.width} Pixel breit`);
    assert.equal(state.stored, 0, `${path} speichert Daten`);
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(await context.cookies(), []);
  assert.deepEqual([...new Set(external.map((u) => u.host))], ['hit.trackboxx.info']);
  await context.close();
});

for (const system of ['light', 'dark']) test(`Umschalter folgt dem System (${system}) und merkt sich nur eine Abweichung`, async () => {
  const { context, page } = await visitor({ colorScheme: system });
  const dark = system === 'dark';
  await page.goto(`${origin}/de/schlaf/`);
  assert.deepEqual(await theme(page), { dark, stored: null });
  await page.click('.theme');
  assert.deepEqual(await theme(page), { dark: !dark, stored: dark ? 'light' : 'dark' });
  await page.goto(`${origin}/en/`);
  assert.deepEqual(await theme(page), { dark: !dark, stored: dark ? 'light' : 'dark' });
  assert.equal(await page.getAttribute('.theme', 'aria-pressed'), String(!dark));
  await page.click('.theme');
  assert.deepEqual(await theme(page), { dark, stored: null });
  await context.close();
});

test('Startadresse leitet je nach Browsersprache weiter', async () => {
  for (const [locale, target] of [['de-AT', '/de/'], ['en-US', '/en/'], ['fr-FR', '/en/']]) {
    const { context, page } = await visitor({ locale });
    await page.goto(`${origin}/`);
    await page.waitForURL(origin + target);
    await context.close();
  }
});

test('Sprachumschalter bleibt auf derselben Seite', async () => {
  const { context, page } = await visitor();
  await page.goto(`${origin}/de/schlaf/`);
  await page.click('nav a[lang=en]');
  assert.equal(page.url(), `${origin}/en/sleep/`);
  await context.close();
});

test('Artikel sind ohne JavaScript lesbar', async () => {
  const { context, page } = await visitor({ javaScriptEnabled: false });
  await page.goto(`${origin}/de/bewegung/`);
  assert.ok(await page.isVisible('article h2'));
  assert.equal(await page.isVisible('.theme'), false);
  await context.close();
});
