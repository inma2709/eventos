import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://eventos-curso.netlify.app',
  compressHTML: true,
  build: {
    format: 'directory',
  },
});
