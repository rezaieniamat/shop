import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';
import { fileURLToPath } from 'node:url';

// Every HTML page in the project root is a separate entry point.
const pages = ['index', 'shop', 'product', 'cart', 'wishlist', 'checkout', 'account'];

export default defineConfig({
  // GitHub Pages serves the site from /repository-name/. The deploy workflow sets
  // BASE_PATH automatically; locally it falls back to "/".
  base: process.env.BASE_PATH || '/',
  plugins: [tailwindcss()],
  build: {
    rollupOptions: {
      input: Object.fromEntries(pages.map((p) => [p, fileURLToPath(new URL(`./${p}.html`, import.meta.url))])),
    },
  },
});
