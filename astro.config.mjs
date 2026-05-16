// @ts-check
//import { defineConfig } from 'astro/config';

// https://astro.build/config
//export default defineConfig({});
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';

export default defineConfig({
  site: 'https://your-domain.vercel.app',
  integrations: [mdx()],
  markdown: {
    shikiConfig: { theme: 'github-dark' }
  },
  server: {
    host: '0.0.0.0',
    port: 4321
  }
});

