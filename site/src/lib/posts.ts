import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

/** All posts, newest first. */
export async function getPosts(): Promise<Post[]> {
  return (await getCollection('posts')).sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** The post's address for links (spaces encoded, as on the old site). */
export const postUrl = (p: Post) => encodeURI(p.data.permalink);

/** The route parameter for the post: its address without the leading slash and the .html ending. */
export const postPath = (p: Post) => p.data.permalink.replace(/^\//, '').replace(/\.html$/, '');

/** First image in the post, for thumbnails. */
export function firstImage(p: Post): string | undefined {
  const body = p.body ?? '';
  const md = body.match(/!\[[^\]]*\]\((<[^>]+>|[^)\s]+)/);
  const html = body.match(/<img[^>]+src="([^"]+)"/);
  const pick = [md, html].filter(Boolean).sort((a, b) => a!.index! - b!.index!)[0];
  return pick ? pick[1].replace(/^<|>$/g, '').replace(/\\/g, '/').replace(/ /g, '%20') : undefined;
}

/** A short plain-text excerpt: the description, or the text before <!--more-->, or the first paragraph. */
export function excerpt(p: Post, max = 180): string {
  if (p.data.description) return clip(p.data.description, max);
  const body = (p.body ?? '').split('<!--more-->')[0];
  const text = body
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/[*_`#>~]/g, '')
    .split(/\n\s*\n/)
    .map((s) => s.replace(/\s+/g, ' ').trim())
    .find((s) => s.length > 40) ?? '';
  return clip(text, max);
}

const clip = (s: string, max: number) => (s.length > max ? s.slice(0, s.lastIndexOf(' ', max)) + '…' : s);

export function readingTime(p: Post): number {
  const words = (p.body ?? '').replace(/```[\s\S]*?```/g, ' ').split(/\s+/).length;
  return Math.max(1, Math.round(words / 200));
}

export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

/** Same anchor format the old Jekyll theme used for /categories/#name and /tags/#name. */
export const anchor = (s: string) => s.toLowerCase().trim().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-');
