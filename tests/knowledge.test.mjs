// Thesen, Gesamtübersicht, Themenseiten, Feeds und interne Verlinkung der gebauten Website.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { parse } from 'node-html-parser';
import { parse as yaml } from 'yaml';

const origin = 'https://livelongwise.com';
const path = (p) => fileURLToPath(new URL(`../${p}`, import.meta.url));
const read = (p) => readFileSync(path(p), 'utf8');
const page = (url) => parse(read(`site/dist${url}index.html`));
const text = (el) => el.text.replace(/\s+/g, ' ').trim();
const theses = readdirSync(path('data/theses')).map((f) => yaml(read(`data/theses/${f}`)));
const urls = [...read('site/dist/sitemap-0.xml').matchAll(/<loc>([^<]+)/g)].map((m) => m[1].replace(origin, '')).filter((u) => u !== '/');
const special = {
  de: { theses: '/de/thesen/', findings: '/de/was-wirkt/', hubs: '/de/themen/' },
  en: { theses: '/en/theses/', findings: '/en/what-works/', hubs: '/en/topics/' },
  es: { theses: '/es/tesis/', findings: '/es/que-funciona/', hubs: '/es/temas/' },
};
const articles = (lang) => readdirSync(path(`site/src/content/articles/${lang}`)).map((f) => {
  const s = read(`site/src/content/articles/${lang}/${f}`);
  return { url: `/${lang}/${f.replace('.mdx', '')}/`, body: s, key: s.match(/^key: (.+)$/m)[1], category: s.match(/^category: (.+)$/m)?.[1], published: s.match(/^published: "(.+)"$/m)?.[1] };
}).filter((a) => a.published);
const graph = (root, type) => JSON.parse(root.querySelector('script[type="application/ld+json"]').text)['@graph'].find((x) => x['@type'] === type);

for (const lang of ['de', 'en', 'es']) {
  const s = special[lang];

  test(`Thesen (${lang}): Gegenargumente, Zuversicht, Abbruchbedingung und Hinweise sind sichtbar`, () => {
    const root = page(s.theses);
    assert.match(text(root.querySelector('.notice')), { de: /KI.*kein gesichertes Wissen.*noch nicht geprüft/, en: /AI.*not established knowledge.*not yet been reviewed/, es: /IA.*no conocimiento seguro.*Ningún profesional sanitario/ }[lang]);
    assert.ok(root.querySelector('#doctor') && root.querySelector('.refs li'));
    assert.equal(root.querySelectorAll('.thesis').length, theses.length);
    for (const t of theses) {
      const box = root.querySelectorAll('.thesis').find((x) => x.querySelector(`#${t.id}`));
      assert.match(text(box.querySelector('.confidence')), new RegExp(`${t.confidence} `), t.id);
      assert.equal(box.querySelectorAll('.contra li').length, t.contra.length, t.id);
      const all = text(box);
      for (const part of [t.refute, t.action, ...(t.warning ? [t.warning] : [])]) assert.ok(all.includes(part[lang]), `${t.id}: ${part[lang]}`);
      const home = articles(lang).find((a) => a.key === t.article).url;
      assert.ok(page(home).querySelector(`.own a[href="${s.theses}#${t.id}"]`), `${home} verweist nicht auf ${t.id}`);
    }
  });

  test(`Gesamtübersicht (${lang}): jede Aussage aus den Artikeln steht genau einmal darin`, () => {
    const listed = page(s.findings).querySelectorAll('.findings a').map((a) => a.getAttribute('href').split('#')[1]).sort();
    const used = new Set(articles(lang).flatMap((a) => [...a.body.matchAll(/<Claim\s+id="([^"]+)"/g)].map((m) => m[1])));
    assert.deepEqual(listed, [...used].sort());
  });

  test(`Themenseiten (${lang}): ab drei Artikeln, mit allen Artikeln des Bereichs`, () => {
    const count = Object.groupBy(articles(lang), (a) => a.category);
    const expected = Object.values(count).filter((l) => l.length >= 3);
    const hubs = urls.filter((u) => u.startsWith(s.hubs));
    assert.equal(hubs.length, expected.length);
    for (const hub of hubs) {
      const links = page(hub).querySelectorAll('.planned a').map((a) => a.getAttribute('href')).sort();
      assert.ok(expected.some((l) => l.map((a) => a.url).sort().join() === links.join()), hub);
    }
  });

  test(`Feed (${lang}): neueste Artikel zuerst, gültige Adressen`, () => {
    const xml = read(`site/dist/${lang}/feed.xml`);
    const links = [...xml.matchAll(/<item>[\s\S]*?<link>([^<]+)/g)].map((m) => m[1]);
    const newest = articles(lang).sort((a, b) => b.published.localeCompare(a.published)).slice(0, 30);
    assert.equal(links.length, newest.length);
    assert.deepEqual([...links].sort(), newest.map((a) => origin + a.url).sort());
    const dates = [...xml.matchAll(/<pubDate>([^<]+)/g)].map((m) => Date.parse(m[1]));
    assert.ok(dates.every((d, i) => Number.isFinite(d) && (!i || d <= dates[i - 1])));
    assert.doesNotMatch(xml, /&(?!amp;|lt;|gt;|quot;|#)/);
  });
}

test('Suchmaschinen: Artikel nennen Datum, Bereich und Quellen so, wie sie auf der Seite stehen', () => {
  for (const a of [...articles('de'), ...articles('en'), ...articles('es')]) {
    const root = page(a.url);
    const data = graph(root, 'Article');
    assert.equal(data.datePublished, a.published.slice(0, 10), a.url);
    assert.ok(data.datePublished <= data.dateModified, `${a.url}: geändert vor Veröffentlichung`);
    assert.equal(root.querySelector('.meta time').getAttribute('datetime'), data.datePublished, a.url);
    assert.deepEqual([...data.citation].sort(), root.querySelectorAll('.refs li').map((li) => li.querySelector('a').getAttribute('href')).sort(), a.url);
  }
});

test('Brotkrumen: sichtbar und in den strukturierten Daten gleich', () => {
  for (const u of urls.filter((x) => !/^\/(de|en|es)\/$/.test(x))) {
    const root = page(u);
    const shown = root.querySelectorAll('.meta ol li').map((li) => text(li));
    assert.deepEqual(graph(root, 'BreadcrumbList').itemListElement.map((x) => parse(x.name).text), shown, u);
    assert.ok(shown.length >= 2, u);
  }
});

test('Jede Seite ist von der Startseite aus mit höchstens zwei Klicks erreichbar', () => {
  for (const lang of ['de', 'en', 'es']) {
    const links = (u) => page(u).querySelectorAll('a[href]').map((a) => new URL(a.getAttribute('href'), origin + u)).filter((x) => x.origin === origin && x.pathname.endsWith('/')).map((x) => x.pathname);
    const first = new Set(links(`/${lang}/`));
    const near = new Set([`/${lang}/`, ...first, ...[...first].filter((u) => urls.includes(u)).flatMap(links)]);
    assert.deepEqual(urls.filter((u) => u.startsWith(`/${lang}/`) && !near.has(u)), []);
  }
});

test('Seiten bleiben schnell: höchstens 60 KB HTML und 60 KB Gestaltung, komprimiert', () => {
  const size = (p) => gzipSync(read(p)).length / 1024;
  for (const u of urls) assert.ok(size(`site/dist${u}index.html`) < 60, u);
  const css = readdirSync(path('site/dist/_astro')).filter((f) => f.endsWith('.css'));
  assert.ok(css.reduce((n, f) => n + size(`site/dist/_astro/${f}`), 0) < 60);
});
