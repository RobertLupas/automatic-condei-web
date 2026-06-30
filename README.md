# Automatic Condei

Website for *Automatic Condei*, the student magazine of the ["Tiberiu Popoviciu" High-School of Computer Science](https://tpopoviciu.ro) in Cluj-Napoca. Lets visitors read the current issue and browse past editions.

Built with [Astro](https://astro.build) and deployed to Cloudflare Workers via the Cloudflare adapter.

## Stack

- Astro 7.0
- Tailwind CSS 4
- Cloudflare Workers (via `@astrojs/cloudflare`)
- Bun as the package manager/runtime

## How content works

There's no CMS. Each edition is an entry in `src/assets/data/editions.json` (title, year, description, chief editors, full team, and an accent color). The actual issue is a PDF in `public/editii/`, named to match the `edition` field (e.g. `Automatic Condei 29-30.pdf`). Cover images live in `src/assets/covers/` as `.webp` files, named after the edition number, and are mapped to editions at build time by `getCoverImage()` in `src/lib.ts`.

The site automatically picks the latest year as the "current" edition (`src/config.ts` sorts by year) and without other changes, the homepage, navbar, and the "Citește acum" (Read Now) button all update on their own.

## Pages

- `/editii`: full archive
- `/echipa`: team listing, grouped by year

## Dev

```bash
bun install
bun dev
```

Build & preview locally with Wrangler:

```bash
bun run preview
```

## Notes

- Tailwind color classes for the edition accent colors are dynamically built from the `color` field in `editions.json`, so they're whitelisted explicitly in `src/styles/global.css` via `@source inline(...)`. Otherwise Tailwind would purge them since they don't appear as static class names in the markup.
- Images are served through Astro's built-in image service (`imageService: "compile"` for Cloudflare), not an external image CDN.