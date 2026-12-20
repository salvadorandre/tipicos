import { defineCollection, reference } from 'astro:content';
import { file } from 'astro/loaders';
import { z } from 'astro/zod';

const slug = z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const image = z.object({
  src: z.string().refine(value => value.startsWith('/images/') || /^https:\/\/upload\.wikimedia\.org\/wikipedia\/commons\/[^?#]+$/.test(value)),
  alt: z.string().min(1),
  credit: z.object({ author: z.string(), source: z.url(), license: z.string(), terms: z.url() }).optional(),
});
const products = defineCollection({
  loader: file('src/content/products.json'),
  schema: z.object({
    id: slug, name: z.string().min(1), description: z.string().min(1), category: z.string().min(1),
    price: z.number().nonnegative().optional(), currency: z.literal('GTQ').default('GTQ'),
    images: z.array(image).min(1), colors: z.array(z.string()).default([]), sizes: z.array(z.string()).default([]),
    featured: z.boolean().default(false), available: z.boolean().optional(), published: z.boolean().default(false),
    collections: z.array(reference('collections')).default([]),
    includes: z.array(z.string().min(1)).default([]),
    reference: z.boolean().default(false),
  }),
});
const productCollections = defineCollection({
  loader: file('src/content/collections.json'),
  schema: z.object({ id: slug, title: z.string().min(1), description: z.string().min(1), cover: image, published: z.boolean().default(false), reference: z.boolean().default(false) }),
});
export const collections = { products, collections: productCollections };
