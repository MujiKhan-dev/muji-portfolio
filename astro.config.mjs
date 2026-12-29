// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // The GitHub Pages workflow sets both of these from the repository's Pages settings, so no
  // username or repository name is written here. If you host the site somewhere else, set
  // SITE_URL to your full address (https://your-domain) when building.
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  vite: { plugins: [tailwindcss()] },
});
