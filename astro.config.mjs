import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://k4w4k1.github.io',
  vite: {
    plugins: [tailwindcss()],
  },
});