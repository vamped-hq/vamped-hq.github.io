/** Saved content for the site's own pages (the preview service reads files itself: src/visual-editor.server.ts). */
import { getCollection, getEntry } from 'astro:content';
import { DEFAULT_DESIGN, type Design } from './design-tokens';
import type { SiteSettings } from './site';

export const getSettings = async (): Promise<SiteSettings> => {
  const entry = await getEntry('settings', 'site');
  if (!entry) throw new Error('src/content/settings/site.yml is missing');
  return entry.data;
};

export const getDesign = async (): Promise<Design> => (await getEntry('design', 'design'))?.data.tokens ?? DEFAULT_DESIGN;

export const getPages = () => getCollection('pages');
