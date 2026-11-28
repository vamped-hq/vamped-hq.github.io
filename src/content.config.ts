import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'zod';
import { pageSchema } from './lib/blocks';
import { designSchema } from './lib/design-tokens';
import { DOC_SECTION_KEYS } from './lib/doc-sections';
import { siteSettingsSchema } from './lib/site';

/** Pages: `src/content/pages/<slug>.yml`, built from the blocks in src/lib/blocks.ts. An invalid page fails the build. */
const pages = defineCollection({ loader: glob({ pattern: '*.{yml,yaml}', base: './src/content/pages' }), schema: pageSchema });
/** Navigation and footer. */
const settings = defineCollection({ loader: glob({ pattern: 'site.{yml,yaml}', base: './src/content/settings' }), schema: siteSettingsSchema });
/** The design tokens (src/lib/design-tokens.ts). */
const design = defineCollection({ loader: glob({ pattern: 'design.{yml,yaml}', base: './src/content/settings' }), schema: z.object({ tokens: designSchema }) });

/** Documentation: `src/content/docs/<id>.md` → /docs/<id>/ (`index.md` → /docs/). */
const docs = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string().trim().min(1).max(80),
    description: z.string().trim().max(200).optional(),
    section: z.enum(DOC_SECTION_KEYS),
    order: z.number().int().min(0).max(999),
  }),
});

export const collections = { pages, settings, design, docs };
