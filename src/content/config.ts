import { defineCollection, z } from 'astro:content';

const blogSchema = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  category: z.string().optional(),
  tags: z.array(z.string()).default([]),
  image: z.string().optional(),
  author: z.string().default('Alif Afriza'),
  updatedDate: z.coerce.date().optional(),
    series: z.string().optional(),
    seriesOrder: z.coerce.number().optional(),
});

const blog = defineCollection({
  type: 'content',
  schema: blogSchema,
});

const blogEn = defineCollection({
  type: 'content',
  schema: blogSchema.extend({
    originalSlug: z.string(),
    translatedAt: z.string(),
    sourceHash: z.string(),
  }),
});

export const collections = { blog, 'blog-en': blogEn };
