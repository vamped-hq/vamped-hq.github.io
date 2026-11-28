/** The sections of the documentation sidebar, in order. No `astro:content` here: the content config imports it. */
export const DOC_SECTIONS = { start: 'Start here', guides: 'Guides', reference: 'Reference' } as const;
export type DocSection = keyof typeof DOC_SECTIONS;
export const DOC_SECTION_KEYS = Object.keys(DOC_SECTIONS) as [DocSection, ...DocSection[]];
