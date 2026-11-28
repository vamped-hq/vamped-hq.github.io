/**
 * The blocks this website is built from: one `defineBlock` per section of the home page, each with
 * one Astro component in src/components/blocks/. The visual editor, its inspector, validation and
 * the site build all read this registry.
 */
import { z } from 'zod';
import { createRegistry, defineBlock, linkSchema } from '@vamped/editor/blocks';

const text = (max: number, message = 'Add some text') => z.string().trim().min(1, message).max(max, `Keep it under ${max} characters`);
const optional = (max: number) => z.string().trim().max(max, `Keep it under ${max} characters`).optional();
/** An id for in-page links (`#features`): lower-case letters, digits and hyphens. */
const anchor = z
  .string()
  .trim()
  .regex(/^([a-z][a-z0-9-]*)?$/, 'Use lower-case letters, digits and hyphens, starting with a letter')
  .max(40)
  .optional();
const anchorField = { name: 'anchor', label: 'Anchor', type: 'text', group: 'Settings', optional: true, help: 'Links to this section use #anchor, for example #features.' } as const;

export const FEATURE_ICONS = ['cursor', 'blocks', 'file', 'branch', 'palette', 'language', 'star', 'moon'] as const;

export const hero = defineBlock({
  type: 'hero',
  label: 'Hero',
  description: 'The top of the page: a badge, a big heading with a highlighted end, two buttons and an optional mock-up of the visual editor.',
  icon: 'hero',
  category: 'Hero',
  schema: z.object({
    badge: linkSchema.extend({ text: text(60) }).optional(),
    heading: text(80, 'Add a heading'),
    highlight: optional(40),
    tagline: optional(120),
    text: optional(300),
    primary: linkSchema.optional(),
    secondary: linkSchema.optional(),
    note: optional(120),
    preview: z.boolean(),
    previewHint: optional(120),
  }),
  defaults: {
    badge: { text: 'Open source. Unreasonably alive.', href: '#open-source' },
    heading: 'Your content. With a little',
    highlight: 'more bite.',
    tagline: 'Give your static site a bite of visual editing.',
    text: 'Build with blocks. Click to edit. See every change, live.',
    primary: { text: 'Get started', href: '#how-it-works' },
    secondary: { text: 'View on GitHub', href: 'https://github.com/', newTab: true },
    note: 'Free & open source · No database · Your repo, your rules',
    preview: true,
    previewHint: 'Go on, click the heading. This little preview bites back.',
  },
  fields: [
    { name: 'badge', label: 'Badge', type: 'link', optional: true, help: 'A small pill above the heading.' },
    { name: 'heading', label: 'Heading', type: 'text', inline: true },
    { name: 'highlight', label: 'Highlighted end', type: 'text', inline: true, optional: true, help: 'Shown after the heading in the moonlight colour, underlined.' },
    { name: 'tagline', label: 'Tagline', type: 'text', inline: true, optional: true },
    { name: 'text', label: 'Text', type: 'textarea', inline: true, optional: true },
    { name: 'primary', label: 'Main button', type: 'link', group: 'Actions', optional: true },
    { name: 'secondary', label: 'Second button', type: 'link', group: 'Actions', optional: true, help: 'A GitHub link gets the GitHub icon.' },
    { name: 'note', label: 'Small print', type: 'text', inline: true, optional: true },
    { name: 'preview', label: 'Show the editor mock-up', type: 'boolean', group: 'Settings' },
    { name: 'previewHint', label: 'Hint under the mock-up', type: 'text', inline: true, optional: true },
  ],
});

export const tools = defineBlock({
  type: 'tools',
  label: 'Tool strip',
  description: 'A band with a short caption and the names of tools the product works with, as text badges.',
  icon: 'strip',
  category: 'Content',
  schema: z.object({
    caption: optional(80),
    items: z.array(z.object({ name: text(30, 'Add a name') })).min(1, 'Add at least one tool').max(8),
  }),
  defaults: {
    caption: 'A natural fit for your favourite tools',
    items: [{ name: 'Astro' }, { name: 'Sveltia CMS' }, { name: 'GitHub' }, { name: 'GitLab' }, { name: 'Gitea' }],
  },
  fields: [
    { name: 'caption', label: 'Caption', type: 'text', inline: true, optional: true },
    { name: 'items', label: 'Tools', type: 'list', itemLabel: 'Tool', summaryField: 'name', min: 1, max: 8, defaultItem: { name: 'Tool' }, fields: [{ name: 'name', label: 'Name', type: 'text', inline: true }] },
  ],
});

