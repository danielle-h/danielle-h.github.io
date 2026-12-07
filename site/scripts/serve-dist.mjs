// A tiny static server for dist/, resolving addresses the way GitHub Pages does
// (/about/ -> about/index.html, /x -> x.html). Used by the browser tests: node scripts/serve-dist.mjs 4399
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const port = Number(process.argv[2] ?? 4399);
const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript',
  '.json': 'application/json', '.xml': 'application/xml', '.svg': 'image/svg+xml', '.png': 'image/png',
  '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.gif': 'image/gif', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.wasm': 'application/wasm', '.mp3': 'audio/mpeg', '.mp4': 'video/mp4',
};
const isFile = (p) => stat(p).then((s) => s.isFile(), () => false);

async function find(pathname) {
  const p = join(dist, decodeURIComponent(pathname));
  if (!p.startsWith(dist)) return null;
  for (const c of pathname.endsWith('/') ? [join(p, 'index.html')] : [p, p + '.html', join(p, 'index.html')]) {
    if (await isFile(c)) return c;
  }
  return null;
}

createServer(async (req, res) => {
  const { pathname } = new URL(req.url, 'http://localhost');
  const file = await find(pathname);
  if (!file) {
    res.writeHead(404, { 'content-type': types['.html'] });
    return res.end(await readFile(join(dist, '404.html')).catch(() => 'Not found'));
  }
  res.writeHead(200, { 'content-type': types[extname(file).toLowerCase()] ?? 'application/octet-stream' });
  res.end(await readFile(file));
}).listen(port, () => console.log(`Serving dist/ at http://localhost:${port}`));
