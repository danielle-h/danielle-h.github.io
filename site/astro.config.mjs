// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://danielle-honig.com',
  // "preserve" keeps the old Jekyll addresses: about/index.astro -> /about/, space-short.html.astro-style pages -> .html
  build: { format: 'preserve' },
  trailingSlash: 'ignore',
  markdown: {
    smartypants: false,
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
