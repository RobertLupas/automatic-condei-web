// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import cloudflare from "@astrojs/cloudflare";
import sitemap from "@astrojs/sitemap";

// https://astro.build/config
export default defineConfig({
  site: 'https://automatic-condei.ro',
  prefetch: {
    prefetchAll: true,
    defaultStrategy: "load",
  },
  vite: { plugins: [tailwindcss()] },
  adapter: cloudflare({ imageService: "compile" }),
  integrations: [sitemap()],
});
