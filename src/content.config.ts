import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { topics } from './site';

const topicIds = topics.map((t) => t.id) as [string, ...string[]];

const papers = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/papers' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      authors: z.string(),
      marks: z.string().optional(),
      venue: z.string().optional(),
      year: z.number().optional(),
      topic: z.enum(topicIds),
      order: z.number(),
      featured: z.boolean().default(false),
      image: image().optional(),
      imageAlt: z.string().default(''),
      links: z.array(z.object({ label: z.string(), url: z.string() })).default([]),
    }),
});

const blog = defineCollection({
  loader: glob({ pattern: '[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    description: z.string().optional(),
  }),
});

export const collections = { papers, blog };
