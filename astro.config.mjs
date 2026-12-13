// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://mateovargas.github.io',
  // Emit `portfolio.html` etc. so the old URLs keep working.
  build: { format: 'file' },
  trailingSlash: 'never',
  // Keep authored whitespace: compression was dropping the space before inline links.
  compressHTML: false,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
