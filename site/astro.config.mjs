import { readdirSync, readFileSync } from 'node:fs';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

// Datum der letzten Änderung je Artikel, für die Sitemap.
const root = new URL('./src/content/articles/', import.meta.url);
const updated = Object.fromEntries(readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.mdx')).map((f) => {
  const date = readFileSync(new URL(f, root), 'utf8').match(/^updated: "(.+)"$/m)?.[1];
  return [`/${f.replace(/\.mdx$/, '')}/`, date];
}));

const newest = Object.values(updated).filter(Boolean).sort().at(-1);
const lastChange = (path) => updated[path] ?? (/^\/(de|en)\/(was-wirkt\/|what-works\/|neu\/|new\/)?$/.test(path) ? newest : undefined);

export default defineConfig({
  site: 'https://livelongwise.com',
  trailingSlash: 'always',
  // Seiten mit noindex gehören nicht in die Sitemap.
  integrations: [mdx(), sitemap({
    filter: (url) => !/\/(impressum|legal-notice|datenschutz|privacy)\/$/.test(url),
    serialize: (item) => ({ ...item, lastmod: lastChange(new URL(item.url).pathname) }),
  })],
});
