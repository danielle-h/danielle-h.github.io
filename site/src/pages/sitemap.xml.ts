// /sitemap.xml — same address as the old site's sitemap.
import { getCollection } from 'astro:content';
import { getPosts, postUrl } from '../lib/posts';
import { sketches } from '../data/sketches';
import { site } from '../data/site';

export async function GET() {
  const posts = await getPosts();
  const pages = await getCollection('pages');
  const paths = [
    '/', '/posts/', '/categories/', '/tags/', '/sketches/', '/contact/', '/reverser/',
    '/space-short.html', '/int-array-converter.html', '/so-demo.html', '/import/',
    ...sketches.map((s) => `/sketches/${s.slug}/`),
    ...pages.map((p) => encodeURI(p.data.permalink)),
    ...posts.map(postUrl),
  ];
  const lastmod = new Map(posts.map((p) => [postUrl(p), p.data.date.toISOString().slice(0, 10)]));
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${site.url}${p}</loc>${lastmod.has(p) ? `<lastmod>${lastmod.get(p)}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml' } });
}
