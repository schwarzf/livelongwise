// Barrierefreiheit, Lesbarkeit der Diagramme und Navigation auf der gebauten Website.
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { after, before, test } from 'node:test';
import { dist, launch, origin, visitor } from './visitor.mjs';

const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const rules = ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa', 'best-practice'];
let browser;
before(async () => { browser = await launch(); });
after(() => browser.close());

const audit = async (page) => {
  await page.evaluate(axe);
  return page.evaluate(async (runOnly) => (await globalThis.axe.run(document, { runOnly })).violations.map((v) => `${v.id}: ${v.nodes[0].html.slice(0, 120)}`), rules);
};

// Alle deutschen Seiten, dazu je einige auf Englisch und Spanisch. Der Aufbau ist in allen Sprachen gleich.
const german = readdirSync(`${dist}de`, { recursive: true }).filter((f) => f.endsWith('index.html')).map((f) => `/de/${f.slice(0, -10)}`);
const pages = [...german, '/en/ate-too-much/', '/en/what-works/', '/es/sueno/', '/es/test-de-ci/', '/es/privacidad/'];
for (const colorScheme of ['light', 'dark']) test(`Keine Barrieren nach WCAG 2.2 AA (${colorScheme})`, async () => {
  const width = colorScheme === 'dark' ? 390 : 1280;
  const { context } = await visitor(browser, { colorScheme, viewport: { width, height: 900 } });
  assert.ok(german.length > 20);
  const queue = [...pages];
  const found = [];
  await Promise.all(Array.from({ length: 4 }, async () => {
    const page = await context.newPage();
    for (let path = queue.pop(); path; path = queue.pop()) {
      await page.goto(origin + path);
      found.push(...(await audit(page)).map((v) => `${path} ${v}`));
    }
  }));
  assert.deepEqual(found, []);
  await context.close();
});

test('Keine Barrieren während der Tests, auch auf kleinen Handys', async () => {
  for (const colorScheme of ['light', 'dark']) {
    const { context, page } = await visitor(browser, { colorScheme, viewport: { width: 320, height: 640 } });
    for (const [path, age, start] of [['/de/iq-test/', '#iq-age', '#iq-start'], ['/de/biologisches-alter-test/', '#bio-age', '#bio-start']]) {
      await page.goto(origin + path);
      const field = page.locator(age);
      if (await field.evaluate((e) => e.tagName) === 'SELECT') await field.selectOption('50'); else await field.fill('50');
      await page.click(start);
      assert.deepEqual(await audit(page), [], `${path} Aufgabe`);
      const small = await page.locator('.quiz button:visible').evaluateAll((all) => all.map((b) => b.getBoundingClientRect()).filter((b) => b.width < 43 || b.height < 43).length);
      assert.equal(small, 0, `${path}: zu kleine Tippflächen`);
      await page.locator('[data-jump]').last().click();
      await page.click('[data-go=next]');
      assert.deepEqual(await audit(page), [], `${path} Ergebnis`);
    }
    await context.close();
  }
});

for (const width of [320, 390]) test(`Doppelte Schriftgröße bei ${width} px: Kein Text wird abgeschnitten, das Sprachmenü bleibt im Bild`, async () => {
  const { context, page } = await visitor(browser, { viewport: { width, height: 800 } });
  for (const path of ['/de/', '/de/datenschutz/', '/de/was-wirkt/', '/de/ernaehrung/', '/de/iq-test/', '/es/privacidad/']) {
    await page.goto(origin + path);
    await page.addStyleTag({ content: 'html { font-size: 200% }' });
    const cut = await page.evaluate(() => {
      const walker = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      const found = [];
      while (walker.nextNode()) {
        if (!walker.currentNode.textContent.trim() || walker.currentNode.parentElement.closest('svg, script, style')) continue;
        range.selectNodeContents(walker.currentNode);
        if ([...range.getClientRects()].some((r) => r.width && r.right > innerWidth + 1)) found.push(walker.currentNode.textContent.trim().slice(0, 60));
      }
      return found;
    });
    assert.deepEqual(cut, [], path);
    await page.click('.lang-menu summary');
    const box = await page.locator('.lang-menu nav').boundingBox();
    assert.ok(box.x >= 0 && box.x + box.width <= width, `${path}: Sprachmenü ragt hinaus`);
  }
  await context.close();
});

