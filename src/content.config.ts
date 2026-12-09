import { defineCollection } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

// Content lives in src/content/*.json so a CMS (e.g. Sanity) can replace the loaders later
// without touching the pages.

const services = defineCollection({
  loader: file('src/content/services.json'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      summary: z.string(),
      includes: z.array(z.string()).default([]),
      status: z.enum(['planned', 'proposed', 'open']).default('planned'),
      image: image().optional(),
      imageAlt: z.string().optional(),
      order: z.number(),
    }),
});

const units = defineCollection({
  loader: file('src/content/units.json'),
  schema: z.object({
    unit: z.string(),
    sqft: z.number().int().positive(),
    area: z.enum(['east', 'central', 'cross']),
    status: z.enum(['available', 'reserved', 'leased', 'enquire']).default('enquire'),
  }),
});

const timeline = defineCollection({
  loader: file('src/content/timeline.json'),
  schema: z.object({
    title: z.string(),
    when: z.string(),
    detail: z.string(),
    state: z.enum(['done', 'current', 'upcoming']),
    order: z.number(),
  }),
});

const gallery = defineCollection({
  loader: file('src/content/gallery.json'),
  schema: ({ image }) =>
    z.object({
      image: image(),
      alt: z.string(),
      caption: z.string(),
      order: z.number(),
    }),
});

export const collections = { services, units, timeline, gallery };
