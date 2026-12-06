// The blog feed, at the same address as the old site's feed: /feed.xml
import rss from '@astrojs/rss';
import { getPosts, postUrl, excerpt } from '../lib/posts';
import { site } from '../data/site';

export async function GET() {
  const posts = await getPosts();
  return rss({
    title: site.name,
    description: site.description,
    site: site.url,
    items: posts.map((p) => ({
      title: p.data.title,
      link: postUrl(p),
      pubDate: p.data.date,
      description: excerpt(p, 300),
      categories: [...p.data.categories, ...p.data.tags],
    })),
  });
}
