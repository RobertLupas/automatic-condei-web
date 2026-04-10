// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  fonts: [
    {
      name: 'Inter',
      cssVariable: '--font-inter-runtime',
      provider: fontProviders.google(),
    },
  ],
  vite: {
    plugins: [tailwindcss()]
  }
});