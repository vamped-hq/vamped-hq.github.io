/** Navigation and footer: `src/content/settings/site.yml`, edited in the CMS under Site settings. */
import { z } from 'zod';
import { linkSchema } from '@vamped/editor/blocks';

export const siteSettingsSchema = z.object({
  siteName: z.string().trim().min(1, 'Add the site name').max(40),
  nav: z.array(linkSchema).max(6).default([]),
  cta: linkSchema.optional(),
  footerTagline: z.string().trim().max(80).optional(),
  footerLinks: z.array(linkSchema).max(8).default([]),
  copyright: z.string().trim().max(120).optional(),
  footnote: z.string().trim().max(120).optional(),
});
export type SiteSettings = z.output<typeof siteSettingsSchema>;
