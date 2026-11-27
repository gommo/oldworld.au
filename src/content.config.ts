import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * The repo's docs/ folder is the site's content. Each markdown file becomes a
 * page at /docs/<path>/. Frontmatter is optional: the title comes from the
 * doc's first `# Heading` (see src/lib/remark-docs.mjs).
 *
 * When content moves to Contentful, swap this loader for one that reads the
 * `page` content type (see src/lib/contentful-types.ts). Pages only use the
 * fields below, so nothing else needs to change.
 */
const docs = defineCollection({
  loader: glob({ base: './docs', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().optional(),
    summary: z.string().optional(),
    order: z.number().optional(),
  }),
});

export const collections = { docs };
