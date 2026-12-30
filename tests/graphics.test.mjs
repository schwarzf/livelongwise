// Grafiken zum Übernehmen: Zahlen stimmen mit den Rohdaten, Bild, Code und Nutzungsregel passen zusammen.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { after, before, test } from 'node:test';
import { html, size } from '../scripts/graphics.mjs';
import { hard, texts, total } from '../site/src/graphics/anti-aging-trials.mjs';
import { launch, origin, visitor } from './visitor.mjs';

let browser;
before(async () => { browser = await launch(); });
after(() => browser?.close());
const root = new URL('../', import.meta.url);
const read = (path) => readFileSync(new URL(path, root), 'utf8');
const pages = { de: 'de/anti-aging-studien/', en: 'en/anti-ageing-trials/', es: 'es/estudios-antienvejecimiento/' };

test('Grafik und Artikel nennen die Zahlen aus den Rohdaten', () => {
  const [head, ...rows] = read('research/topics/trial-registry/analysis/trial-registry.csv').trim().split('\n').map((l) => l.split(','));
  const col = (name) => head.indexOf(name);
  // Vor den benutzten Spalten steht kein Feld mit Komma, der Name des Trägers ist abgekürzt.
  assert.ok(rows.every((r) => r.length === head.length));
  const core = rows.filter((r) => r[col('rules')] && Number(r[col('n_primary')]) > 0).map((r) => ({ year: Number(r[col('start_year')]), kinds: r[col('classes')].split('|') }));
  const count = (kind, list = core) => list.filter((r) => r.kinds.includes(kind)).length;
  assert.deepEqual([core.length, count('hard')], [total, hard]);
  const article = read('site/src/content/articles/de/anti-aging-studien.mdx');
  assert.deepEqual([...article.matchAll(/value: (\d+)/g)].map((m) => Number(m[1])), ['lab', 'other', 'function', 'clock', 'safety', 'hard'].map((k) => count(k)));
  const early = core.filter((r) => r.year >= 2015 && r.year <= 2019);
  const late = core.filter((r) => r.year >= 2020);
  assert.deepEqual([early.length, count('clock', early), late.length, count('clock', late)], [66, 3, 350, 83]);
  for (const lang of ['de', 'en', 'es']) {
    const picture = html(lang);
    assert.equal(picture.match(/<circle class="hard"/g).length, hard);
    assert.equal(picture.match(/<circle /g).length, total);
    assert.match(`${texts[lang].dots} ${texts[lang].alt}`, new RegExp(`${total}[\\s\\S]*${total}[\\s\\S]*${hard}[\\s\\S]*${total - hard}`));
    const png = readFileSync(new URL(`site/public/graphics/anti-aging-trials-${lang}.png`, root));
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [size, size]);
  }
});

for (const [lang, path] of Object.entries(pages)) test(`Grafik (${lang}): Bild lädt, Code zeigt auf Bild und Seite, nichts wird gesendet`, async () => {
  const { context, page, errors, requests } = await visitor(browser);
  await context.grantPermissions(['clipboard-read', 'clipboard-write']);
  await page.goto(origin + '/' + path);
  await page.locator('.graphic').scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector('.graphic img').naturalWidth === 1200);
  await page.waitForLoadState('networkidle');
  const before = requests.length;
  await page.click('.graphic button');
  await page.locator('.graphic .done').filter({ hasText: /\S/ }).waitFor();
  const code = await page.evaluate(() => navigator.clipboard.readText());
  const parts = await page.evaluate((c) => {
    const doc = new DOMParser().parseFromString(c, 'text/html');
    return { links: [...doc.links].map((a) => a.href), image: doc.images[0].src, alt: doc.images[0].alt, text: doc.querySelector('figcaption').textContent, scripts: doc.scripts.length };
  }, code);
  assert.deepEqual(parts.links, [`${origin}/${path}`, `${origin}/${path}`]);
  assert.equal(parts.image, `${origin}/graphics/anti-aging-trials-${lang}.png`);
  assert.equal(parts.alt, texts[lang].alt);
  assert.match(parts.text, /Livelongwise$/);
  assert.equal(parts.scripts, 0);
  assert.equal(await page.locator('.graphic a[download]').getAttribute('href'), `/graphics/anti-aging-trials-${lang}.png`);
  assert.match(await page.innerText('.graphic'), /nofollow/);
  assert.equal(requests.length, before);
  assert.deepEqual(errors, []);
  await context.close();
});

test('Ohne Zwischenablage erscheint der Code zum Kopieren von Hand', async () => {
  const { context, page } = await visitor(browser);
  await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
  await page.goto(origin + '/' + pages.de);
  await page.click('.graphic button');
  await page.locator('.graphic .code').waitFor();
  assert.match(await page.innerText('.graphic .done'), /von Hand/);
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth) <= 390);
  await context.close();
});

test('Lizenz, Impressum und Datenschutzerklärung nennen die Ausnahme für Grafiken', () => {
  const article = (path) => read(`site/src/content/articles/${path}.mdx`);
  for (const [text, words] of [[read('LICENSE'), /"Bild herunterladen"[\s\S]*"Download image"/], [article('de/impressum'), /„Bild herunterladen“/], [article('en/legal-notice'), /"Download image"/], [article('es/aviso-legal'), /«Descargar imagen»/], [article('de/datenschutz'), /Eingebettete Grafiken/], [article('en/privacy'), /Embedded graphics/], [article('es/privacidad'), /Gráficos insertados/]]) assert.match(text, words);
});
