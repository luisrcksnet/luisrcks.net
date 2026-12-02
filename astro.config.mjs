import tailwind from '@tailwindcss/vite';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://luisrcks.net',
  output: 'static',
  vite: {
    plugins: [tailwind()],
  },
});
