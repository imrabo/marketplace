import tailwindcss from '@tailwindcss/vite'
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { defineConfig } from 'vite';
import path from 'node:path';

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  // GitHub Pages redirects to the configured custom domain, which serves at /
  base: '/',
  plugins: [tailwindcss(), svelte()],
  resolve: { alias: { '$lib': path.resolve('./src/lib') } },
});
