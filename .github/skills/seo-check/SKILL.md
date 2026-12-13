---
name: seo-check
description: 'Verify and update SEO, Open Graph, Twitter cards, JSON-LD, robots, sitemap, manifest, and icons for the Ottawa Oasis site. Use when changing metadata, structured data, site links, social images, page copy used in metadata, or the production domain.'
---

# SEO Check

## When to Use

- Editing `src/lib/site.ts`, `src/lib/structured-data.ts`, `src/app/layout.tsx`,
  or any metadata route (`robots.ts`, `sitemap.ts`, `manifest.ts`,
  `opengraph-image.tsx`, `apple-icon.tsx`, `icon.svg`).
- Changing the hero copy that metadata mirrors.
- Choosing or changing the production domain.

## Procedure

1. Make the change in `src/lib/site.ts` first. Metadata, JSON-LD, and the
   metadata routes must read from it rather than duplicate values.
2. Check copy limits: title about 60 characters or fewer, description about
   160 or fewer, and both consistent with the visible hero.
3. For structured data, keep a single `@graph` of `Organization`, `WebSite`,
   and `WebPage`, serialized with `serializeJsonLd`.
4. Run the placeholder build checks:

   ```sh
   npm run check
   ```

   The Playwright SEO tests assert canonical, Open Graph, Twitter, JSON-LD,
   `noindex`, robots, sitemap, manifest, and both generated images.

5. Verify a production-domain build. Use any test origin:

   ```sh
   NEXT_PUBLIC_SITE_URL=https://ottawa-oasis.example npm run build
   npx next start -H 127.0.0.1 -p 3101
   curl -s http://127.0.0.1:3101/robots.txt
   curl -s http://127.0.0.1:3101/sitemap.xml
   curl -s http://127.0.0.1:3101/ | grep -oE '<link rel="canonical"[^>]*>|<meta (name|property)="(robots|og:url|og:image|twitter:image)"[^>]*>'
   ```

   Expect `index, follow`, `Allow: /`, and absolute URLs on the test origin.
   Stop the server by its PID when done, then rebuild without the variable
   before running Playwright again.

6. Open `/opengraph-image` and `/apple-icon` in a browser and confirm the art
   and text render without clipping.
7. After deployment, validate the live URL with Google's Rich Results Test
   and the Schema Markup Validator, and preview the share card in the
   Facebook Sharing Debugger.
8. Run the `docs-sync` skill.

## Guardrails

- Never add `address`, `telephone`, `email`, `geo`, opening hours, or events
  to metadata or JSON-LD.
- Never claim sponsorship or official affiliation with the Masonic Center or
  the Order's national organization. The Order may appear only as the
  `parentOrganization` of the pond.
- Never remove the placeholder `noindex` safeguard.
- Keep `formatDetection` disabled so browsers do not invent contact links.
