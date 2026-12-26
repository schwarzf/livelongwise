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
const lastChange = (path) => updated[path] ?? (/^\/[a-z]{2}\/((was-wirkt|what-works|que-funciona|neu|new|novedades)\/)?$/.test(path) ? newest : undefined);

export default defineConfig({
  site: 'https://livelongwise.com',
  trailingSlash: 'always',
  // Seiten mit noindex gehören nicht in die Sitemap.
  integrations: [mdx(), afterBuild(), sitemap({
    filter: (url) => !/\/(impressum|legal-notice|datenschutz|privacy|aviso-legal|privacidad)\/$/.test(url),
    serialize: (item) => ({ ...item, lastmod: lastChange(new URL(item.url).pathname) }),
  })],
});
