import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const papers = defineCollection({
  loader: glob({ pattern: '[^_]*/paper.md', base: './src/content/papers' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      authors: z.string(), // everyone, following the rules in src/authors.ts
      marks: z.string().optional(),
      venue: z.string().optional(),
      year: z.number().optional(),
      released: z.coerce.date(), // first release, sets the order
      image: image().optional(),
      imageAlt: z.string().default(''),
      // The only links a paper can have, always shown in this order.
      paper: z.url(),
      dataset: z.url().optional(),
      code: z.url().optional(),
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
