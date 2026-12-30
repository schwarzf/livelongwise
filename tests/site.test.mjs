// Prüft die fertig gebaute Website in site/dist. Vorher `npm run build` ausführen.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';
import { parse } from 'node-html-parser';

const origin = 'https://livelongwise.com';
const dist = fileURLToPath(new URL('../site/dist/', import.meta.url));
const files = readdirSync(dist, { recursive: true }).map((f) => f.replaceAll('\\', '/'));
const pages = files.filter((f) => f.endsWith('.html')).map((file) => {
  const html = readFileSync(join(dist, file), 'utf8');
  return { file, path: `/${file.replace(/index\.html$/, '')}`, html, root: parse(html) };
});
const byPath = new Map(pages.map((p) => [p.path, p]));
const inner = pages.filter((p) => p.path !== '/'); // Die Wurzel leitet nur zur passenden Sprache weiter.
const isNoindex = (p) => p.root.querySelector('meta[name=robots]')?.getAttribute('content') === 'noindex';
const indexable = inner.filter((p) => !isNoindex(p));
const attr = (p, selector, name) => p.root.querySelector(selector)?.getAttribute(name);
const lang = (p) => attr(p, 'html', 'lang');
const legal = { de: { imprint: '/de/impressum/', privacy: '/de/datenschutz/' }, en: { imprint: '/en/legal-notice/', privacy: '/en/privacy/' }, es: { imprint: '/es/aviso-legal/', privacy: '/es/privacidad/' } };
const operator = ['Florian Matthias Schwarz', 'Altvaterring 3', '86415 Mering', 'crowtech1322@gmail.com'];

/** Sammelt Fehler, damit ein Lauf alle Probleme auf einmal zeigt. */
const check = (name, find) => test(name, () => assert.deepEqual([...find()], []));

check('Links auf andere Websites öffnen einen neuen Tab, eigene nicht', function* () {
  for (const p of inner) for (const a of p.root.querySelectorAll('a[href]')) {
    const outside = /^https?:/.test(a.getAttribute('href')) && !a.getAttribute('href').startsWith(origin);
    const tab = a.getAttribute('target') === '_blank';
    if (outside !== tab || (outside && !a.getAttribute('rel')?.includes('noopener'))) yield `${p.path}: ${a.getAttribute('href')}`;
  }
});

test('Seiten wurden gebaut', () => assert.ok(pages.length >= 14));

check('Interne Links, Sprungmarken und Dateien existieren', function* () {
  for (const p of pages) for (const el of p.root.querySelectorAll('[href], [src]')) {
    const raw = (el.getAttribute('href') ?? el.getAttribute('src')).replaceAll('&amp;', '&');
    const url = new URL(raw, origin + p.path);
    if (url.origin !== origin) continue;
    const target = byPath.get(url.pathname);
    if (!target && !(existsSync(join(dist, url.pathname)) && !url.pathname.endsWith('/'))) yield `${p.path}: ${raw} fehlt`;
    else if (url.hash && target && !target.root.querySelector(`[id="${decodeURIComponent(url.hash.slice(1))}"]`)) yield `${p.path}: Sprungmarke ${raw} fehlt`;
  }
});

check('Externe Links nutzen https', function* () {
  for (const p of pages) for (const a of p.root.querySelectorAll('a[href^="http:"]')) yield `${p.path}: ${a.getAttribute('href')}`;
});

check('IDs sind je Seite eindeutig', function* () {
  for (const p of pages) {
    const ids = p.root.querySelectorAll('[id]').map((e) => e.id);
    for (const id of new Set(ids.filter((x, i) => ids.indexOf(x) !== i))) yield `${p.path}: ${id}`;
  }
});

check('Titel, Beschreibung und Überschrift sind vorhanden und eindeutig', function* () {
  const seen = new Map();
  for (const p of inner) {
    const title = p.root.querySelector('title')?.text;
    const description = attr(p, 'meta[name=description]', 'content');
    if (!title || !description) yield `${p.path}: Titel oder Beschreibung fehlt`;
    if (p.root.querySelectorAll('h1').length !== 1) yield `${p.path}: nicht genau eine h1`;
    if (isNoindex(p)) continue;
    if (title.length > 76) yield `${p.path}: Titel zu lang (${title.length})`;
    if (description.length < 50 || description.length > 170) yield `${p.path}: Beschreibung hat ${description.length} Zeichen`;
    for (const value of [title, description]) {
      if (seen.has(value)) yield `${p.path}: gleicher Text wie ${seen.get(value)}`;
      seen.set(value, p.path);
    }
  }
});

