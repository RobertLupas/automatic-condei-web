// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: 'https://automatic-condei.ro',
  output: "static",
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "load",
  },
  vite: { plugins: [tailwindcss()] },
  integrations: [sitemap()],
});
