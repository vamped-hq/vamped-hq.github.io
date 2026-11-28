// @ts-check
import { defineConfig } from 'astro/config';
import visualEditor from '@vamped/editor';

export default defineConfig({
  // The deployed site (GitHub Pages), for canonical links. Change it when the site gets its own domain.
  site: 'https://vamped-io.github.io',
  devToolbar: { enabled: false },
  // Code in the docs takes its colours from the design tokens (src/styles/docs.css).
  markdown: { shikiConfig: { theme: 'css-variables' } },
  integrations: [
    visualEditor({
      // Site settings → Website design: the design tokens, with the real site as the preview.
      // Site settings → Navigation & footer: the home page with the unsaved menu and footer.
      siteTools: { design: './src/lib/design-tokens.ts', siteSettings: 'site' },
    }),
  ],
});
