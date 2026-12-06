import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const list = z
  .union([z.string(), z.array(z.string())])
  .optional()
  .transform((v) => (v == null ? [] : Array.isArray(v) ? v : [v]));

// Blog posts. `permalink` is the post's address, kept exactly as on the old Jekyll site.
const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    permalink: z.string(),
    categories: list,
    tags: list,
    description: z.string().optional(),
  }),
});

// Simple text pages: About, privacy policies, help and credits. `permalink` is the page's address.
const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    permalink: z.string(),
    description: z.string().optional(),
    hideTitle: z.boolean().default(false), // the text starts with its own heading
  }),
});

export const collections = { posts, pages };
