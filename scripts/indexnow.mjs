// Meldet neue und geänderte Seiten per IndexNow an Bing und weitere Suchmaschinen (Google macht nicht mit).
// collect: vergleicht die gebaute Sitemap mit der veröffentlichten, läuft vor dem Deployment.
// submit: schickt die Liste ab, läuft danach. Ein Fehler hier hält die Veröffentlichung nie auf.
import { appendFileSync, readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const origin = 'https://livelongwise.com';
/** Kein Geheimnis: Das Verfahren verlangt, dass der Schlüssel öffentlich auf der Website liegt. */
export const key = '2c212cfde8fd0373e50f3fec889125d5';

/** @param {string} xml @returns {Map<string, string>} Adresse und Änderungsdatum */
export const entries = (xml) => new Map([...xml.matchAll(/<url><loc>([^<]+)<\/loc>(?:<lastmod>([^<]+)<\/lastmod>)?/g)].map((m) => [m[1], m[2] ?? '']));

/** Neue Adressen und solche mit anderem Datum. Ohne bisherigen Stand alle. */
export const changed = (after, before) => {
  const old = entries(before);
  return [...entries(after)].filter(([url, date]) => old.get(url) !== date).map(([url]) => url);
};

/** @param {string[]} urls */
export const payload = (urls) => ({ host: new URL(origin).host, key, keyLocation: `${origin}/${key}.txt`, urlList: urls });

// Der Zusatz umgeht den Zwischenspeicher von GitHub Pages.
const live = (path) => fetch(`${origin}/${path}?x=${Date.now()}`, { signal: AbortSignal.timeout(15_000) });
const wait = (ms) => new Promise((done) => { setTimeout(done, ms); });

async function collect() {
  // Fehlt die Schlüsseldatei online, wurde noch nie gemeldet. Dann zählt jede Seite als neu.
  const known = (await live(`${key}.txt`)).ok;
  const before = known ? await live('sitemap-0.xml') : null;
  if (before && !before.ok) throw new Error(`Sitemap online: HTTP ${before.status}`);
  const urls = changed(readFileSync('site/dist/sitemap-0.xml', 'utf8'), before ? await before.text() : '');
  console.log(`${urls.length} Seiten zu melden`, urls);
  if (process.env.GITHUB_OUTPUT) appendFileSync(process.env.GITHUB_OUTPUT, `urls=${JSON.stringify(urls)}\n`);
}

async function submit() {
  const urls = JSON.parse(process.env.URLS || '[]');
  if (!urls.length) return console.log('Nichts zu melden.');
  for (let i = 0; i < 12 && !(await live(`${key}.txt`)).ok; i++) await wait(5000);
  const response = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(payload(urls)), signal: AbortSignal.timeout(20_000),
  });
  // 200: angenommen, 202: angenommen, Schlüssel wird noch geprüft.
  if (![200, 202].includes(response.status)) throw new Error(`HTTP ${response.status} ${(await response.text()).slice(0, 200)}`);
  console.log(`IndexNow: HTTP ${response.status}, ${urls.length} Seiten gemeldet.`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try {
    await { collect, submit }[process.argv[2]]();
  } catch (error) {
    console.log(`::warning::IndexNow: ${error.message}`);
  }
}
