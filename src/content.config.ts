import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** A page on this site (starts with "/") or an external URL. */
      href: z.string(),
      cover: image(),
      coverAlt: z.string(),
      /** Lower numbers show first. */
      order: z.number(),
      /** Set when the hosted demo is gone; the card then says so. */
      offline: z.boolean().default(false),
    }),
});

export const collections = { projects };
