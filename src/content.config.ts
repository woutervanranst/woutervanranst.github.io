import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topics, type Topic } from './lib/site';

const posts = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/posts', generateId: ({ entry }) => entry.replace(/\.md$/, '') }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    date: z.coerce.date(),
    permalink: z.string().regex(/^\/[a-z0-9-]+\/$/, 'A permalink looks like /my-post/'),
    topic: z.enum(Object.keys(topics) as [Topic, ...Topic[]]),
    lang: z.enum(['en', 'nl']).default('en'),
    seo_title: z.string().optional(),
    description: z.string().optional(),
  }),
});

export const collections = { posts };
