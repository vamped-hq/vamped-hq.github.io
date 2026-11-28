/** The documentation: Markdown files in src/content/docs/, grouped into sections for the sidebar. */
import { getCollection, type CollectionEntry } from 'astro:content';
import { DOC_SECTIONS, DOC_SECTION_KEYS } from './doc-sections';

export type Doc = CollectionEntry<'docs'>;

/** `index` is /docs/, every other file /docs/<id>/. */
export const docPath = (doc: Doc) => (doc.id === 'index' ? '/docs/' : `/docs/${doc.id}/`);

/** Every doc in reading order: by section, then by its `order`. */
export const getDocs = async (): Promise<Doc[]> =>
  (await getCollection('docs')).sort(
    (a, b) => DOC_SECTION_KEYS.indexOf(a.data.section) - DOC_SECTION_KEYS.indexOf(b.data.section) || a.data.order - b.data.order || a.data.title.localeCompare(b.data.title),
  );

/** The sidebar: each section with its docs, in reading order. */
export const docGroups = (docs: Doc[]) =>
  DOC_SECTION_KEYS.map((section) => ({ section, label: DOC_SECTIONS[section], docs: docs.filter((doc) => doc.data.section === section) })).filter((group) => group.docs.length > 0);

/** Where a doc's file is on GitHub, for "Edit this page". */
export const EDIT_BASE = 'https://github.com/vamped-hq/vamped-hq.github.io/edit/main/src/content/docs';
