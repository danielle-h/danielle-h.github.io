# Plan: rebuild danielle-honig.com in Astro

**Your decisions (6 December 2026):**
- **Go live:** I go live on my own once every check passes.
- **Look:** a dark gallery: dark first, with the teal and green of the vines logo. A light theme is available too.
- **Comments:** Disqus is dropped.
- **Left out:** `todo.txt`, `tmp.txt`, `/test/`, `space-short-temp.html` (with `BuildTemp/` and `TemplateDataTemp/`).
- **Kept:** `so-demo.html` stays, working as it does now (text over the growing vines), because a Stack Overflow answer links to it.
- **404 page:** the same rain animation, recoloured in the new palette, still crediting and linking to Ethereal Loop.
- **Permissions:** Auto mode is on, so nothing else is needed. You approved pushing to `main` and switching the Pages source in this conversation.

The goal: a modern, fast personal site with its own look (vines, music, generative art, writing). It's built the same way as Honey & Stone, so you can edit both the same way. No existing link may break.

---

## 1. Links that must not change

The new site must serve every one of these addresses, unchanged. I'll check each one automatically before going live (step 6).

**App-store and legal pages.** These are linked from Google Play and the apps, so they must keep working exactly:

| Address | What it is |
|---|---|
| `/tefilat-haderech-privacy/` | Auto Tefilat HaDerech privacy policy |
| `/space-short-privacy/` | Space Short privacy policy |
| `/space-short-credits/` | Space Short credits |
| `/reverser-privacy/` | Reverser privacy policy |
| `/inhale-studio-privacy/` | Inhale Studio privacy policy |
| `/inhale-studio-help/` | Inhale Studio help |
| `/.well-known/assetlinks.json` | Android app links for Inhale Studio (copied byte for byte) |
| `/import/` | "Open in Inhale Studio" page (copied byte for byte) |
| `/inhale-studio/session information.png` | Image used by the help page |

**Apps and tools that run in the browser.** These are copied byte for byte, not rebuilt:

| Address | What it is |
|---|---|
| `/space-short.html` + `/Build/` + `/TemplateData/` | Space Short, the Unity WebGL game |
| `/reverser/` (and `/reverser/index2.html`) | Reverser, the Flutter web app |
| `/int-array-converter.html` + `/js/convert.js` | Int to byte array converter |
| `/processing/...` | p5.js sketches used in iframes |

**Blog posts.** All 30 keep their exact Jekyll addresses, including the `.html` ending and the category folders. For example:

- `/flutter/2023/10/13/mocking-bluetooth-in-flutter-updated.html` (linked from Honey & Stone)
- `/flutter/2023/12/08/a-prayer-for-the-way.html` (linked from Honey & Stone and from the Tefilat HaDerech page)
- `/unity/space%20short/2023/11/19/space-short-is-out.html` (with the space in "space short")

**Other pages:**
- `/`, `/about/`, `/contact/`, `/posts/`, `/sketches/` and the three sketch pages (`/sketches/vines/`, `/sketches/diffusion/`, `/sketches/bursting-spheres/`);
- `/categories/` and `/tags/`, including links that jump to a section such as `/categories/#flutter`;
- `/reverser/`, `/feed.xml` (the blog feed), `/robots.txt`, `/sitemap.xml`, `/404.html`;
- the `CNAME` file;
- **everything under `/assets/`**, which is 109 MB of images, copied as is, so image links inside posts and from Medium keep working.

**How I'll prove it.** I'll compare the new build against:
- the live sitemap (54 addresses);
- every file in the old `docs/` folder;
- every link found on the live site today.

Any address that's missing or changed stops the go-live.

---

## 2. Look and feel

- **Its own look, not Honey & Stone's.** It follows your choice in the questions (below).
- **The vines sketch, live** as the background of the home page's top section, with your name and a short intro over it. It stays still for visitors who turn off motion.
- **Slim header:** a small vines logo and your name, with menu links Posts · Sketches · Apps & tools · Music · About · Contact · Honey & Stone →.
- **Light and dark themes,** following the visitor's system, with a toggle button (as on Honey & Stone).
- **Cards with the same image shape** for apps, sketches and posts, with rounded corners and a hover effect.
- **Posts list** with a small thumbnail, a short excerpt, the date and reading time. It filters by category.
- **Post pages** with comfortable reading width, code highlighting, and the YouTube and video embeds kept.
- **The 404 page** keeps the current rain animation, in the new palette, with the Ethereal Loop credit and link.
- **Works on phones,** checked at phone, tablet and desktop widths.

