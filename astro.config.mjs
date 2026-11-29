// @ts-check
import { defineConfig } from 'astro/config';
import visualEditor from '@vamped/editor';

export default defineConfig({
  // The deployed site (GitHub Pages, custom domain), for canonical links.
  site: 'https://vamped.dev',
  devToolbar: { enabled: false },
  // Code in the docs takes its colours from the design tokens (src/styles/docs.css).
  markdown: { shikiConfig: { theme: 'css-variables' } },
  integrations: [
    visualEditor({
      // Site settings → Website design: the design tokens, with the real site as the preview.
      // Site settings → Navigation & footer: the home page with the unsaved menu and footer.
      siteTools: { design: './src/lib/design-tokens.ts', siteSettings: 'site' },
      // The visual editor's preview on GitHub Pages, which runs no preview service: the build also
      // writes a copy of each page to /__visual/static/, changed in the browser as editors type.
      staticPreview: true,
    }),
  ],
});
