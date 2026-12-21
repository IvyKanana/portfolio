import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    order: z.number(),
    /** featured = exhibition; study = design-study index */
    tier: z.enum(['featured', 'study']),
    category: z.string(),
    /** Professional pillars this project evidences (ids from data/expertise.ts). */
    disciplines: z.array(z.enum(['cybersecurity', 'ai', 'development', 'creative', 'strategy'])).default([]),
    status: z.string(),
    summary: z.string(),
    role: z.string(),
    stack: z.array(z.string()),
    /** Key of the cover composition in ProjectArt.astro */
    art: z.string(),
    links: z
      .object({
        live: z.string().url().nullable().default(null),
        repo: z.string().url().nullable().default(null),
      })
      .default({ live: null, repo: null }),
    /** Facts awaiting confirmation; shown only in development. */
    confirm: z.array(z.string()).default([]),
  }),
});

export const collections = { projects };
