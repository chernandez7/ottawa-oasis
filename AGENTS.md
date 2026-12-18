# Ottawa Oasis Agent Contract

## Purpose

This repository is the one-page website for Ottawa Oasis, a Grand Haven,
Michigan pond of the Ancient and Honorable Order of Turtles. Every change must
keep the site centered on friendship and fellowship, with an adult, clean
sense of humor, a steady lodge-like look in a soft pastel palette, and an
honest account of what the pond is and is not.

## Instruction Precedence

1. System and user instructions for the current task.
2. This file.
3. Scoped rules in `.github/instructions/*.instructions.md`.
4. Repository skills in `.github/skills/*/SKILL.md`.
5. `docs/style-guide.md` for detailed voice and design guidance.

When two sources conflict, follow the higher one and update the lower one so
they agree again.

## Non-Negotiables

- **No contact details.** Do not publish phone numbers, email addresses, street
  addresses, meeting times, forms, or names of members. Link to the public
  Facebook page for updates instead. Keep `formatDetection` disabled.
- **Keep Order secrets out.** Never publish riddle answers, the password (the
  answer to "Are you a Turtle?"), the grip, initiation details, or anything
  that only members should know.
- **Grown-up and clean.** The Order is for adults and requires a clean mind.
  Like the riddles, copy may sound a little cheeky but must mean something
  clean. Casual drink references are fine; vulgarity and kid-cute whimsy are
  not. The Order's riddles have innocent answers and the copy must
  reflect that.
- **Unofficial home base only.** The Grand Haven Masonic Center
  (`https://ghmasons.com/`) is described only as an unofficial home base. Do
  not imply sponsorship, affiliation, or endorsement by any Masonic body or by
  the Order's national organization.
- **Keep the credit.** The footer reads "© [current year] Christopher
  Hernandez from Grand Haven #139 · Facebook". The name links to
  `https://skate.dev/`, the lodge to `https://ghmasons.com/`, and Facebook to
  the lodge's page, matching the author's other sites.
- **One page.** Do not add routes for content. The only additional routes are
  the generated metadata routes (`robots`, `sitemap`, `manifest`,
  `opengraph-image`, `apple-icon`, `icon.svg`).
- **Limit third parties at runtime.** Cloudflare Web Analytics is the sole
  exception, enabled only for production in `netlify.toml`. No other analytics,
  trackers, embeds, web fonts, remote images, or client-side data fetching.
  Keep the production script policy in `src/app/%5Fheaders/route.ts` (built
  into Netlify's `out/_headers`) scoped to Next.js scripts and the Cloudflare
  beacon so host-injected branding stays blocked.

## Project Map

| Path                          | Owns                                                      |
| ----------------------------- | --------------------------------------------------------- |
| `src/app/page.tsx`            | All page copy and structure                               |
| `src/app/page.module.css`     | Page layout, components, and motion                       |
| `src/app/globals.css`         | Color tokens, base element styles, focus ring             |
| `src/app/layout.tsx`          | Metadata, viewport, JSON-LD, and analytics beacon         |
| `src/lib/site.ts`             | Site URL, name, copy used in metadata, colors, links      |
| `src/lib/structured-data.ts`  | JSON-LD graph and safe serialization                      |
| `src/app/robots.ts`           | Crawl rules (blocked until a real domain is set)          |
| `src/app/sitemap.ts`          | Single-URL sitemap with the social image                  |
| `src/app/manifest.ts`         | Web app manifest                                          |
| `src/app/opengraph-image.tsx` | Generated 1200x630 social card                            |
| `src/app/apple-icon.tsx`      | Generated 180x180 touch icon                              |
| `src/app/icon.svg`            | Favicon                                                   |
| `src/components/turtle.tsx`   | Original turtle SVG mark                                  |
| `src/components/icons.tsx`    | Decorative UI icons (external link, chevron)              |
| `e2e/home.spec.ts`            | Playwright content, keyboard, layout, axe, and SEO checks |
| `docs/style-guide.md`         | Voice, vocabulary, tokens, typography, illustration rules |

## Engineering Rules

- Use Node.js from `.node-version` (`fnm use`). Next.js 16 does not run on
  older Node releases.
- This is Next.js 16 with the App Router and Turbopack, built as a static
  export (`output: 'export'` to `out/`) so Netlify runs no functions. Do not
  add features that need a server (route handlers that read the request,
  `next.config` headers or redirects, image optimization, ISR).
  Read the bundled guide in `node_modules/next/dist/docs/` before using an API
  you have not verified in this version.
- Server Components only. Do not add `'use client'` unless a feature cannot
  work without it, and explain why in the change.
- Strict TypeScript; no `any`, no `@ts-ignore`, no disabled lint rules
  without a written reason on the same line.
- Use CSS Modules and the tokens in `globals.css`. Do not add Tailwind,
  CSS-in-JS, or UI libraries.
- Fonts are system stacks only: Georgia for display, Arial/Helvetica for text.
- Site illustrations are original inline SVG. Do not copy logos, emblems, or
  artwork from the Order, Facebook, or any other source. Approved archival
  photos and flyers are served locally.
- Decorative SVGs use `aria-hidden="true"` and `focusable="false"`. Meaningful
  SVGs use `role="img"` and a concise `aria-label`.
- Use the icons in `src/components/icons.tsx` for link affordances instead of
  Unicode arrows or emoji.
- External URLs come from `links` in `src/lib/site.ts`; do not hard-code URLs
  in components. External links open in the same tab, except the links in
  the footer credit line, which use `target="_blank"`, `rel="noopener noreferrer"`, and a
  visually hidden "(opens in a new tab)" notice.
- Respect `prefers-reduced-motion` for every animation and transition.
- Avoid horizontal scrolling at 320px wide.

## SEO Rules

- `src/lib/site.ts` is the single source of truth for the site URL, name,
  title, description, locale, and links. Metadata, JSON-LD, robots, sitemap,
  manifest, and the social images read from it.
- `netlify.toml` sets `NEXT_PUBLIC_SITE_URL` to the production origin for
  Netlify production builds only. Without it the site uses
  `https://example.com`, renders `noindex`, and `robots.txt` disallows
  everything. Never remove that safeguard.
- Serialize JSON-LD only with `serializeJsonLd`, which escapes `<`.
- JSON-LD describes Ottawa Oasis as an `Organization` whose parent is the
  Order. Do not add `address`, `telephone`, `email`, `geo`, or `event` data.
- Keep the title under about 60 characters and the description under about
  160 characters. Social copy must match visible page content.
- Use the `seo-check` skill for any metadata, schema, link, or domain change.

## Quality Gate

Run before handing off any change:

```sh
npm run check
```

It runs ESLint with zero warnings, the Prettier check, Next.js type
generation with `tsc --noEmit`, a production build, and Playwright on desktop
and 320px mobile, including axe. Every check must pass. If you change behavior,
update or add a focused test in `e2e/home.spec.ts`. Do not weaken, skip, or
delete a test to make it pass.

Husky runs `lint-staged` on commit and `npm run check` on push. Do not bypass
hooks with `--no-verify`.

## Keep Docs in Sync

Any change to behavior, structure, scripts, dependencies, SEO, or content
rules must update the affected docs in the same change. Use the `docs-sync`
skill to find and update them: `README.md`, this file,
`.github/instructions/*`, `.github/skills/*`, and `docs/style-guide.md`.

## Escalation

Stop and ask before:

- adding contact details, member names, schedules, events, or forms;
- adding pages, client components, dependencies, analytics, or embeds;
- changing how the Masonic Center or the Order relationship is described;
- choosing or changing the production domain;
- removing the footer credit.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