---

## 3. Content

- **Text and posts stay as they are.** I won't rewrite any of your text. I'll only make these small factual fixes:
  - Space Short: "Available on Android" changes to "Playable in the browser".
  - Inhale Studio and Reverser are marked as no longer maintained, but their pages stay.
- **Home page sections:**
  1. Intro over the live vines.
  2. Music: your YouTube music channel.
  3. Sketches and generative art.
  4. Apps and games.
  5. Online tools.
  6. Latest posts.
  7. A small "for work, see Honey & Stone" note.
- **Text you can edit in Markdown,** as on Honey & Stone:
  - the home page text in `src/content/home.md`;
  - About and the privacy pages as `.md` files;
  - posts stay as one `.md` file each.
- **Comments:** following your choice in the questions (below).
- **Google Analytics and the Google Search Console verification:** both kept.
- **Contact form:** kept, with the same Web3Forms key.

---

## 4. Where the work happens

- **On a new branch, `astro-rebuild`, in a new `site/` folder** in this repository. The live site keeps running from `docs/` the whole time, untouched.
- **Large files** (`assets`, Unity, Reverser) are moved with git, not copied, so the repository doesn't double in size.
- **I commit after each step.**

---

## 5. Steps

1. **Set up Astro** in `site/`: the same versions and toolchain as Honey & Stone, plus a GitHub Actions workflow that builds and deploys it.
2. **Move the static files:** assets, Unity, Reverser, Processing sketches, tools, `.well-known`, `import`, `inhale-studio`, CNAME and robots.txt.
3. **Posts:**
   - Move the 30 posts.
   - Reproduce the Jekyll addresses.
   - Convert the theme-only Jekyll and kramdown syntax: the YouTube embed tag (21 uses) and `{: …}` attributes (11 posts).
   - Make the feed at `/feed.xml`.
4. **Pages:** home, about, contact, posts, sketches (plus the three sketch pages), categories, tags, the app and legal pages, and the 404 page.
5. **Design and polish:** themes, the live vines top section, cards, phone layout. I'll check every page in the browser in light and dark, at phone and desktop widths.
6. **Checks.** If any of these fails, I fix it before going live:
   - every address from section 1 exists in the build;
   - no broken internal links or images;
   - the app-store pages, `assetlinks.json` and `/import/` are byte-identical to the current ones;
   - Space Short, Reverser and the converter run in the browser.
7. **Go live** (if you allow it in the questions):
   1. Switch the repository's GitHub Pages source from "the `docs/` folder" to "GitHub Actions". The current site stays online during the switch.
   2. Merge `astro-rebuild` into `main` and push. The workflow deploys the new site.
   3. Check the live site: rerun the address check against danielle-honig.com itself, including `assetlinks.json` and the privacy pages.
8. **Tidy up.** I'll update the README and add a `CLAUDE.md` saying where everything is. I'll leave `docs/` in place for now as a backup, and remove it later only if you say so.

**If something goes wrong after going live,** switch the Pages source back to `docs/` on `main`. The old site is back in about a minute. I'll write the exact clicks in the final message.

---

## 6. What I won't do without asking

- Delete `docs/`.
- Change anything on Honey & Stone, Google Play, Medium or YouTube.
- Change any setting other than the Pages source.
- Publish your text anywhere else.

## 7. When you'll hear from me

Only once, when everything is done and live, or if something blocks me that only you can fix. Possible blockers:
- GitHub refuses the Pages switch;
- a check fails that would need you to decide to drop a page.

---

## 8. Permissions to set before I start

To avoid prompts on your phone, allow these in Claude's permission mode (for example "Auto" or "accept edits" plus these commands). I can't change my own permissions.

- **Editing files** in this repository.
- **`npm install` and `npm run build` / `dev`** inside `site/`. They download packages from npm, as for Honey & Stone.
- **`git`:** branch, add, commit, merge, and `git push origin main` / `astro-rebuild`.
- **`gh api`:** to switch the Pages source to GitHub Actions and read the deployment status. It's already signed in as danielle-h, with the `repo` and `workflow` scopes this needs.
- **`curl` to danielle-honig.com:** to check the live addresses.
- **The built-in browser pane:** to check pages visually.
