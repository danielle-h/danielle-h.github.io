// Visits every link to another site in the built pages (dist/) and reports the dead ones.
// Runs once a week (.github/workflows/external-links.yml), not before publishing: other sites
// can be down for a while, and that shouldn't block a change here.
// Run after `npm run build`:  npm run check-external-links   (writes external-links-report.md)
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const own = 'danielle-honig.com';
// Sites that refuse automated visitors whatever the link: checking them would only give false alarms.
const skipHosts = ['www.linkedin.com', 'linkedin.com'];
// Pages kept exactly as they were and no longer maintained.
const skipPages = ['/import/index.html'];

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(root, 'dist');
function* htmlFiles(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, e.name);
    if (e.isDirectory()) { if (!['Build', 'TemplateData', '_astro'].includes(e.name)) yield* htmlFiles(p); }
    else if (e.name.endsWith('.html')) yield p;
  }
}

// Every outside link, with the pages it appears on.
const links = new Map();
for (const file of htmlFiles(dist)) {
  const html = readFileSync(file, 'utf8').replace(/<pre[\s\S]*?<\/pre>/g, '').replace(/<code[\s\S]*?<\/code>/g, '');
  const page = '/' + file.slice(dist.length + 1).replace(/\\/g, '/');
  if (skipPages.includes(page)) continue;
  for (const m of html.matchAll(/<(a|img|iframe|script|source|video)\b[^>]*\s(?:href|src)=["'](https?:\/\/[^"']+)["']/gi)) {
    const u = m[2].replace(/&amp;/g, '&').replace(/&#x26;/gi, '&').replace(/&#38;/g, '&');
    let url;
    try { url = new URL(u); } catch { continue; }
    if (url.hostname === own || url.hostname.endsWith('.' + own) || skipHosts.includes(url.hostname)) continue;
    url.hash = '';
    const key = url.href;
    if (!links.has(key)) links.set(key, new Set());
    links.get(key).add(page);
  }
}

const headers = {
  'user-agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36 link-check',
  accept: 'text/html,application/xhtml+xml,*/*;q=0.8',
};
async function visit(url, method) {
  const res = await fetch(url, { method, headers, redirect: 'follow', signal: AbortSignal.timeout(20000) });
  res.body?.cancel().catch(() => {});
  return res.status;
}
// dead: the page is gone (404/410), or the site doesn't exist or refuses connections, twice.
// unsure: the site refused the check (401/403/429...), stalled, or had a server error; worth a look, not an alarm.
const deadErrors = ['ENOTFOUND', 'ECONNREFUSED', 'EAI_AGAIN', 'CERT_HAS_EXPIRED', 'ERR_TLS_CERT_ALTNAME_INVALID'];
async function check(url) {
  let lastError = '';
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      let status = await visit(url, 'HEAD');
      if (status >= 400) status = await visit(url, 'GET'); // some sites don't answer HEAD properly
      if (status < 400) return { result: 'ok', status };
      if (status === 404 || status === 410) return { result: 'dead', status };
      if (status >= 500 && attempt === 0) { await new Promise((r) => setTimeout(r, 5000)); continue; }
      return { result: 'unsure', status };
    } catch (e) {
      lastError = e.cause?.code ?? e.name ?? String(e);
      await new Promise((r) => setTimeout(r, 5000));
    }
  }
  // Some sites (e.g. unwomen.org) stall automated visits; a timeout alone doesn't mean the page is gone.
  return { result: deadErrors.includes(lastError) ? 'dead' : 'unsure', status: lastError };
}

const urls = [...links.keys()];
const results = new Map();
let next = 0;
await Promise.all(Array.from({ length: 8 }, async () => {
  while (next < urls.length) { const u = urls[next++]; results.set(u, await check(u)); }
}));

const list = (kind) => urls.filter((u) => results.get(u).result === kind)
  .map((u) => `- ${u} (${results.get(u).status}), on ${[...links.get(u)].slice(0, 3).join(', ')}${links.get(u).size > 3 ? ` and ${links.get(u).size - 3} more` : ''}`);
const dead = list('dead');
// Sites that refused the check, grouped by site: many (Medium, Pixabay, Stack Overflow...) refuse every automated visit.
const refused = new Map();
for (const u of urls.filter((u) => results.get(u).result === 'unsure')) {
  const host = new URL(u).hostname.replace(/^www\./, '');
  const r = refused.get(host) ?? { count: 0, statuses: new Set(), example: u };
  r.count++;
  r.statuses.add(results.get(u).status);
  refused.set(host, r);
}
const unsure = [...refused].sort((a, b) => b[1].count - a[1].count)
  .map(([host, r]) => `- ${host}: ${r.count} link${r.count > 1 ? 's' : ''} (${[...r.statuses].join(', ')})${r.count === 1 ? ` ${r.example}` : ''}`);
const report = [
  `Checked ${urls.length} links to other sites.`,
  dead.length ? `\n## Dead (${dead.length})\nThese pages are gone or the site doesn't answer. Fix or remove the links.\n\n${dead.join('\n')}` : '\nNo dead links.',
  unsure.length ? `\n## Couldn't check\nThese sites refused the automated check or had an error. Usually fine; open the links if in doubt.\n\n${unsure.join('\n')}` : '',
].join('\n');
writeFileSync(join(root, 'external-links-report.md'), report + '\n');
console.log(report);
process.exit(dead.length ? 1 : 0);
