// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://NhatHaoDev3324.github.io',
  base: '/Astrro-First-Project',
  integrations: [react()],

  vite: {
    plugins: [tailwindcss()]
  }
});