test('Kontrastmodus: Balken und gewählte Antworten bleiben sichtbar', async () => {
  const { context, page } = await visitor(browser, { forcedColors: 'active' });
  const color = (locator) => locator.evaluate((e) => getComputedStyle(e).backgroundColor);
  await page.goto(`${origin}/de/bewegung/`);
  assert.notEqual(await color(page.locator('.bar').first()), await color(page.locator('body')));
  await page.goto(`${origin}/de/was-wirkt/`);
  assert.notEqual(await color(page.locator('.chips [aria-pressed=true]')), await color(page.locator('.chips [aria-pressed=false]').first()));
  await context.close();
});

test('Inhaltsverzeichnis: auf dem Handy zugeklappt, am Computer offen', async () => {
  for (const [width, open] of [[390, false], [1280, true]]) {
    const { context, page } = await visitor(browser, { viewport: { width, height: 800 } });
    await page.goto(`${origin}/de/schlaf/`);
    assert.equal(await page.locator('.toc li').first().isVisible(), open);
    if (!open) await page.click('.toc summary');
    await page.locator('.toc a').last().click();
    assert.match(page.url(), /#/);
    await context.close();
  }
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
    const boxes = await links.evaluateAll((all) => all.map((a) => { const r = a.getBoundingClientRect(); return [r.left, r.right, a.scrollWidth - a.clientWidth, r.top, r.bottom]; }));
    // Nebeneinander oder in der nächsten Zeile, aber nie übereinander und immer im Bild.
    boxes.forEach(([left, right, cut, top], i) => assert.ok(cut <= 1 && right <= width && (i === 0 || left >= boxes[i - 1][1] || top >= boxes[i - 1][4] - 1), `${lang}: Links überlagern sich`));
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

test('Beim Laden springt nichts, auch wenn die Schrift spät kommt', async () => {
  for (const [path, width] of [['/de/', 390], ['/es/', 390], ['/es/', 1350], ['/de/schlaf/', 390], ['/de/iq-test/', 390], ['/es/test-edad-biologica/', 390]]) {
    const { context, page } = await visitor(browser, { viewport: { width, height: 844 } });
    await context.route('**/*.woff2', async (route) => { await new Promise((done) => setTimeout(done, 300)); await route.fallback(); });
    await page.addInitScript(() => {
      window.shift = 0;
      new PerformanceObserver((list) => { for (const e of list.getEntries()) if (!e.hadRecentInput) window.shift += e.value; }).observe({ type: 'layout-shift', buffered: true });
    });
    await page.goto(origin + path, { waitUntil: 'networkidle' });
    await page.evaluate(() => document.fonts.ready);
    const shift = await page.evaluate(() => new Promise((done) => { requestAnimationFrame(() => setTimeout(() => done(window.shift), 100)); }));
    assert.ok(shift < 0.1, `${path} bei ${width} Pixeln: ${shift}`);
    await context.close();
  }
});

test('Auf dem kleinsten Handy ist die ganze Navigation sichtbar und gut zu treffen', async () => {
  const { context, page } = await visitor(browser, { viewport: { width: 320, height: 568 }, isMobile: true, hasTouch: true });
  for (const path of ['/de/', '/es/', '/de/alkohol/', '/es/tesis/']) {
    await page.goto(origin + path);
    const bad = await page.locator('header a, header button, header summary, footer a, .meta a, .more a').evaluateAll((all) => all.map((e) => [e.textContent.trim(), e.getBoundingClientRect()])
      .filter(([, r]) => r.width && (r.left < 0 || r.right > innerWidth || r.height < 40)).map(([name, r]) => `${name} ${Math.round(r.right)} ${Math.round(r.height)}`));
    assert.deepEqual(bad, [], path);
  }
  await context.close();
});