check('Bilder haben einen Alternativtext', function* () {
  for (const p of pages) for (const img of p.root.querySelectorAll('img:not([alt])')) yield `${p.path}: ${img.toString()}`;
});

check('Suchmaschinen: Adresse, Sprachfassungen und strukturierte Daten stimmen', function* () {
  for (const p of indexable) {
    if (attr(p, 'link[rel=canonical]', 'href') !== origin + p.path) yield `${p.path}: canonical falsch`;
    for (const l of ['de', 'en', 'es']) {
      const other = byPath.get(attr(p, `link[hreflang=${l}]`, 'href')?.replace(origin, ''));
      if (!other || lang(other) !== l) yield `${p.path}: hreflang ${l} falsch`;
      else if (attr(other, `link[hreflang=${lang(p)}]`, 'href') !== origin + p.path) yield `${p.path}: ${other.path} verweist nicht zurück`;
    }
    const image = attr(p, 'meta[property="og:image"]', 'content')?.replace(origin, '');
    if (!image || !existsSync(join(dist, image))) yield `${p.path}: Vorschaubild fehlt`;
    const data = JSON.parse(p.root.querySelector('script[type="application/ld+json"]').text);
    if (!data['@graph']?.length) yield `${p.path}: strukturierte Daten leer`;
  }
});

test('Sitemap enthält genau die freigegebenen Seiten', () => {
  const urls = [...readFileSync(join(dist, 'sitemap-0.xml'), 'utf8').matchAll(/<loc>([^<]+)/g)].map((m) => m[1].replace(origin, ''));
  // Die Startadresse fehlt absichtlich: Sie leitet nur zur passenden Sprache weiter.
  assert.deepEqual(urls.sort(), indexable.map((p) => p.path).sort());
  const dated = [...readFileSync(join(dist, 'sitemap-0.xml'), 'utf8').matchAll(/<loc>[^<]+\/(was-wirkt|themen\/[^<]+|thesen)\/<\/loc>(<lastmod>)?/g)];
  assert.ok(dated.length >= 3 && dated.every((m) => m[2]), 'Übersichten brauchen ein Änderungsdatum, sonst erfahren Suchmaschinen nichts davon');
  assert.match(readFileSync(join(dist, 'robots.txt'), 'utf8'), /Sitemap: https:\/\/livelongwise\.com\/sitemap-index\.xml/);
});

// Rechtliches: Die Tests sichern ab, dass die Website tut, was in den Rechtstexten steht. Sie ersetzen keine Rechtsberatung.

check('Impressum und Datenschutz sind von jeder Seite aus verlinkt', function* () {
  for (const p of inner) for (const path of Object.values(legal[lang(p)]))
    if (!p.root.querySelector(`footer a[href="${path}"]`)) yield `${p.path}: ${path} fehlt`;
});

check('Impressum und Datenschutz enthalten die Pflichtangaben', function* () {
  const needed = {
    [legal.de.imprint]: [...operator, '§ 5 DDG', '§ 18 Abs. 2 MStV'],
    [legal.en.imprint]: operator,
    [legal.es.imprint]: operator,
    [legal.de.privacy]: [...operator, 'GitHub', 'Cloudflare, Inc.', 'Art. 28', 'Art. 6 Abs. 1 lit. f', 'Art. 15', 'Art. 16', 'Art. 17', 'Art. 18', 'Art. 20', 'Art. 21', 'Art. 77', 'Landesamt für Datenschutzaufsicht'],
    [legal.en.privacy]: [...operator, 'GitHub', 'Cloudflare, Inc.', 'Art. 28', 'Art. 6(1)(f)', 'Art. 21', 'Art. 77'],
    [legal.es.privacy]: [...operator, 'GitHub', 'Cloudflare, Inc.', 'art. 28', 'art. 6.1.f', 'art. 15', 'art. 16', 'art. 17', 'art. 18', 'art. 20', 'art. 21', 'art. 77'],
  };
  for (const [path, texts] of Object.entries(needed)) {
    const text = byPath.get(path)?.root.querySelector('main').text.replace(/\s+/g, ' ') ?? '';
    for (const t of texts) if (!text.includes(t)) yield `${path}: „${t}“ fehlt`;
  }
});

