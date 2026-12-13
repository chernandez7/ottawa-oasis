---
description: 'Use when editing layout, styles, SVG artwork, icons, or interactive behavior on the Ottawa Oasis page.'
applyTo: 'src/app/**/*.tsx,src/app/**/*.css,src/app/icon.svg,src/components/**/*.tsx'
---

# Frontend Design System Rules

## Tokens and Type

- Use the color tokens in `src/app/globals.css`. If a token changes, update
  `siteConfig.colors` in `src/lib/site.ts` and `docs/style-guide.md`.
- System fonts only: Georgia for display, Arial/Helvetica for text. No web
  fonts.
- Style with CSS Modules. No Tailwind, CSS-in-JS, or component libraries.

## Artwork and Icons

- Site illustrations are original inline SVG in the existing rounded line
  style. Archival photos and flyers are served locally.
- Use `ExternalIcon` and `ChevronDownIcon` from `src/components/icons.tsx` for
  link affordances. Add new icons there in the same 16px stroked style.
- Decorative SVGs: `aria-hidden="true"` and `focusable="false"`. Meaningful
  SVGs: `role="img"` with a concise `aria-label`.
- Do not reproduce the Order's emblem or Masonic symbols.

## Components and Behavior

- Server Components only. Ask before adding `'use client'`.
- Cloudflare Web Analytics in production is the only runtime third party.
  Do not add other analytics, embeds, remote images, or fonts.
- Keep one `h1`, then `h2` sections and `h3` cards.
- Keep the skip link working (`main#main-content` with `tabIndex={-1}`).
- Do not put `aria-label` on links with visible text unless it contains that
  text.

## Responsive and Motion

- No horizontal scrolling at 320px.
- Keep text contrast at WCAG AA or better.
- Disable every transition and animation under `prefers-reduced-motion`.
