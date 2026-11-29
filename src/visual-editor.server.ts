/**
 * What only the server side of the editor loads: saved pages and settings, and the layout the
 * preview renders pages in. The preview service (`astro dev`) and the static preview's build
 * (`staticPreview` in astro.config.mjs) both run it, so it reads content through `astro:content`,
 * which follows saves in `astro dev`, not through paths relative to this file, which a build moves.
 */
import { getCollection, getEntry } from 'astro:content';
import type { VisualEditorServer } from '@vamped/editor/blocks';
import Layout from './components/Layout.astro';
import PageRenderer from './components/PageRenderer.astro';
import { siteSettingsSchema } from './lib/site';

const server: VisualEditorServer = {
  getPage: async (slug) => (await getEntry('pages', slug))?.data,
  getSiteSettings: async () => {
    const entry = await getEntry('settings', 'site');
    if (!entry) throw new Error('Missing src/content/settings/site.yml');
    return entry.data;
  },
  siteSettingsSchema,
  translationsOf: async (slug) => ({ en: slug === 'home' ? '/' : `/${slug}/` }),
  // The page field and a link's address offer these, and the static preview builds a copy of each.
  listPages: async () => (await getCollection('pages')).map((page) => ({ slug: page.id, title: page.data.title })),
  Layout,
  PageRenderer,
};

export default server;
