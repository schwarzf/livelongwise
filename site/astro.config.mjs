import mdx from '@astrojs/mdx';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://schwarzf.github.io',
  base: '/longevity-compass',
  trailingSlash: 'always',
  integrations: [mdx()],
});
