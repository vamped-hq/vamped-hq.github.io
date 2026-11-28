/**
 * What only the preview service loads: saved pages and settings (read from the files, so the
 * preview always shows the latest save), and the layout the preview renders pages in.
 */
import { readFile } from 'node:fs/promises';
import { parse } from 'yaml';
import type { VisualEditorServer } from '@vamped/editor/blocks';
import Layout from './components/Layout.astro';
import PageRenderer from './components/PageRenderer.astro';
import { pageSchema } from './lib/blocks';
import { siteSettingsSchema } from './lib/site';

const readYaml = async (path: string): Promise<unknown> => {
  try {
    return parse(await readFile(new URL(path, import.meta.url), 'utf8'));
  } catch {
    return undefined;
  }
};

const server: VisualEditorServer = {
  getPage: async (slug) => {
    if (!/^[a-z0-9-]+$/.test(slug)) return undefined;
    const parsed = pageSchema.safeParse(await readYaml(`./content/pages/${slug}.yml`));
    return parsed.success ? parsed.data : undefined;
  },
  getSiteSettings: async () => siteSettingsSchema.parse(await readYaml('./content/settings/site.yml')),
  siteSettingsSchema,
  translationsOf: async (slug) => ({ en: slug === 'home' ? '/' : `/${slug}/` }),
  Layout,
  PageRenderer,
};

export default server;
