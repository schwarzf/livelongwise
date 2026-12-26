// Barrierefreiheit, Lesbarkeit der Diagramme und Navigation auf der gebauten Website.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { after, before, test } from 'node:test';
import { launch, origin, visitor } from './visitor.mjs';

const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const rules = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'];
let browser;
before(async () => { browser = await launch(); });
after(() => browser.close());

const audit = async (page) => {
  await page.evaluate(axe);
  return page.evaluate(async (runOnly) => (await globalThis.axe.run(document, { runOnly })).violations.map((v) => `${v.id}: ${v.nodes[0].html.slice(0, 120)}`), rules);
};

const pages = ['/de/', '/en/ate-too-much/', '/de/bewegung/', '/es/sueno/', '/es/test-de-ci/', '/de/biologisches-alter-test/', '/de/thesen/', '/en/what-works/', '/de/neu/', '/es/privacidad/', '/de/themen/ernaehrung/', '/de/biohacking/'];
for (const colorScheme of ['light', 'dark']) test(`Keine Barrieren nach WCAG 2.2 AA (${colorScheme})`, async () => {
  const width = colorScheme === 'dark' ? 390 : 1280;
  const { context, page } = await visitor(browser, { colorScheme, viewport: { width, height: 900 } });
  const found = [];
  for (const path of pages) {
    await page.goto(origin + path);
    found.push(...(await audit(page)).map((v) => `${path} ${v}`));
  }
  assert.deepEqual(found, []);
  await context.close();
});

test('Gegenprobe: Die Prüfung erkennt zu schwachen Kontrast und fehlende Beschriftung', async () => {
  const { context, page } = await visitor(browser);
  await page.goto(`${origin}/de/`);
  await page.evaluate(() => { document.querySelector('main').insertAdjacentHTML('beforeend', '<p style="color:#ccc;background:#fff">Text</p><img src="/icon.png">'); });
  const found = (await audit(page)).join(' ');
  assert.match(found, /color-contrast/);
  assert.match(found, /image-alt/);
  await context.close();
});

test('Skalen: Zahlen stehen unter dem Balken und über der Erklärung', async () => {
  const { context, page } = await visitor(browser);
  for (const path of ['/de/bewegung/', '/de/schlaf/', '/es/alcohol/']) {
    await page.goto(origin + path);
    const wrong = await page.evaluate(() => [...document.querySelectorAll('.scale')].flatMap((scale) => {
      const top = scale.querySelector('.track').getBoundingClientRect().bottom;
      const bottom = scale.querySelector(':scope > p').getBoundingClientRect().top;
      return [...scale.querySelectorAll('.ticks span')].filter((t) => { const r = t.getBoundingClientRect(); return r.top < top || r.bottom > bottom + 1; }).map((t) => t.textContent);
    }));
    assert.deepEqual(wrong, [], path);
  }
  await context.close();
});

for (const width of [320, 390, 768, 1280]) test(`Navigation: alle Bereiche sind bei ${width} px erreichbar`, async () => {
  const { context, page } = await visitor(browser, { viewport: { width, height: 800 } });
  for (const [lang, count] of [['de', 3], ['en', 3], ['es', 3]]) {
    await page.goto(`${origin}/${lang}/`);
    const links = page.locator('.top .sections a');
    assert.equal(await links.count(), count);
    const boxes = await links.evaluateAll((all) => all.map((a) => { const r = a.getBoundingClientRect(); return [r.left, r.right, a.scrollWidth - a.clientWidth]; }));
    boxes.forEach(([left, , cut], i) => assert.ok(cut <= 1 && (i === 0 || left >= boxes[i - 1][1]), `${lang}: Links überlagern sich`));
    await links.last().click();
    assert.notEqual(page.url(), `${origin}/${lang}/`);
    assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${lang} läuft über`);
  }
  await context.close();
});

test('Startseite: Jedes Ziel führt zu einem Artikel mit erstem Schritt', async () => {
  const { context, page } = await visitor(browser);
  for (const lang of ['de', 'en', 'es']) {
    await page.goto(`${origin}/${lang}/`);
    const targets = await page.locator('.goals a').evaluateAll((links) => links.map((a) => a.href));
    assert.ok(targets.length >= 5);
    assert.equal(new Set(targets).size, targets.length);
    for (const url of targets) { await page.goto(url); assert.equal(await page.locator('.first-step').count(), 1, url); }
  }
  await context.close();
});

test('Urteile stehen überall in derselben Reihenfolge', async () => {
  const order = ['supported', 'uncertain', 'linked', 'no-benefit', 'risk', 'unknown'];
  const { context, page } = await visitor(browser);
  for (const [path, box, all] of [['/de/evidenz/', '.legend', true], ['/en/evidence/', '.legend', true], ['/es/evidencia/', '.legend', true], ['/de/demenz-vorbeugen/', '.overview', false], ['/de/was-wirkt/', 'main', false]]) {
    await page.goto(origin + path);
    const seen = await page.locator(box).first().locator('.verdict').evaluateAll((list, names) => [...new Set(list.map((v) => names.find((n) => v.classList.contains(n))))], order);
    assert.ok(seen.length > 1, path);
    assert.deepEqual(seen, all ? order : order.filter((v) => seen.includes(v)), path);
  }
  await context.close();
});