export const features = defineBlock({
  type: 'features',
  label: 'Features',
  description: 'A section heading and a grid of cards. Each card has an icon, a playful title, a plain subtitle and a short explanation.',
  icon: 'grid',
  category: 'Content',
  schema: z.object({
    anchor,
    eyebrow: optional(60),
    heading: text(100, 'Add a heading'),
    text: optional(300),
    items: z
      .array(z.object({ icon: z.enum(FEATURE_ICONS), title: text(60, 'Add a title'), subtitle: optional(80), text: text(300, 'Add a short explanation') }))
      .min(1, 'Add at least one feature')
      .max(12),
  }),
  defaults: {
    anchor: 'features',
    eyebrow: 'Less friction. More fangs.',
    heading: 'Sink your teeth into your content.',
    text: 'All the control of a Git-based CMS.',
    items: [{ icon: 'cursor', title: 'Love at first click.', subtitle: 'Click any text. Make it yours.', text: 'Edit real Astro components right in the preview.' }],
  },
  fields: [
    anchorField,
    { name: 'eyebrow', label: 'Eyebrow', type: 'text', inline: true, optional: true },
    { name: 'heading', label: 'Heading', type: 'text', inline: true },
    { name: 'text', label: 'Intro', type: 'textarea', inline: true, optional: true },
    {
      name: 'items',
      label: 'Features',
      type: 'list',
      itemLabel: 'Feature',
      summaryField: 'title',
      min: 1,
      max: 12,
      defaultItem: { icon: 'star', title: 'A new trick.', subtitle: 'What it does, plainly.', text: 'Explain the feature in a sentence or two.' },
      fields: [
        { name: 'icon', label: 'Icon', type: 'select', options: FEATURE_ICONS.map((value) => ({ value, label: value[0]!.toUpperCase() + value.slice(1), icon: value })) },
        { name: 'title', label: 'Title', type: 'text', inline: true, help: 'The playful line.' },
        { name: 'subtitle', label: 'Subtitle', type: 'text', inline: true, optional: true, help: 'What it means, plainly.' },
        { name: 'text', label: 'Explanation', type: 'textarea', inline: true },
      ],
    },
  ],
});

export const steps = defineBlock({
  type: 'steps',
  label: 'Steps',
  description: 'Numbered steps joined by a dotted line, then code cards (for example an install command and a config file) with copy buttons.',
  icon: 'steps',
  category: 'Content',
  schema: z.object({
    anchor,
    eyebrow: optional(60),
    heading: text(100, 'Add a heading'),
    text: optional(300),
    items: z.array(z.object({ title: text(60, 'Add a title'), text: text(240, 'Add a short explanation') })).min(1, 'Add at least one step').max(4),
    code: z.array(z.object({ label: text(40, 'Add a label'), code: text(2000, 'Add the code') })).max(3),
    note: optional(160),
    link: linkSchema.optional(),
  }),
  defaults: {
    anchor: 'how-it-works',
    eyebrow: 'A very short origin story',
    heading: 'From static to fang-tastic.',
    text: 'Three small steps. No midnight rituals required.',
    items: [
      { title: 'Install the package', text: 'Add vamped editor to your Astro project.' },
      { title: 'Describe your blocks', text: 'Connect your components and content fields.' },
      { title: 'Edit visually', text: 'Open Sveltia CMS and click into your page.' },
    ],
    code: [{ label: 'Your terminal', code: 'npm install @vamped/editor' }],
  },
  fields: [
    anchorField,
    { name: 'eyebrow', label: 'Eyebrow', type: 'text', inline: true, optional: true },
    { name: 'heading', label: 'Heading', type: 'text', inline: true },
    { name: 'text', label: 'Intro', type: 'textarea', inline: true, optional: true },
    {
      name: 'items',
      label: 'Steps',
      type: 'list',
      itemLabel: 'Step',
      summaryField: 'title',
      min: 1,
      max: 4,
      defaultItem: { title: 'Another step', text: 'What happens in this step.' },
      fields: [
        { name: 'title', label: 'Title', type: 'text', inline: true },
        { name: 'text', label: 'Text', type: 'textarea', inline: true },
      ],
    },
    {
      name: 'code',
      label: 'Code cards',
      type: 'list',
      itemLabel: 'Code card',
      summaryField: 'label',
      max: 3,
      group: 'Code',
      defaultItem: { label: 'Your terminal', code: 'npm install @vamped/editor' },
      fields: [
        { name: 'label', label: 'Label', type: 'text', inline: true },
        { name: 'code', label: 'Code', type: 'textarea', rows: 8 },
      ],
    },
    { name: 'note', label: 'Note under the code', type: 'text', inline: true, optional: true, group: 'Code' },
    { name: 'link', label: 'Link under the note', type: 'link', optional: true, group: 'Code' },
  ],
});

