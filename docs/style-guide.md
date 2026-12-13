# Ottawa Oasis Style Guide

Detailed guidance for the voice, design, and metadata of the Ottawa Oasis
site. `AGENTS.md` and `.github/instructions/` take precedence over this file.

## Identity

- **Name:** Ottawa Oasis, always in title case.
- **What it is:** a pond (local group) of the Ancient and Honorable Order of
  Turtles.
- **Where:** Grand Haven, Michigan, in Ottawa County on the West Michigan
  lakeshore.
- **Home base:** the Grand Haven Masonic Center, described only as an
  _unofficial_ home base.
- **Audience:** adults. Many in the pond come from the Masonic community, so
  the look and voice lean steady and lodge-like, without being formal or
  claiming any Masonic connection.
- **Public channels:** the pond's Facebook page and the Order's site,
  `turtleclub.us`, which hosts the official pond listing (sign-in required).
  The inaugural meeting photo links to the original Grand Haven #139
  Facebook recap, and the fundraising caption links to
  `https://www.westmichiganwildlife.org/`. No other contact paths.

## Voice

Friendship and fellowship first, with a lighthearted, slightly cheeky sense
of humor. The page should read like a friend buying the first round: grounded,
welcoming, and grown-up, with a wink rather than a gag. Turtles are adults, a
drink is usually involved, and the jokes may sound a little naughty, but the
mind behind them is always clean, just like the riddles.

- Short, sturdy sentences. Pairs land well: "Good friends. Good fellowship."
- Humor is adult but clean-minded: lines may sound a touch naughty ("riddles
  that sound a lot worse than they are") but must have an innocent meaning.
  Never cutesy or aimed at kids. At most one light turtle reference per
  section.
- Drinks are welcome in passing (a round, a raised glass, long necks and
  stouts), never as excess, and coffee is always fine too.
- The Order is open to everyone. Keep the look a little sturdier, but keep the
  copy gender-neutral.
- Quote the Order's public history and philosophy only with attribution.
- Confident but modest: "Serious about fellowship. Not so serious about
  ourselves."
- Lead with values people recognize: friendship, character, showing up, and
  lending a hand.

### Vocabulary

| Use                             | Instead of                    |
| ------------------------------- | ----------------------------- |
| pond                            | chapter, lodge, club branch   |
| the Order                       | the organization, HQ          |
| Turtles, fellow Turtles         | members                       |
| friendship, fellowship, company | fun, whimsy, hijinks          |
| home waters, pond updates       | location, schedule, ripples   |
| stick your neck out, meet       | join now, sign up             |
| a round, a raised glass         | partying, getting drunk       |
| unofficial home base            | headquarters, meets at, venue |

### Avoid

- Contact details, meeting times, dues, member names, or photos of people.
- Riddle answers, passwords, the grip, or other member-only knowledge.
- Anything actually vulgar. A line can sound cheeky, but its real meaning
  must be clean.
- The answer to "Are you a Turtle?". Asking the question is fine.
- Claims of official status, sponsorship, or endorsement.
- Urgent sales language ("Don't miss out!", "Limited spots").
- Whimsy and kid-cute copy: stacked puns, "shell yeah", smiling cartoons.
- Emoji in copy and Unicode arrows as icons.

## Color Tokens

Defined in `src/app/globals.css` and mirrored in `siteConfig.colors` for
generated images and the manifest.

| Token      | Value     | Use                                  |
| ---------- | --------- | ------------------------------------ |
| `--paper`  | `#faf7ee` | Page background, manifest background |
| `--ink`    | `#244b3b` | Text, turtle outlines, theme color   |
| `--muted`  | `#5d6c60` | Supporting text                      |
| `--line`   | `#dcded0` | Rules and borders                    |
| `--orange` | `#a64c2d` | Accents, kickers, focus ring         |

Supporting greens in the illustrations are local to the SVGs. Any new text
color must reach WCAG AA contrast on `--paper`.

## Typography

System fonts only, so the page loads without network font requests.

- **Display:** `Georgia, 'Times New Roman', serif` for the brand mark and
  headings, set bold. Highlight the closing phrase of a headline with
  `--orange` (`.accent`) rather than italics.
- **Text:** `Arial, Helvetica, sans-serif` for body copy, buttons, and
  kickers.
- Kickers, buttons, and the ribbon are uppercase with generous letter
  spacing. Buttons have nearly square corners (2px).

## Illustration and Icons

- The site's illustrations are original inline SVG: the turtle mark in
  `src/components/turtle.tsx` and the generated social card and icons.
- Style: rounded strokes in `--ink`, flat fills in soft pastel greens and
  sand, and small accents in `--orange`. No gradients or textures in the
  illustrations. Approved archival photos and flyers are hosted locally.
- The inaugural meeting photo is the hero's main visual, in a double-rule
  rectangular frame, without overlays or further cropping. The saved photo
  is cropped to exclude the attendee hiding their face at the left.
  Cards use a double top rule and Roman numerals.
- The photo frame has a soft shadow and one brief warm glow on load, not a
  looping effect. Buttons lift one pixel on hover or keyboard focus. The
  values ribbon has a quiet cream-to-sage gradient; never animate gradients
  over text or photos.
- The turtle brand mark gives a small nod on hover or keyboard focus,
  story-card top rules warm to rust on hover, and a static sage spotlight
  softens the philosophy section's dark green background.
- UI icons live in `src/components/icons.tsx`. `ExternalIcon` marks links that
  leave the site; `ChevronDownIcon` marks in-page jumps. Icons inherit
  `currentColor`, use rounded strokes on a 16px grid, and are always
  decorative (`aria-hidden`, `focusable="false"`).
- Do not reproduce the Order's emblem or any Masonic symbols.

## Page Structure

1. Skip link and header with the brand mark and two navigation links.
2. Hero: large inaugural meeting photo with a recap link, kicker, `h1`,
   intro, and two calls to action. On mobile the photo appears first.
3. Values ribbon with diamond separators.
4. "Who we are": the pond, the unofficial home base, and the official pond
   listing with a note that Turtle Club sign-in is required.
5. "The Turtle way": three cards (tradition, standard, company).
6. "The Turtle philosophy": the founder's quote, then "So, are you a
   Turtle?" with a link to the Order.
7. News from the pond: Facebook call to action, locally hosted inaugural
   meeting thank-you flyer, and a text caption with the fundraising total
   and link to the West Michigan Wildlife Center. No embed or attendee names.
8. Centered footer: the brand, a line linking the Order, and the credit line
   "© [current year] Christopher Hernandez from Grand Haven #139 · Facebook".

There is one `h1`. Section headings are `h2`, and card headings are `h3`.

## Accessibility

- `main` has `id="main-content"` and `tabIndex={-1}` so the skip link moves
  focus.
- Visible link text must be contained in its accessible name; avoid
  `aria-label` on links with visible text.
- Focus is shown with a 3px `--orange` outline.
- Motion is limited to a brief, one-time photo-frame glow, small link and
  logo nudges, and color transitions. Reduced-motion mode disables these
  effects' motion while keeping static focus cues.
- The layout must not scroll horizontally at 320px.

## SEO and Social Copy

- **Title:** `Ottawa Oasis | Turtle Club Pond in Grand Haven, Michigan`.
- **Description:** one or two sentences that mention Grand Haven, the Order,
  and friendship and fellowship, under about 160 characters.
- **Social card:** generated by `src/app/opengraph-image.tsx` with the
  location kicker, name, tagline, and turtle mark on `--paper`.
- Metadata copy lives in `siteConfig` in `src/lib/site.ts`; keep it consistent
  with the visible hero copy.
