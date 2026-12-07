// Checks the built site (dist/) loads nothing from other sites except the services listed below,
// so the privacy page (/privacy/) stays true. A new service has to be added here on purpose,
// and mentioned on the privacy page if it could set cookies or track visitors.
// Run after `npm run build`:  npm run check-privacy
import { readFileSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const allowed = {
  'static.cloudflareinsights.com': 'Cloudflare Web Analytics (no cookies)',
  'web3forms.com': 'contact form',
  'cdnjs.buymeacoffee.com': 'Buy Me a Coffee button',
  'www.youtube-nocookie.com': 'YouTube videos in posts (privacy-enhanced mode)',
  'img.youtube.com': 'YouTube thumbnails in the Music section',
  'giphy.com': 'GIFs in posts',
  'tenor.com': 'GIFs in posts',
  'miro.medium.com': 'images in posts copied from Medium',
  'imgs.xkcd.com': 'xkcd comic in a post',
  'code.jquery.com': 'jQuery for the converter and old pages',
  'cdn.jsdelivr.net': 'p5.js for the sketches',
};

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
function* htmlFiles(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!['Build', 'TemplateData', '_astro'].includes(e.name)) yield* htmlFiles(p); }
    else if (e.name.endsWith('.html')) yield p;
  }
}

// Anything that makes the visitor's browser fetch from another site when the page opens.
const tag = /<(script|iframe|img|source|video|audio|embed|object|link)\b[^>]*>/gi;
const problems = [];
let count = 0;
for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, 'utf8').replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<code[\s\S]*?<\/code>/g, '');
  const page = '/' + file.slice(dist.length + 1).replace(/\\/g, '/');
  for (const [t, name] of html.matchAll(tag)) {
    // <link> only loads something for stylesheets, fonts, preloads and the like, not for canonical/alternate/me.
    if (name.toLowerCase() === 'link' && !/rel=["'](stylesheet|preload|prefetch|preconnect|dns-prefetch|modulepreload|icon)/i.test(t)) continue;
    const m = t.match(/\s(?:src|href|data)=["'](https?:)?\/\/([^/"']+)/i);
    if (!m) continue;
    const host = m[2].toLowerCase();
    if (host === 'danielle-honig.com') continue;
    count++;
    if (!(host in allowed)) problems.push(`NOT ALLOWED ${host}  (${name} in ${page})`);
  }
}

console.log(`${count} things loaded from other sites checked against ${Object.keys(allowed).length} allowed services.`);
if (problems.length) {
  console.log(`${problems.length} problem(s):\n` + [...new Set(problems)].join('\n'));
  console.log('If a new service is intended, add it to `allowed` in scripts/check-privacy.mjs and to the privacy page.');
  process.exit(1);
}
console.log('All good.');
