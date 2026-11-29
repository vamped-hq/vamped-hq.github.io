---
title: Field types
description: The controls the inspector can show for a block's props.
section: reference
order: 2
---

Each entry in a block's `fields` describes how one prop is edited. Every type has its own control in the visual editor. In Sveltia's form mode it is edited with the matching Sveltia field, which stores the same value, so editors can switch modes at any time.

A block or list item added in the form starts with the same values as in the visual editor: the block's `defaults`, a list's `defaultItem` and a group's `defaultValue`. Optional fields are the exception and start empty in the form, because Sveltia would also write a field's default into saved pages that leave the field out.

All fields share these members:

| Member | What it is for |
| --- | --- |
| `name` | The prop's name, or the item prop's name inside a list or group. |
| `label` | The control's label. |
| `help` | A short hint under the control. |
| `group` | The inspector group: "Content" (the default), "Actions", "Settings" or any name you like. |
| `optional` | The inspector offers to clear the value. Make the Zod prop optional too (see [Optional values](#optional-values)). |

## The types

| `type` | Holds | Extra members | Schema |
| --- | --- | --- | --- |
| `text` | A single line. | `placeholder`, `inline` (edit in the preview) | `z.string()` |
| `textarea` | Several lines of plain text. | `rows`, `inline` | `z.string()` |
| `richtext` | Markdown, with a small toolbar. | | `markdownSchema` |
| `image` | An image from Sveltia's media library, or a URL. | `altField` (a sibling `text` field with the alt text), `multiple` | `imageSchema` |
| `file` | A file from the media library, such as a PDF. | `accept` (the types offered, e.g. `.pdf,.zip`), `multiple` | `fileSchema` |
| `link` | A button or link: `{ text, href, newTab? }`. | | `linkSchema` |
| `page` | Another page, as its slug (`about`; `home` for the start page), the same in every language. | `multiple` | `pageSlugSchema` |
| `relation` | An entry of another collection, as its slug (`jane-doe`), such as a team member. | `collection` (its `name` in `config.yml`), `displayField` (default `title`), `multiple` | `entrySlugSchema` |
| `date` | A date, `YYYY-MM-DD`, or with `time: true` a date and time, `YYYY-MM-DDTHH:mm:ss`, without a time zone. | `time` | `dateSchema`, `dateTimeSchema` |
| `time` | A time of day, `HH:mm:ss`. | | `timeSchema` |
| `color` | A colour. | `presets`: colours to pick from | `colorSchema` |
| `number` | A number. | `min`, `max`, `step`, `unit` | `z.number()` |
| `boolean` | On or off. | | `z.boolean()` |
| `select` | One of a fixed list. | `options` (`{ value, label, icon? }`), `multiple` | `z.enum()` with the same values |
| `group` | Several fields kept together as one object, such as a venue's name and address. | `fields`, `defaultValue` (what an optional group starts with) | `z.object()` |
| `list` | Several items. There are [three kinds of list](#lists). | `itemLabel`, `min`, `max`, and the members of its kind | See [Lists](#lists) |

The schema helpers come from `@vamped/editor/blocks`. Their messages are written for editors, such as "Choose a page from the list".

- **`richtext`:** render it with `renderMarkdown` from `@vamped/editor/blocks`, which shows raw HTML as text and drops unsafe links.
- **`link`:** `linkSchema` accepts a path (`/about`), an anchor (`#faq`) or a full `https://` URL. The address suggests your pages, and says when a path isn't one of them.
- **`select`:** an option's `icon` names an icon from your site config; with icons, the options show as a grid of icons.
- **`relation`:** `displayField` is the field Sveltia's form shows an entry by; the visual editor uses the titles from `listEntries`.

## Pages and entries of other collections

A `page` field lists your pages by title and address, in the language of the page being edited. A `relation` field lists the entries of its collection by title. The lists come from your [server config](/docs/site-config/#the-server-config), through `listPages` and `listEntries`. Without them, editors type the slug, and the field says why.

The value is a slug, not an address, so that a translation links to the translation: your component turns the slug into the address in its own language. AI assistants find the slugs with the `list_pages` and `list_entries` tools.

```ts
{ name: 'more', label: 'More about it', type: 'page' },
{ name: 'author', label: 'Author', type: 'relation', collection: 'people', displayField: 'name' },
```

## Several values

`multiple: true` on an `image`, `file`, `page`, `relation` or `select` field holds several values as an array, `[]` when there are none, and `min` and `max` limit how many. The inspector shows several options as toggles, and other values as rows that can be reordered and removed; several images or files can be dropped at once. Sveltia's form uses its own `multiple` option.

Use `listOf` for the schema. It checks the same limits and says them in the editor's words:

```ts
import { z } from 'zod';
import { entrySlugSchema, listOf } from '@vamped/editor/blocks';

// In the schema:
tags: listOf(z.enum(['family', 'music', 'food']), { max: 3 }),
hosts: listOf(entrySlugSchema, { min: 1 }),

// In the fields:
{ name: 'tags', label: 'Tags', type: 'select', multiple: true, max: 3, options: [
  { value: 'family', label: 'Family' },
  { value: 'music', label: 'Music' },
  { value: 'food', label: 'Food' },
] },
{ name: 'hosts', label: 'Hosts', type: 'relation', collection: 'people', multiple: true, min: 1 },
```

## Lists

A `list` holds one of three kinds of item.

**Items with fields**, such as features or questions. Each item is an object, and `summaryField` names the item field shown as its title. The schema is `z.array(z.object(…))`.

```ts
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
}
```

**Plain values**, such as bullet points: `['Free parking', 'Step-free access']`. `field` says how each value is edited, and `defaultItem` is optional. The schema is `listOf(…)`.

```ts
{
  name: 'highlights',
  label: 'Highlights',
  type: 'list',
  itemLabel: 'Highlight',
  max: 5,
  field: { name: 'highlight', label: 'Highlight', type: 'text', inline: true },
}
```

**Items of several kinds**, such as a schedule of talks and breaks. Each item names its kind under `typeKey` (default `type`) and has that kind's fields. The inspector has an Add button for each kind.

```ts
{
  name: 'schedule',
  label: 'Schedule',
  type: 'list',
  itemLabel: 'Slot',
  types: [
    {
      name: 'talk',
      label: 'Talk',
      summaryField: 'title',
      fields: [
        { name: 'title', label: 'Title', type: 'text' },
        { name: 'speaker', label: 'Speaker', type: 'relation', collection: 'people' },
      ],
    },
    {
      name: 'break',
      label: 'Break',
      summaryField: 'label',
      defaultItem: { label: 'Coffee', minutes: 15 },
      fields: [
        { name: 'label', label: 'Label', type: 'text' },
        { name: 'minutes', label: 'Minutes', type: 'number', min: 5, max: 120 },
      ],
    },
  ],
}
```

Its schema is an array of `z.discriminatedUnion('type', […])`, with one `z.object` per kind, each with its `type`, such as `type: z.literal('talk')`.

## Optional values

Wrap the schema of an optional file, date, time, page or entry in `optionalValue(…)`. Sveltia's form stores a value that an editor empties as `''`, and an empty relation as `null`, which the page file leaves out. `optionalValue` accepts both, and no value at all.

```ts
lastDay: optionalValue(dateSchema),
programme: optionalValue(fileSchema),
```

Page files keep dates and times as quoted text, which `astro:content` reads as text. A date you write by hand without quotes is read as a YAML date, which the schemas refuse with a hint; `formatPage` from `@vamped/editor/blocks` adds the quotes.

## Marking fields in the component

So that a click in the preview selects the right field, give each element its path in `data-ve-field`: `items.0` and `items.0.question` for items, `venue.name` for a field in a group, `highlights.2` for a plain value, and `photos.1` for one of several values. A `text` or `textarea` field with `inline: true` can then be edited right there in the preview.
