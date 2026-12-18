# Ottawa Oasis

A one-page site for Ottawa Oasis, a Grand Haven, Michigan pond
of the Ancient and Honorable Order of Turtles.

## Local development

Use Node.js 22.22.3 or newer (the version is pinned in `.node-version`).

```sh
fnm use
npm ci
npm run dev
```

Open http://localhost:3000. If that port is occupied, Next.js reports the
available port it selected.

## Quality checks

Install the headless Chromium browser after `npm ci` on first setup and again
when the Playwright version changes:

```sh
npm exec -- playwright install --only-shell chromium
```

```sh
npm run lint          # ESLint, with warnings treated as errors
npm run format        # Apply Prettier formatting
npm run format:check  # Verify formatting without editing files
npm run typecheck     # Generate Next.js route types and check TypeScript
npm run test:e2e      # Build and test the production site in Playwright
npm run check         # Run lint, format check, type check, build, and E2E tests
```

Playwright starts its own production server on `127.0.0.1:3100` and tests
desktop Chromium and a 320px mobile viewport. It checks the public links and
footer credit, the local inaugural meeting photo and flyer, keyboard
navigation, reduced-motion behavior, horizontal overflow, automated accessibility with axe, the page
metadata (canonical, Open Graph, Twitter, and
JSON-LD), and the crawler and social routes (`robots.txt`, `sitemap.xml`,
`manifest.webmanifest`, `/opengraph-image`, and `/apple-icon`). External link
destinations are checked without visiting those sites. The Cloudflare Web
Analytics test verifies when the beacon is included without contacting
Cloudflare. A production-domain test also checks that the injected Netlify
badge script is blocked without blocking the site's scripts.

In a Git checkout, `npm ci` enables Husky hooks. The pre-commit hook formats
and lints staged files, and the pre-push hook runs `npm run check`.

## SEO and deployment

The production origin is `https://ottawa-oasis.com`. In Netlify, connect
this repository with `main` as the production branch and add
`ottawa-oasis.com` as the custom domain. `netlify.toml` sets
`NEXT_PUBLIC_SITE_URL` for production builds only.

For a production build outside Netlify, set the same origin at build time:

```sh
NEXT_PUBLIC_SITE_URL=https://ottawa-oasis.com npm run build
```

It drives `metadataBase`, the canonical URL, Open Graph URLs, JSON-LD IDs,
`robots.txt`, and `sitemap.xml`. Only the origin is used, so any path is
ignored. Without it, builds use `https://example.com`, render
`noindex, nofollow`, and disallow crawling. This keeps local and preview
builds out of search results.

To verify the production origin and crawl rules locally, run:

```sh
NEXT_PUBLIC_SITE_URL=https://ottawa-oasis.com npm run test:e2e -- --grep 'SEO|crawler'
```

The page publishes:

- title, description, keywords, author, and canonical metadata;
- Open Graph and `summary_large_image` Twitter cards using a generated
  1200x630 image;
- a JSON-LD `@graph` with `Organization` (child of the Order, `sameAs` the
  Facebook page), `WebSite`, and `WebPage` nodes;
- a sitemap, robots rules, a web app manifest, an SVG favicon, and a generated
  Apple touch icon.

After deploying, validate the live URL with Google's Rich Results Test, the
Schema Markup Validator, and the Facebook Sharing Debugger.

Production builds write a Netlify `_headers` file (from
`src/app/%5Fheaders/route.ts`) with a Content Security Policy that allows the
inline bootstrap and the production origin's static scripts, plus Cloudflare
Web Analytics. This blocks the "Powered by Netlify" badge script injected by
the hosting platform. Because the policy names the production origin, the
site's scripts only run on `ottawa-oasis.com`; deploy permalinks still show
the static page.

The site is a static export (`output: 'export'`). Netlify publishes `out/`
and runs no functions. `npm run start` serves `out/` locally with the same
headers through `scripts/serve-out.mjs`.

Cloudflare Web Analytics is loaded only when
`CLOUDFLARE_WEB_ANALYTICS_SITE_TOKEN` is set at build time. `netlify.toml` supplies
this public beacon identifier to production builds only, so local and preview
builds leave out the script. Use manual snippet installation in Cloudflare to
avoid loading the beacon twice.

## Implementation

Next.js App Router, React, strict TypeScript, and CSS Modules. The page is
statically rendered with no client-side components, forms, or contact details.
Cloudflare Web Analytics in production is the only third-party script.
Illustrations and icons are original inline SVG; fonts use local
system stacks, so rendering and builds do not depend on external image or font
services. The footer credit reads "© [current year] Christopher Hernandez from Grand
Haven #139 · Facebook" and links to https://skate.dev/,
https://ghmasons.com/, and the lodge's Facebook page, matching the author's
other sites. The Grand Haven
Masonic Center is described only as an unofficial home base, not a formal
affiliation. The cropped inaugural meeting photo is the hero's main visual;
the fundraising recap links to https://www.westmichiganwildlife.org/.

## Project structure

```text
src/
  app/
    page.tsx              Page copy and structure
    page.module.css       Page styles
    globals.css           Color tokens and base styles
    layout.tsx            Metadata, viewport, JSON-LD, and analytics beacon
    robots.ts             Crawl rules
    sitemap.ts            Sitemap
    manifest.ts           Web app manifest
    opengraph-image.tsx   Generated social card
    apple-icon.tsx        Generated touch icon
    icon.svg              Favicon
  components/
    turtle.tsx            Turtle mark
    icons.tsx             External-link and chevron icons
  lib/
    site.ts               Site URL, copy, colors, and links
    structured-data.ts    JSON-LD graph
e2e/home.spec.ts          Playwright tests
public/inaugural-meeting.jpg        Cropped inaugural meeting hero photo
public/inaugural-meeting-flyer.jpg  Fundraiser thank-you flyer
docs/style-guide.md       Voice, design, and SEO copy guide
```

## Contributing

- [AGENTS.md](AGENTS.md) contains the rules for people and coding agents,
  including the non-negotiables and quality gate.
- [docs/style-guide.md](docs/style-guide.md) covers voice, vocabulary, tokens,
  typography, and artwork.
- `.github/instructions/` contains scoped rules for content, the design
  system, and SEO.
- `.github/skills/docs-sync` keeps these docs current after a change.
- `.github/skills/seo-check` verifies metadata, structured data, and the
  production domain.

Order background: https://turtleclub.us/
Official pond listing (Turtle Club sign-in required): https://turtleclub.us/ponds/entry/22841
Pond updates: https://www.facebook.com/ottawa.oasis.pond/
