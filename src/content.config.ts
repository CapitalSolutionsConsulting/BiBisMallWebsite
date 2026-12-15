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
      status: z.enum(['confirmed', 'planned', 'proposed', 'open']).default('planned'),
      // Ids from spaces.json. When set, the status shown is derived from those spaces (see src/lib/status.ts).
      spaces: z.array(z.string()).default([]),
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

// PLACEHOLDER content: spaces, events and news are samples for the client preview.
const spaces = defineCollection({
  loader: file('src/content/spaces.json'),
  schema: z.object({
    name: z.string(),
    sqft: z.number().int().positive(),
    suits: z.string(),
    status: z.enum(['available', 'in-discussion', 'leased']),
    order: z.number(),
  }),
});

const events = defineCollection({
  loader: file('src/content/events.json'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    time: z.string(),
    place: z.string(),
    audience: z.enum(['community', 'tenants']),
    summary: z.string(),
  }),
});

const news = defineCollection({
  loader: file('src/content/news.json'),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
  }),
});

export const collections = { services, units, timeline, gallery, spaces, events, news };
