# danielle-h.github.io

This is my static site, you can see it at https://danielle-honig.com/.

I am a programmer, and I also have a PhD in Applied physics. I program in many languages from Flutter to Arduino (C). Here are cool things I did with code.

## How the site is built

The site is built with [Astro](https://astro.build/) from the `site/` folder and deployed by GitHub Actions (`.github/workflows/deploy.yml`) on every push to `main`.

- Posts: `site/src/content/posts/` (each has a `permalink` that keeps its old address)
- Privacy, help and other text pages: `site/src/content/pages/`
- Home page text: `site/src/content/home.md`
- Images, games, sketches and other static files: `site/public/` (copied as is)

Run it locally:

```
cd site
npm install
npm run dev
```

Before publishing, `npm run build` and then `npm run check-links` check that every old address still works.

`docs/` holds the previous Jekyll site. It is no longer published, and is kept as a fallback: in Settings → Pages, set the source to "Deploy from a branch", `main`, `/docs` to bring it back.
