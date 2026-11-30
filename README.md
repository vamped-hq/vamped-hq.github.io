# The vamped editor website

The website of **vamped editor**, built with the stack it advertises: [Astro](https://astro.build), [Sveltia CMS](https://sveltiacms.app) and [`@vamped/editor`](https://www.npmjs.com/package/@vamped/editor). The design comes from a Figma Make prototype, rebuilt as Astro blocks on design tokens.

```sh
npm install
npm run dev      # site on http://localhost:4321, CMS on http://localhost:4321/admin/
npm run check    # astro check
npm run build    # static site and /admin in dist/
```

## How it is built

| What | Where |
| --- | --- |
| Blocks (Hero, Tool strip, Features, Steps, Comparison, Callout, Questions) | `src/lib/blocks.ts`, one component each in `src/components/blocks/` |
| The home page | `src/content/pages/home.yml` (any other page: `src/content/pages/<slug>.yml` → `/<slug>/`) |
| Navigation and footer | `src/content/settings/site.yml` |
| Design tokens: night and day colours, typefaces, corners, width | `src/lib/design-tokens.ts` (the list), defaults in `src/styles/global.css`, values in `src/content/settings/design.yml` |
| What the editor knows about the site | `src/visual-editor.config.ts` (browser), `src/visual-editor.server.ts` (preview service and the static preview's build) |
| The documentation at `/docs/` | `src/content/docs/*.md` (section and order in each file's front matter), rendered by `src/pages/docs/[...slug].astro` |
| CMS configuration | `public/admin/config.yml` |
| Deployment | `.github/workflows/deploy.yml` (GitHub Pages) |

The CSS uses only tokens (`var(--brand)`, `var(--surface)`, …). The theme toggle switches between the night tokens (default) and the day tokens; without a choice the visitor's system setting decides. The editor mock-up in the hero is an illustration with its own small example site.

In the CMS, **Pages → Home** opens the visual editor with the live preview, **Site settings → Website design** edits the tokens with the real site as the preview, **Site settings → Navigation & footer** previews the menu and footer, and **Documentation** edits the docs in Sveltia's Markdown editor.

## `@vamped/editor` 0.4.0

Until 0.4.0 is on npm, it is installed from `vendor/vamped-editor-0.4.0.tgz` (packed from the vamped repository). Once it is published:

```sh
npm install @vamped/editor@0.4.0 && rm -r vendor
```

## Deployment

Every push to `main` (CMS saves included) runs `.github/workflows/deploy.yml`: `npm ci`, `astro check`, `astro build`, then GitHub Pages serves `dist/` at https://vamped.dev/ (the custom domain, set under **Settings → Pages**), and at https://vamped-hq.github.io/ until its DNS is in place. The repository is named `vamped-hq.github.io` so that the github.io address also serves the site from the root, which the editor needs (`base: '/'`).

DNS for `vamped.dev` at the registrar: A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` for the domain itself, a CNAME `www` → `vamped-hq.github.io`, and the TXT record GitHub shows under the organisation's **Settings → Pages** to verify the domain.

**Signing in to the deployed CMS** (`/admin/`): with a GitHub access token (fine-grained, **Contents: read and write** on this repository). On localhost, Sveltia also offers **Work with Local Repository** (Chrome or Edge).

**Sveltia CMS Additions** (usernames, passwords and roles, no GitHub account needed) runs on a free Cloudflare Worker:

1. Deploy it ([setup](https://sveltiacms.app/en/docs/additions/setup)).
2. In `public/admin/config.yml`, uncomment `auth_type: additions` and set `base_url` to the Worker's URL.
3. Open https://vamped.dev/admin/, choose **Use Admin Secret**, and run the setup wizard: first admin, GitHub App (install it on this repository only), and add `localhost` under **Domains** to sign in from `npm run dev`.

On the deployed CMS, the visual editor's preview is the static preview (`staticPreview` in `astro.config.mjs`): the build writes a copy of each page to `/__visual/static/`, and the editor changes it in the browser as you type. It shows text (button text too), Markdown, images and block order, and, from copies of each block the build renders once per choice, icons, the mock-up switch, buttons and other fields emptied or filled, and list items added, removed or moved; other changes (where a button leads, a second change to one block outside its own field, the numbered steps rearranged beyond one copy) show once Pages has rebuilt the site after a save, and the editor says which. For the full preview (every change rendered by Astro, the Navigation & footer and design previews), edit locally with `npm run dev`; saves go to the same repository. It works on vamped.dev (checked 30 Nov 2026).

In a block component, keep each text field's value as the only text of its marked element, or as its own piece of text beside icons: an arrow or other characters the component adds go in their own element (as with the Compare block's page button). The static preview changes only text it finds exactly as written, and none the component also writes somewhere else (the code cards' `aria-label="Copy: {label}"`, the comparison slider's label), so anything else waits for a rebuild. Mark each list item's element with its path (`items.${i}`, as Features and Tools do): the preview then adds, removes and moves the items itself where the build's copies show that the items don't depend on their place.
