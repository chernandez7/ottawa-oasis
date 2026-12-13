---
name: docs-sync
description: 'Keep README.md, AGENTS.md, docs/style-guide.md, .github/instructions, and .github/skills accurate after any change to code, scripts, dependencies, structure, SEO, design tokens, or content rules. Use at the end of every change before running the quality gate.'
---

# Docs Sync

Use this skill after making a change and before running `npm run check`. Docs
are part of the change: a change is not done while any doc describes the old
behavior.

## Doc Ownership

| Doc                                                           | Owns                                                                  |
| ------------------------------------------------------------- | --------------------------------------------------------------------- |
| `README.md`                                                   | Setup, scripts, test coverage, deployment config, project structure   |
| `AGENTS.md`                                                   | Non-negotiables, project map, engineering and SEO rules, quality gate |
| `docs/style-guide.md`                                         | Voice, vocabulary, tokens, typography, artwork, page structure        |
| `.github/instructions/content-voice.instructions.md`          | Copy rules for scoped files                                           |
| `.github/instructions/frontend-design-system.instructions.md` | Styling, artwork, and accessibility rules                             |
| `.github/instructions/routing-seo.instructions.md`            | Metadata, JSON-LD, and crawler rules                                  |
| `.github/skills/*/SKILL.md`                                   | Repeatable procedures                                                 |

## Change Map

| If you changed                                    | Update                                                                             |
| ------------------------------------------------- | ---------------------------------------------------------------------------------- |
| `package.json` scripts, hooks, or Node version    | README "Quality checks", AGENTS "Quality Gate"/"Engineering Rules"                 |
| Dependencies                                      | README "Implementation", AGENTS "Engineering Rules" if a rule changes              |
| Files added, moved, or removed under `src/`       | AGENTS "Project Map", README "Project structure", scoped `applyTo` globs           |
| Page sections or heading order                    | Style guide "Page Structure", tests in `e2e/home.spec.ts`                          |
| Copy tone, vocabulary, or forbidden content       | Style guide "Voice", `content-voice.instructions.md`, AGENTS non-negotiables       |
| Color tokens or fonts                             | Style guide tables, `siteConfig.colors`, `frontend-design-system.instructions.md`  |
| Icons or artwork                                  | Style guide "Illustration and Icons", design-system instructions                   |
| Metadata, JSON-LD, robots, sitemap, social images | README "SEO", AGENTS "SEO Rules", `routing-seo.instructions.md`, `seo-check` skill |
| Environment variables or deployment               | README "SEO and deployment", AGENTS "SEO Rules"                                    |
| Playwright coverage                               | README "Quality checks" coverage paragraph                                         |
| External links                                    | `links` in `src/lib/site.ts`, README, style guide "Identity"                       |

## Procedure

1. List what changed: `git status` and `git diff --stat` in a Git checkout,
   or the files you edited.
2. Walk the change map and open each affected doc.
3. Edit only the sections that are now wrong or missing. Keep the existing
   headings and tone; do not rewrite unrelated text.
4. Verify every path, script name, and command you mention exists:
   - paths with the file finder;
   - scripts in `package.json`;
   - `applyTo` globs match real files.
5. Keep the higher-precedence doc as the source of truth. If two docs
   disagree, fix the lower one (see "Instruction Precedence" in `AGENTS.md`).
6. Run `npm run format`, then `npm run check`.

## Guardrails

- Preserve the `<!-- BEGIN:nextjs-agent-rules -->` and
  `<!-- BEGIN:nextjs-agent-upgrade -->` blocks in `AGENTS.md` exactly. They are
  managed by `next dev`; put repository content above them.
- Never add contact details, member names, or Order secrets to any doc, even
  as examples.
- Do not document planned behavior as if it exists.
- Do not create new top-level docs when an existing doc owns the topic.
