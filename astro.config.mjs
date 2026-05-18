import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://qatanajs.github.io',
  base: '/data-stories',
  integrations: [mdx()],
  markdown: {
    shikiConfig: { theme: 'github-dark' }
  },
  server: {
    host: '0.0.0.0',
    port: 4321
  }
});
