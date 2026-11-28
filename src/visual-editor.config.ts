/** What @vamped/editor needs to know about this site. Browser-safe. */
import { defineVisualEditorConfig } from '@vamped/editor/blocks';
import { registry } from './lib/blocks';
import { ICONS } from './lib/icons';

export default defineVisualEditorConfig({
  registry,
  icons: ICONS,
  locales: { all: ['en'], default: 'en', names: { en: 'English' } },
  homeSlug: 'home',
  pagePath: (slug) => (slug === 'home' ? '/' : `/${slug}/`),
  pageFile: (slug) => `src/content/pages/${slug}.yml`,
  entryId: (slug) => slug,
  parseEntryId: (id) => ({ slug: id, locale: 'en' }),
});
