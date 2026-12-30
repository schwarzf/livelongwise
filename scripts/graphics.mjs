// Zeichnet die Grafiken, die andere Websites übernehmen dürfen: `npm run graphics`. Ergebnis: site/public/graphics/.
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { hard, texts, total } from '../site/src/graphics/anti-aging-trials.mjs';

export const size = 1200;
const font = () => readFileSync(new URL('../node_modules/@fontsource-variable/hanken-grotesk/files/hanken-grotesk-latin-wght-normal.woff2', import.meta.url)).toString('base64');
const columns = 32;
const pitch = 33;

/** Seite mit einem Punkt je Studie. @param {'de' | 'en' | 'es'} lang */
export function html(lang) {
  const t = texts[lang];
  const dots = Array.from({ length: total }, (_, i) => {
    const x = (i % columns) * pitch + 16;
    const y = Math.floor(i / columns) * pitch + 16;
    return `<circle class="${i < hard ? 'hard' : 'other'}" cx="${x}" cy="${y}" r="${i < hard ? 15 : 10.5}"/>`;
  }).join('');
  return `<!doctype html><html lang="${lang}"><meta charset="utf-8"><style>
@font-face { font-family: Hanken; src: url(data:font/woff2;base64,${font()}); font-weight: 100 900; }
* { box-sizing: border-box; margin: 0; }
body { width: ${size}px; height: ${size}px; padding: 64px 72px 56px; background: #fff; color: #0f2a43; font: 500 34px/1.3 Hanken; display: flex; flex-direction: column; }
h1 { font-size: 66px; line-height: 1.08; letter-spacing: -.02em; font-weight: 750; text-wrap: balance; }
h1 span { white-space: nowrap; }
.dots { margin-top: 18px; color: #4a6076; }
svg { display: block; margin: 30px 0 28px; }
.other { fill: #a9bccc; } .hard { fill: #cf2f5c; }
p.row { display: grid; grid-template-columns: 150px 1fr; align-items: center; min-height: 100px; }
p.row strong { font-size: 82px; line-height: 1; font-weight: 750; letter-spacing: -.03em; }
p.row.first strong { color: #cf2f5c; } p.row.rest strong { color: #4a6076; font-size: 64px; }
footer { margin-top: auto; padding-top: 18px; border-top: 2px solid #cbd9e5; display: flex; justify-content: space-between; align-items: baseline; gap: 24px; font-size: 24px; color: #4a6076; }
footer b { color: #0f2a43; font-size: 32px; font-weight: 700; }
</style><h1>${t.title.replace(/\S+-\S+/g, '<span>$&</span>')}</h1><p class="dots">${t.dots}</p>
<svg width="${columns * pitch}" height="${Math.ceil(total / columns) * pitch}">${dots}</svg>
<p class="row first"><strong>${hard}</strong><span>${t.hard}</span></p><p class="row rest"><strong>${total - hard}</strong><span>${t.other}</span></p>
<footer><span>${t.origin}</span><b>livelongwise.com</b></footer></html>`;
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { launch } = await import('../tests/visitor.mjs');
  const browser = await launch();
  for (const lang of /** @type {const} */ (['de', 'en', 'es'])) {
    const page = await browser.newPage({ viewport: { width: size, height: size } });
    await page.setContent(html(lang));
    await page.evaluate(() => document.fonts.ready);
    const height = await page.evaluate(() => document.documentElement.scrollHeight);
    if (height > size) throw new Error(`${lang}: Inhalt ist ${height} Pixel hoch`);
    await page.screenshot({ path: fileURLToPath(new URL(`../site/public/graphics/anti-aging-trials-${lang}.png`, import.meta.url)) });
  }
  await browser.close();
}
