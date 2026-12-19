import { readdir, rm } from 'node:fs/promises';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';
import siteUrlConfig from './data/site-url.json' with { type: 'json' };

// React only runs at build time, so the client runtime that the React
// integration emits anyway is never loaded; keep it out of the deployment.
const dropReactClient = {
  name: 'drop-react-client',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      const assets = new URL('_astro/', dir);

      for (const file of await readdir(assets)) {
        if (file.startsWith('client.')) await rm(new URL(file, assets));
      }
    },
  },
};

// Every page is prerendered to plain HTML; React only runs at build time. The
// stylesheet is one shared, content-hashed file cached forever, so after the
// first visit a page's HTML is all that travels. Redirects live in vercel.json
// (npm run generate:redirects).
export default defineConfig({
  site: siteUrlConfig.url,
  output: 'static',
  trailingSlash: 'never',
  build: {
    format: 'file',
    inlineStylesheets: 'never',
  },
  devToolbar: { enabled: false },
  integrations: [react(), dropReactClient],
  vite: {
    plugins: [tailwindcss()],
    // Same browser targets the Next build used (Chrome, Edge and Firefox 111,
    // Safari 16.4), so colors are lowered to the same values (oklch -> lab)
    // and render identically. Lightning CSS packs a version as major << 16 |
    // minor << 8.
    css: {
      transformer: 'lightningcss',
      lightningcss: {
        targets: {
          chrome: 111 << 16,
          edge: 111 << 16,
          firefox: 111 << 16,
          safari: (16 << 16) | (4 << 8),
        },
      },
    },
  },
});
