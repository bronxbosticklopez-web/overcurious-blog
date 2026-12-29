import { glob } from 'astro/loaders';
import { defineCollection, z } from 'astro:content';
import { PEN_NAME } from './consts';

// One collection, one shared schema. The `section` field decides routing
// (/premed/<slug> or /cosmology/<slug>) and which theme skins the page.
const posts = defineCollection({
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string(),
    hook: z.string(),                       // one-line promise; used as meta description + card dek
    section: z.enum(['premed']),
    publishDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default(PEN_NAME),
    slug: z.string().optional(),            // routing uses the filename; this is optional override info
    ogImage: z.string().optional(),         // auto-generated per post; override with a path if wanted
    foundational: z.boolean().default(false), // the 1 "Start here" post per section

    // --- kept for real-world use (not in the base brief, but load-bearing) ---
    topic: z.string().optional(),           // medical subject for JSON-LD `about` (premed)
    tiktokUrl: z.string().url().optional(),
    sources: z                              // required + visible on premed posts (no-fabrication rule)
      .array(z.object({ title: z.string(), url: z.string().url().optional() }))
      .default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { posts };
