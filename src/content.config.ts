import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const localizedProject = z.object({
  title: z.string().min(1),
  summary: z.string().min(1),
  body: z.string().min(1),
});

export const collections = {
  projects: defineCollection({
    loader: glob({ base: './src/content/projects', pattern: '*.md' }),
    schema: z.object({
      en: localizedProject,
      es: localizedProject,
      order: z.number().int().default(100),
      status: z.literal('in-progress').optional(),
      technologies: z.array(z.string()).default([]),
      links: z.array(z.object({
        url: z.url({ protocol: /^https?$/ }),
        en: z.string().min(1),
        es: z.string().min(1),
      })).default([]),
    }),
  }),
};
