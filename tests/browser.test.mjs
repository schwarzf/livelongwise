// Prüft die gebaute Website in einem echten Browser: Darstellung, Umschalter, Weiterleitung, Datensparsamkeit.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { dist, launch, origin, visitor } from './visitor.mjs';

const paths = readdirSync(dist, { recursive: true }).filter((f) => f.endsWith('index.html')).map((f) => `/${f.replace(/index\.html$/, '')}`);
let browser;
before(async () => { browser = await launch(); });
after(() => browser?.close());
const theme = (page) => page.evaluate(() => ({ dark: getComputedStyle(document.body).backgroundColor === 'rgb(12, 26, 41)', stored: localStorage.getItem('theme') }));

test('Alle Seiten laden fehlerfrei, passen aufs Handy und speichern nichts', async () => {
  const { context, page, external, errors } = await visitor(browser);
  for (const path of paths) {
    await page.goto(origin + path, { waitUntil: 'load' });
    if (path === '/') await page.waitForURL(`${origin}/de/`);
    const state = await page.evaluate(() => ({ width: document.documentElement.scrollWidth, stored: localStorage.length + sessionStorage.length }));
    assert.ok(state.width <= 390, `${path} ist ${state.width} Pixel breit`);
    const cut = await page.locator('.scale .target').evaluateAll((all) => all.filter((e) => e.scrollWidth > e.clientWidth).map((e) => e.textContent));
    assert.deepEqual(cut, [], `${path}: Beschriftung ragt aus dem Balken`);
    assert.equal(state.stored, 0, `${path} speichert Daten`);
  }
  assert.deepEqual(errors, []);
  assert.deepEqual(await context.cookies(), []);
  assert.deepEqual([...new Set(external.map((u) => u.host))], ['livelongwise-zaehler.florian-schwarz2.workers.dev']);
  await context.close();
});

for (const system of ['light', 'dark']) test(`Umschalter folgt dem System (${system}) und merkt sich nur eine Abweichung`, async () => {
  const { context, page } = await visitor(browser, { colorScheme: system });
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
  for (const [locale, target] of [['de-AT', '/de/'], ['en-US', '/en/'], ['es-MX', '/es/'], ['fr-FR', '/en/']]) {
    const { context, page } = await visitor(browser, { locale });
    await page.goto(`${origin}/`);
    await page.waitForURL(origin + target);
    await context.close();
  }
});

test('Sprachmenü: alle Sprachen, bleibt auf derselben Seite, per Tastatur und außerhalb schließbar', async () => {
  const { context, page } = await visitor(browser, { viewport: { width: 320, height: 640 } });
  const open = () => page.evaluate(() => document.querySelector('.lang-menu').open);
  await page.goto(`${origin}/de/schlaf/`);
  assert.equal(await page.isVisible('.lang-menu a'), false);
  await page.focus('.lang-menu summary');
  await page.keyboard.press('Enter');
  assert.deepEqual(await page.locator('.lang-menu a').allInnerTexts(), ['Deutsch', 'English', 'Español']);
  assert.equal(await page.getAttribute('.lang-menu a[lang=de]', 'aria-current'), 'true');
  const box = await page.locator('.lang-menu nav').boundingBox();
  assert.ok(box.x >= 0 && box.x + box.width <= 320, 'Menü ragt aus dem Bild');
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 320);
  await page.keyboard.press('Escape');
  assert.equal(await open(), false);
  await page.click('.lang-menu summary');
  await page.mouse.click(20, 600);
  assert.equal(await open(), false);
  for (const [lang, path] of [['en', '/en/sleep/'], ['es', '/es/sueno/'], ['de', '/de/schlaf/']]) {
    await page.click('.lang-menu summary');
    await page.click(`.lang-menu a[lang=${lang}]`);
    assert.equal(page.url(), origin + path);
  }
  await context.close();
});

test('Sprachmenü funktioniert ohne JavaScript', async () => {
  const { context, page } = await visitor(browser, { javaScriptEnabled: false });
  await page.goto(`${origin}/en/sleep/`);
  await page.click('.lang-menu summary');
  await page.click('.lang-menu a[lang=es]');
  assert.equal(page.url(), `${origin}/es/sueno/`);
  await context.close();
});

test('Artikel sind ohne JavaScript lesbar', async () => {
  const { context, page } = await visitor(browser, { javaScriptEnabled: false });
  await page.goto(`${origin}/de/bewegung/`);
  assert.ok(await page.isVisible('article h2'));
  assert.equal(await page.isVisible('.theme'), false);
  await context.close();
});

test('Symbole der Urteile sitzen in der Mitte und sind unterscheidbar', async () => {
  const { context, page } = await visitor(browser);
  await page.goto(`${origin}/de/evidenz/`);
  const symbols = await page.locator('.legend .sym').evaluateAll((all) => all.map((el) => {
    const box = el.querySelector('path').getBBox();
    return { name: el.parentElement.className, off: [box.x + box.width / 2 - 12, box.y + box.height / 2 - 12], color: getComputedStyle(el).backgroundColor };
  }));
  assert.equal(symbols.length, 6);
  for (const s of symbols) assert.ok(s.off.every((o) => Math.abs(o) < 0.4), JSON.stringify(s));
  assert.equal(new Set(symbols.map((s) => s.color)).size, 6);
  await context.close();
});

test('Forschungsteil ist zu, klappt per Klick und bei Links auf eine Aussage auf', async () => {
  const { context, page } = await visitor(browser);
  for (const path of paths.filter((p) => readFileSync(`${dist}${p}index.html`, 'utf8').includes('class="research"'))) {
    await page.goto(origin + path);
    const open = () => page.evaluate(() => document.querySelector('.research').open);
    assert.equal(await open(), false, path);
    assert.equal(await page.locator('.research .warn').count(), 0, path);
    const id = await page.locator('.research .claim').first().getAttribute('id');
    await page.click('.research > summary');
    assert.ok(await page.isVisible(`#${id}`), path);
    await page.goto('about:blank');
    await page.goto(`${origin}${path}#${id}`);
    assert.equal(await open(), true, `${path}#${id}`);
    assert.ok(await page.locator(`#${id}`).evaluate((e) => Math.abs(e.getBoundingClientRect().top) < 200), `${path}#${id} nicht im Bild`);
  }
  await context.close();
});

test('Pläne zum Aufklappen sind zu, enthalten keine Warnung und öffnen sich bei Links ins Innere', async () => {
  const { context, page } = await visitor(browser);
  const found = paths.filter((p) => readFileSync(`${dist}${p}index.html`, 'utf8').includes('class="fold"'));
  assert.ok(found.length > 0);
  for (const path of found) {
    await page.goto(origin + path);
    assert.equal(await page.locator('.fold[open]').count(), 0, path);
    assert.equal(await page.locator('.fold .warn').count(), 0, path);
    assert.ok(await page.locator('.content .warn').first().isVisible(), `${path}: Warnung nicht sichtbar`);
    const id = await page.locator('.fold h3').first().getAttribute('id');
    await page.goto('about:blank');
    await page.goto(`${origin}${path}#${id}`);
    assert.equal(await page.locator('.fold[open]').count(), 1, `${path}#${id}`);
    assert.ok(await page.locator(`[id="${id}"]`).isVisible(), `${path}#${id}`);
  }
  await context.close();
});
