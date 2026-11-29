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

## `@vamped/editor` 0.2.0

Until 0.2.0 is on npm, it is installed from `vendor/vamped-editor-0.2.0.tgz` (packed from the vamped repository). Once it is published:

```sh
npm install @vamped/editor@0.2.0 && rm -r vendor
```

## Deployment

Every push to `main` (CMS saves included) runs `.github/workflows/deploy.yml`: `npm ci`, `astro check`, `astro build`, then GitHub Pages serves `dist/` at https://vamped.dev/ (the custom domain, set under **Settings → Pages**), and at https://vamped-hq.github.io/ until its DNS is in place. The repository is named `vamped-hq.github.io` so that the github.io address also serves the site from the root, which the editor needs (`base: '/'`).

DNS for `vamped.dev` at the registrar: A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` for the domain itself, a CNAME `www` → `vamped-hq.github.io`, and the TXT record GitHub shows under the organisation's **Settings → Pages** to verify the domain.

**Signing in to the deployed CMS** (`/admin/`): with a GitHub access token (fine-grained, **Contents: read and write** on this repository). On localhost, Sveltia also offers **Work with Local Repository** (Chrome or Edge).

**Sveltia CMS Additions** (usernames, passwords and roles, no GitHub account needed) runs on a free Cloudflare Worker:

1. Deploy it ([setup](https://sveltiacms.app/en/docs/additions/setup)).
2. In `public/admin/config.yml`, uncomment `auth_type: additions` and set `base_url` to the Worker's URL.
3. Open https://vamped.dev/admin/, choose **Use Admin Secret**, and run the setup wizard: first admin, GitHub App (install it on this repository only), and add `localhost` under **Domains** to sign in from `npm run dev`.

On the deployed CMS, the visual editor's preview is the static preview (`staticPreview` in `astro.config.mjs`): the build writes a copy of each page to `/__visual/static/`, and the editor changes it in the browser as you type. It shows text, Markdown, images and block order; other changes show once Pages has rebuilt the site after a save, and the editor says which. For the full preview (every change rendered by Astro, the Navigation & footer and design previews), edit locally with `npm run dev`; saves go to the same repository. Not yet tried on vamped.dev itself.