check('Nur das beschriebene Zählbild kommt von einem fremden Server', function* () {
  for (const p of pages) {
    const external = p.root.querySelectorAll('img, script, iframe, source, video, audio, embed, object, link[rel=stylesheet], link[rel=preload], link[rel=preconnect], link[rel=icon]')
      .map((el) => ({ el, src: (el.getAttribute('src') ?? el.getAttribute('href') ?? el.getAttribute('data') ?? '').replaceAll('&amp;', '&') }))
      .filter(({ src }) => /^(https?:)?\/\//.test(src) && !src.startsWith(origin));
    for (const { el, src } of external) {
      const url = new URL(src, origin);
      if (url.origin !== 'https://livelongwise-zaehler.florian-schwarz2.workers.dev') yield `${p.path}: lädt ${src}`;
      else if ([...url.searchParams.keys()].sort().join() !== 'p' || url.searchParams.get('p') !== p.path) yield `${p.path}: Zählbild überträgt andere Daten`;
      else if (el.getAttribute('referrerpolicy') !== 'origin') yield `${p.path}: Zählbild muss genau den Namen dieser Website übertragen`;
    }
    const expected = p.path !== '/' && !isNoindex(p) ? 1 : 0;
    if (external.length !== expected) yield `${p.path}: ${external.length} statt ${expected} externe Inhalte`;
  }
  for (const file of files.filter((f) => f.endsWith('.css')))
    if (/url\(["']?(https?:)?\/\//.test(readFileSync(join(dist, file), 'utf8'))) yield `${file}: lädt fremde Datei`;
});

check('Keine Cookies, Formulare, eingebetteten Seiten oder nicht beschriebene Speicherung', function* () {
  const code = [...pages.map((p) => [p.path, p.root.querySelectorAll('script:not([type="application/ld+json"])').map((s) => s.text).join('\n')]),
    ...files.filter((f) => f.endsWith('.js')).map((f) => [f, readFileSync(join(dist, f), 'utf8')])];
  for (const [name, js] of code) {
    if (/document\.cookie|sessionStorage|indexedDB|sendBeacon|XMLHttpRequest|fetch\(/.test(js)) yield `${name}: Skript speichert oder sendet Daten`;
    for (const [, key] of js.matchAll(/localStorage\.(?:set|get)Item\(\s*[`'"]([^`'"]*)/g)) if (key !== 'theme') yield `${name}: speichert „${key}“`;
  }
  for (const p of pages) if (p.root.querySelector('form, iframe, input, textarea')) yield `${p.path}: Formular oder eingebettete Seite`;
  for (const path of [legal.de.privacy, legal.en.privacy, legal.es.privacy]) if (!byPath.get(path).root.querySelectorAll('code').some((c) => c.text === 'theme')) yield `${path}: Speicherung der Darstellung nicht beschrieben`;
});

check('Artikel nennen KI, fehlende Prüfung, Quellen und Grenzen', function* () {
  const texts = {
    de: { notice: /Eine KI hat diesen Artikel recherchiert und geschrieben/, footer: /kein Ersatz für ärztlichen Rat/, doctor: /ärztlich/i },
    en: { notice: /An AI researched and wrote this article/, footer: /not a substitute for medical advice/, doctor: /doctor/i },
    es: { notice: /Una IA ha investigado, escrito y traducido este artículo/, footer: /no sustituye el consejo médico/, doctor: /médico/i },
  };
  for (const p of inner) {
    const t = texts[lang(p)];
    if (!t.footer.test(p.root.querySelector('footer').text)) yield `${p.path}: Hinweis in der Fußzeile fehlt`;
    if (!p.root.querySelector('.claim')) continue;
    if (!t.notice.test(p.root.querySelector('.notice')?.text ?? '')) yield `${p.path}: KI-Hinweis fehlt`;
    if (!p.root.querySelectorAll('h2').some((h) => t.doctor.test(h.text))) yield `${p.path}: Abschnitt zum ärztlichen Rat fehlt`;
    if (!p.root.querySelector('.refs li')) yield `${p.path}: Quellen fehlen`;
    if (!p.root.querySelector('.content a[href^="mailto:"]')) yield `${p.path}: „Fehler melden“ fehlt`;
  }
});

check('Keine Heilversprechen, Werbung oder entfernten Dienste', function* () {
  const banned = /garantiert (gesund|länger|wirksam)|wundermittel|100 ?% (sicher|wirksam)|miracle cure|guaranteed to|amzn\.to|[?&](tag|aff|ref)=|goatcounter|trackboxx|google-analytics|googletagmanager/i;
  for (const p of pages) { const m = p.html.match(banned); if (m) yield `${p.path}: „${m[0]}“`; }
});

test('robots.txt lässt alle Suchmaschinen zu und nennt die Sitemap', () => {
  const robots = readFileSync(join(dist, 'robots.txt'), 'utf8');
  assert.match(robots, /^User-agent: \*\nAllow: \/$/m);
  assert.doesNotMatch(robots, /^Disallow: \/\s*$/m);
  const map = robots.match(/^Sitemap: (.+)$/m)[1];
  assert.ok(map.startsWith(origin) && existsSync(join(dist, new URL(map).pathname)));
});
