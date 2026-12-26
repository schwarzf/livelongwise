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

export default defineConfig({
  site: 'https://livelongwise.com',
  trailingSlash: 'always',
  // Seiten mit noindex gehören nicht in die Sitemap.
  integrations: [mdx(), sitemap({
    filter: (url) => !/\/(impressum|legal-notice|datenschutz|privacy|ernaehrung|nutrition)\/$/.test(url),
    serialize: (item) => ({ ...item, lastmod: updated[new URL(item.url).pathname] }),
  })],
});
