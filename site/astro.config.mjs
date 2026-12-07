// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://danielle-honig.com',
  // "preserve" keeps the old Jekyll addresses: about/index.astro -> /about/, space-short.html.astro-style pages -> .html
  build: { format: 'preserve' },
  trailingSlash: 'ignore',
  // Keep the spaces between inline elements, as in Astro 6 (Astro 7's default 'jsx' removes them).
  compressHTML: true,
  // Curly quotes in Markdown are on by default (like Kramdown on the old site).
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark-default' } },
  },
});
