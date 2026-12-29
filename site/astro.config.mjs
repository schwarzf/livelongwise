import { readdirSync, readFileSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { afterBuild } from './after-build.mjs';

// Datum der letzten Änderung je Artikel, für die Sitemap.
const root = new URL('./src/content/articles/', import.meta.url);
const updated = Object.fromEntries(readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.mdx')).map((f) => {
  const date = readFileSync(new URL(f, root), 'utf8').match(/^updated: "(.+)"$/m)?.[1];
  return [`/${f.replace(/\.mdx$/, '')}/`, date];
}));

const newest = Object.values(updated).filter(Boolean).sort().at(-1);
// Thesen haben ein eigenes Datum: der letzte Eintrag in ihrem Verlauf.
const thesesRoot = new URL('../data/theses/', import.meta.url);
const thesesDate = readdirSync(thesesRoot).flatMap((f) => [...readFileSync(new URL(f, thesesRoot), 'utf8').matchAll(/^ {2}- date: "(.+)"$/gm)].map((m) => m[1])).sort().at(-1);
// Übersichten ändern sich mit jedem Artikel. Der Alterstest und die Sprachweiche haben kein eigenes Datum.
const undated = /^\/$|\/(biologisches-alter-test|biological-age-test|test-edad-biologica)\/$/;
// IQ-Test und Übungsseiten: Datum von Hand anpassen, wenn sich ihr Inhalt ändert.
const iqDate = '2026-12-29';
const iqPages = /\/(iq-test|test-de-ci|zahlenreihen-ueben|number-series-practice|series-numericas|iq-muster-ueben|matrix-reasoning-practice|matrices-logicas)\/$/;
const lastChange = (path) => updated[path] ?? (iqPages.test(path) ? iqDate : undefined) ?? (undated.test(path) ? undefined : /^\/[a-z]{2}\/(thesen|theses|tesis)\/$/.test(path) ? thesesDate : newest);

export default defineConfig({
  site: 'https://livelongwise.com',
  trailingSlash: 'always',
  // Alles CSS steckt in der Seite. Das spart vor dem ersten Text einen Weg zum Server.
  build: { inlineStylesheets: 'always' },
  // Seiten mit noindex gehören nicht in die Sitemap.
  integrations: [mdx(), afterBuild(), sitemap({
    // Ohne Rechtstexte (noindex) und ohne Startadresse, die nur zur passenden Sprache weiterleitet.
    filter: (url) => new URL(url).pathname !== '/' && !/\/(impressum|legal-notice|datenschutz|privacy|aviso-legal|privacidad)\/$/.test(url),
    serialize: (item) => ({ ...item, lastmod: lastChange(new URL(item.url).pathname) }),
  })],
});