export const compare = defineBlock({
  type: 'compare',
  label: 'Comparison',
  description: 'A before/after slider: form fields on one side, the same content as a finished page on the other, with a bat-shaped handle.',
  icon: 'compare',
  category: 'Content',
  schema: z.object({
    anchor,
    eyebrow: optional(60),
    heading: text(100, 'Add a heading'),
    text: optional(300),
    before: text(40, 'Name the left side'),
    after: text(40, 'Name the right side'),
    fields: z.array(z.object({ label: text(40, 'Add a label'), value: text(120, 'Add a value') })).min(1).max(4),
    pageEyebrow: optional(40),
    pageHeading: text(60, 'Add the page heading'),
    pageText: optional(120),
    pageButton: optional(40),
    hint: optional(120),
  }),
  defaults: {
    eyebrow: 'Same content. A whole new feeling.',
    heading: 'Less guessing. More “that’s the one.”',
    before: 'Your form fields',
    after: 'Your page, editable',
    fields: [{ label: 'Heading', value: 'Good things take root.' }],
    pageHeading: 'Good things take root.',
    hint: '← Drag the bat to meet your better workflow →',
  },
  fields: [
    anchorField,
    { name: 'eyebrow', label: 'Eyebrow', type: 'text', inline: true, optional: true },
    { name: 'heading', label: 'Heading', type: 'text', inline: true },
    { name: 'text', label: 'Intro', type: 'textarea', inline: true, optional: true },
    { name: 'before', label: 'Left label', type: 'text', inline: true },
    { name: 'after', label: 'Right label', type: 'text', inline: true },
    {
      name: 'fields',
      label: 'Form fields',
      type: 'list',
      itemLabel: 'Field',
      summaryField: 'label',
      min: 1,
      max: 4,
      group: 'Form side',
      defaultItem: { label: 'Field', value: 'Its value' },
      fields: [
        { name: 'label', label: 'Label', type: 'text', inline: true },
        { name: 'value', label: 'Value', type: 'text', inline: true },
      ],
    },
    { name: 'pageEyebrow', label: 'Page eyebrow', type: 'text', inline: true, optional: true, group: 'Page side' },
    { name: 'pageHeading', label: 'Page heading', type: 'text', inline: true, group: 'Page side' },
    { name: 'pageText', label: 'Page text', type: 'text', inline: true, optional: true, group: 'Page side' },
    { name: 'pageButton', label: 'Page button', type: 'text', inline: true, optional: true, group: 'Page side' },
    { name: 'hint', label: 'Hint under the slider', type: 'text', inline: true, optional: true },
  ],
});

export const callout = defineBlock({
  type: 'callout',
  label: 'Callout',
  description: 'A framed panel with a small badge, a heading, a line of text and one button, with the mascot at its side.',
  icon: 'callout',
  category: 'Call to action',
  schema: z.object({
    anchor,
    badge: optional(60),
    heading: text(80, 'Add a heading'),
    text: optional(300),
    button: linkSchema.optional(),
  }),
  defaults: {
    anchor: 'open-source',
    badge: 'MIT licensed. Community spirited.',
    heading: 'Free forever, like immortality.',
    text: 'Open source. No subscriptions, no locked doors, no mysterious invoices.',
    button: { text: 'Find us on GitHub', href: 'https://github.com/', newTab: true },
  },
  fields: [
    anchorField,
    { name: 'badge', label: 'Badge', type: 'text', inline: true, optional: true },
    { name: 'heading', label: 'Heading', type: 'text', inline: true },
    { name: 'text', label: 'Text', type: 'textarea', inline: true, optional: true },
    { name: 'button', label: 'Button', type: 'link', group: 'Actions', optional: true },
  ],
});

export const faq = defineBlock({
  type: 'faq',
  label: 'Questions',
  description: 'A section heading and questions that open to show their answer.',
  icon: 'faq',
  category: 'Content',
  schema: z.object({
    anchor,
    eyebrow: optional(60),
    heading: text(100, 'Add a heading'),
    items: z.array(z.object({ question: text(140, 'Add the question'), answer: text(800, 'Add the answer') })).min(1, 'Add at least one question').max(20),
  }),
  defaults: {
    anchor: 'faq',
    eyebrow: 'A little light on the subject',
    heading: 'Questions from the crypt.',
    items: [{ question: 'Is this just for Astro?', answer: 'Yes. The preview uses your real Astro components.' }],
  },
  fields: [
    anchorField,
    { name: 'eyebrow', label: 'Eyebrow', type: 'text', inline: true, optional: true },
    { name: 'heading', label: 'Heading', type: 'text', inline: true },
    {
      name: 'items',
      label: 'Questions',
      type: 'list',
      itemLabel: 'Question',
      summaryField: 'question',
      min: 1,
      max: 20,
      defaultItem: { question: 'A new question?', answer: 'Its answer.' },
      fields: [
        { name: 'question', label: 'Question', type: 'text', inline: true },
        { name: 'answer', label: 'Answer', type: 'textarea', inline: true },
      ],
    },
  ],
});

export const registry = createRegistry([hero, tools, features, steps, compare, callout, faq]);
export const { pageSchema } = registry;
type Block = (typeof registry)['definitions'][number];
export type BlockType = Block['type'];
/** Props of a block, e.g. `BlockProps<'hero'>`. */
export type BlockProps<T extends BlockType> = z.output<Extract<Block, { type: T }>['schema']>;
