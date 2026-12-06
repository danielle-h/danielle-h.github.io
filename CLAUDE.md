# danielle-honig.com

Personal site. Astro project in `site/`, deployed to GitHub Pages by `.github/workflows/deploy.yml` (Pages source: GitHub Actions). Custom domain in `site/public/CNAME`.

- Addresses must never change: posts keep the `permalink` in their frontmatter; privacy and help pages (`site/src/content/pages/`), `/.well-known/assetlinks.json`, `/import/`, `/so-demo.html` (linked from Stack Overflow), `/space-short.html`, `/int-array-converter.html`, `/reverser/` are linked from app stores and elsewhere.
- After any change run `npm run build` then `npm run check-links` in `site/`. It checks every old address listed in `site/scripts/old-addresses.txt` and every internal link.
- Files in `site/public/` are served unchanged; don't reformat them.
- `build.format: 'preserve'` in `astro.config.mjs` is what makes `x.astro` become `x.html` and `x/index.astro` become `x/index.html`.
- `docs/` is the old Jekyll site, kept as a rollback. Don't delete it or edit it.
- Professional work lives on a separate site, Honey & Stone (honey-and-stone repo); this site links to it.
- Links to other sites open in a new tab: a small script at the end of `site/src/layouts/Base.astro` does it for every page, so there's no need to add `target` by hand.
