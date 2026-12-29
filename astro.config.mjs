// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// The live domain.
export default defineConfig({
  site: 'https://overcurious.net',
  integrations: [sitemap()],
  // Keep markdown reading experience clean; no syntax-highlight weight we don't use.
  markdown: {
    shikiConfig: { theme: 'css-variables' },
  },
});
