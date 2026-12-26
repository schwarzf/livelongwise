import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://schwarzf.github.io',
  base: '/longevity-compass',
  trailingSlash: 'always',
  // Seiten mit noindex gehören nicht in die Sitemap.
  integrations: [mdx(), sitemap({ filter: (url) => !/\/(impressum|legal-notice|datenschutz|privacy|ernaehrung|nutrition)\/$/.test(url) })],
});
