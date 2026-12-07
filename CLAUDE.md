# danielle-honig.com

Personal site. Astro project in `site/`, deployed to GitHub Pages by `.github/workflows/deploy.yml` (Pages source: GitHub Actions). Custom domain in `site/public/CNAME`.

- Addresses must never change: posts keep the `permalink` in their frontmatter; privacy and help pages (`site/src/content/pages/`), `/.well-known/assetlinks.json`, `/import/`, `/so-demo.html` (linked from Stack Overflow), `/space-short.html`, `/int-array-converter.html`, `/reverser/` are linked from app stores and elsewhere.
- After any change, in `site/`: `npm run check` (types), `npm run build`, `npm run check-links` (every old address in `site/scripts/old-addresses.txt` and every internal link), `npm run check-privacy` (nothing loaded from other sites except the services listed in `scripts/check-privacy.mjs`; a new one must also go on the privacy page) and `npm run test:browser` (converter answers, accessibility of every page in both themes; first time: `npx playwright install chromium`). The deploy workflow runs all of them and publishes nothing if one fails.
- Files in `site/public/` are served unchanged; don't reformat them.
- `build.format: 'preserve'` in `astro.config.mjs` is what makes `x.astro` become `x.html` and `x/index.astro` become `x/index.html`.
- `docs/` is the old Jekyll site, kept as a rollback. Don't delete it or edit it.
- Professional work lives on a separate site, Honey & Stone (honey-and-stone repo); this site links to it.
- Links to other sites open in a new tab: a small script at the end of `site/src/layouts/Base.astro` does it for every page, so there's no need to add `target` by hand.
