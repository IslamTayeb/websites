---
name: imt.sh
description: Islam Tayeb's personal site and blog, set as a ruled ledger sheet.
colors:
  paper: 'oklch(0.985 0.002 90)'
  ledger: 'oklch(0.845 0.006 82)'
  ink: 'oklch(0.18 0.004 60)'
  ink-muted: 'oklch(0.52 0.006 70)'
  wash: 'oklch(0.95 0.003 90)'
  hairline: 'oklch(0.9 0.004 80)'
  royb-red: 'oklch(0.62 0.24 27)'
  royb-orange: 'oklch(0.7 0.2 55)'
  royb-yellow: '#ffba06'
  royb-blue: 'oklch(0.55 0.18 250)'
  focus-orange: 'oklch(0.68 0.2 45)'
  wordmark-idle: '#6B6966'
typography:
  article-title:
    fontFamily: 'Open Sans, Arial, sans-serif'
    fontSize: '2.25rem'
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: '-0.025em'
  headline:
    fontFamily: 'Open Sans, Arial, sans-serif'
    fontSize: '1.875rem'
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: '-0.025em'
  title:
    fontFamily: 'Open Sans, Arial, sans-serif'
    fontSize: '1rem'
    fontWeight: 600
    lineHeight: 1.25
  body:
    fontFamily: 'Open Sans, Arial, sans-serif'
    fontSize: '1rem'
    fontWeight: 400
    lineHeight: 1.625
  section-label:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
    fontSize: '1rem'
    fontWeight: 700
    letterSpacing: '0.1em'
  meta:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
    fontSize: '0.875rem'
    fontWeight: 400
    lineHeight: 1.25
  tag:
    fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
    fontSize: '11px'
    fontWeight: 400
    lineHeight: 1
    letterSpacing: '0.12em'
rounded:
  none: '0'
spacing:
  hairline-gap: '2px'
  rail-row: '8px'
  header: '12px'
  section: '16px'
  page-gutter: '20px'
  ledger-line: '24px'
  rail-gutter: '32px'
components:
  page-sheet:
    backgroundColor: '{colors.paper}'
    textColor: '{colors.ink}'
    rounded: '{rounded.none}'
    padding: '0 20px'
    width: '48rem'
  section-header:
    textColor: '{colors.royb-orange}'
    typography: '{typography.section-label}'
  royb-band:
    height: '9px'
  link:
    textColor: '{colors.ink}'
  link-hover:
    textColor: '{colors.royb-blue}'
  tag:
    textColor: '{colors.ink}'
    typography: '{typography.tag}'
    rounded: '{rounded.none}'
    padding: '2px 6px'
  rail-marker:
    backgroundColor: '{colors.hairline}'
    size: '12px'
  rail-title:
    textColor: '{colors.ink}'
    typography: '{typography.title}'
  rail-meta:
    textColor: '{colors.ink-muted}'
    typography: '{typography.meta}'
  wordmark-active:
    textColor: '{colors.royb-red}'
  wordmark-idle:
    textColor: '{colors.wordmark-idle}'
---

# Design System: imt.sh

Recorded from the shipped code in `imt/` (`styles/globals.css`,
`components/primitives/`). `AGENTS.md` holds the engineering rules and wins if
the two ever disagree.

## Overview

**Creative North Star: "The Ruled Ledger"**

The site is one bordered paper sheet lying on ruled ledger lines. Everything on
the sheet is an entry: a plain section title, an entry title, a date in mono, one
line of detail. Hard ink rules and square corners carry the structure; there is
no ornament that does not mark a boundary or a state.

Color is a filing system, not decoration. Four hues (red, orange, yellow,
blue: ROYB) each own one section, and a link, dot, or tag turns its section's
color only when the reader touches it. At rest the sheet is ink on paper.

The sheet does not move. No animation, transition, or scroll effect exists,
and the first visible frame is the finished page.

It rejects four looks by name: the animated portfolio (scroll effects, cursor
tricks, canvas or dither backgrounds), soft SaaS card UI (rounded corners,
blurred shadows, gradients, pills, glass), airy template minimalism (giant
hero type, one fact per screen), and terminal cosplay (all-mono text, fake
prompts, green-on-black).

**Key Characteristics:**

- Paper sheet with a 1px ink frame and a hard offset shadow, on 24px ledger
  rules (desktop only).
- Square corners everywhere (radius 0).
- Open Sans for reading, system mono for labels, dates, and tags.
- Four section colors used as state, not fill.
- Dense single-line entries; whitespace separates ideas.
- Motionless.

## Colors

Warm near-white paper, near-black ink, and four saturated section hues.

### Primary

- **ROYB Red** (`oklch(0.62 0.24 27)`): About and the `islam tayeb` wordmark.
  Links in the hero.
- **ROYB Orange** (`oklch(0.7 0.2 55)`): Experience. Its close sibling
  **Focus Orange** (`oklch(0.68 0.2 45)`) is the text selection and the "present / incoming" experience marker.
- **ROYB Yellow** (`#ffba06`): Selected Publications; the `technical`
  tag fill.
- **ROYB Blue** (`oklch(0.55 0.18 250)`): Writing, the `/blog` surface, all
  article links, blockquote rule, code scrollbar. The default link color.

### Neutral

- **Paper** (`oklch(0.985 0.002 90)`): the sheet. Dark: `#1a1a1a`.
- **Ledger** (`oklch(0.845 0.006 82)`): the desk behind the sheet, with rules
  mixed 6% ink. Dark: `#141414`, rules 3%.
- **Ink** (`oklch(0.18 0.004 60)`): text, page frame, tag borders. Dark:
  `oklch(0.985 0 0)`; the page frame drops to `oklch(0.45 0 0)`.
- **Muted Ink** (`oklch(0.52 0.006 70)`): dates, metadata, captions. Dark:
  `oklch(0.708 0 0)`.
- **Wash** (`oklch(0.95 0.003 90)`): inline code, table header and zebra rows.
- **Hairline** (`oklch(0.9 0.004 80)`): rail connectors, section dividers,
  footer rule. Dark: white at 10%.

### Named Rules

**The Filing Rule.** A hue belongs to one section. Red is About, orange is
Experience, yellow is Publications, blue is Writing. Never borrow a hue for a
different section.

**The Touch Rule.** Links, rail dots, and leaders are ink or grey at rest and
take the section color only on hover, press, or keyboard focus. Markers that
already carry state (Present, Incoming) stay fixed.

**The Tint Rule.** Tags share one ink dotted border; tone changes only the
fill (red 14%, orange 16%, yellow 22%, blue 14% over paper).

## Typography

**Reading font:** Open Sans (self-hosted variable, 400-700), Arial fallback.
Plain and wide, chosen for legibility at 16px.
**Label font:** the system mono stack (`ui-monospace`, SF Mono, Menlo). Used
for anything that is an index rather than a sentence.

### Hierarchy

- **Article title** (700, 2.25rem desktop / 1.875rem mobile, tight leading,
  -0.025em, balanced wrap): one per article page.
- **Headline** (700, 1.875rem, tight): article `h2`. `h3` is 700 at 1.25rem,
  `h4` 600 at 1.125rem.
- **Title** (600, 1rem, leading 1.25): rail entry titles and blog titles in
  every list.
- **Body** (400, 1rem, leading 1.625 in articles, 1.375 in the hero and
  rails): all reading copy, including publication author rows and word
  counts.
- **Section label** (mono 700, 1rem, uppercase, 0.1em tracking, ink): the
  section title, with no mark and no bar.
- **Meta** (mono 400, 0.875rem, muted): dates, footer, show-more actions,
  hero contact block.
- **Tag** (mono 400, 11px, uppercase, 0.12em tracking, leading 1).

### Named Rules

**The Sentence Rule.** If it reads as a sentence, it is Open Sans. If it is a
date, count, label, or control, it is mono.

## Layout

- **Sheet:** max width 48rem (768px), 20px inner gutters. From 809px
  (`--breakpoint-site-desktop`, 50.5625rem) up, the sheet sits centered with a
  1rem top and bottom margin on the ledger. Below that it is full-width,
  textureless, with no frame.
- **Ledger:** 24px ruled lines, the visible rule on the last pixel of each
  tile, origin at the viewport top.
- **Header seam:** wordmark row with 12px padding, then the ROYB band flush
  below, bleeding across the gutters, then 16px to the first section.
- **Sections:** 16px top and bottom padding each, so neighbors sit 32px apart.
  Section header to content: 12px.
- **Rail grid:** a 32px gutter column holding a 12px marker, then the entry.
  Rows are 8px apart; title, detail, and footer stack with 2px gaps.
- **Hero (desktop):** 30% portrait column with a dotted right rule, text in
  the rest. The portrait is hidden on mobile.
- **Density:** descriptions and metadata are held to one line. On mobile,
  each date takes its own line directly under the title it dates (post
  rows put it last, under the word count).

## Elevation & Depth

Flat. Depth exists in exactly one place: the sheet on the desk.

**Shadow Vocabulary**

- **Sheet shadow** (`6px 6px 0` at ink 34%, dark: black 76%): hard, unblurred,
  desktop only. It reads as a second sheet underneath, not as light.
- **Key cap** (`0 1px 0` plus a 1px inset highlight): `kbd` in articles only.

**The One Sheet Rule.** Nothing inside the sheet casts a shadow or floats.
Layering inside the page is done with rules and the Wash tone.

## Shapes

- Corner radius is 0 on every element, including scrollbars.
- Borders are 1px. Solid ink for the page frame and the ROYB band's top and
  bottom; solid hairline for rail connectors, section dividers, and the footer rule;
  dotted for the hero column rule, tags, and the contact card; dashed for a connector
  that leads to hidden entries.
- Underlines are 1.5px, offset 0.1em, at 42% of the text color.
- The rail marker is a 12px square. Experience rows swap it for a monochrome
  organization mark centered on the same axis.

## Components

**Page sheet.** Paper background, 20px gutters, ink frame and hard shadow on
desktop. The 404 page drops the sheet and stands alone on the ledger.

**Surface selector (wordmark).** `islam tayeb / blog` in mono 16px with a moon and a
sparkle glyph. The active surface is its section color (red, blue); the other
and the slash are muted ink. Hover, press, and focus color the label
and its icon together.

**Theme toggle.** A mono text control reading `light` or `dark` in Idle
muted ink. Base and keyboard-focus states only.

**Focus ring.** Every control shares one keyboard focus ring: a 2px ink
outline with a 2px offset.

**ROYB band.** A 9px strip of four equal hard-stopped blocks (red, orange,
yellow, blue) with 1px ink rules above and below and none at the sides.

**Section header.** The uppercase tracked title in ink, flush left on the
rail's left edge, with no mark and no bar. An optional action sits at the
right.

**Link.** Ink text with a 42% underline. On hover, press, or focus the
underline is replaced by a highlighter band (bottom 0.42em, section color at
20%) and the text takes the section's readable text shade
(`--roy-*-text-on-bar`, 4.5:1 on the sheet and on the band). Icon-plus-text links keep the icon
outside the underline. A `plain` variant has no underline and only changes
color.

**Rail entry.** Marker, 1px hairline connector to the next marker (5px of air
at both ends), 600-weight title, right-aligned mono date (on phones, on its own line under
the title), one-line detail. The
marker takes the section color only while the title link is hovered or
focused.

**Experience group header.** A whole-row toggle (`<details>`): a `+` or a
dash in the label's own font and grey, the label, then
a dotted leader to the right edge made of real underline masked every 6px.
Label and dots turn solid section orange on hover, press, and focus.

**Tag.** Mono 11px uppercase, 2px by 6px padding, 1px dotted ink border, fill
tinted by tone. `technical` yellow, `opinion` red, `personal` blue,
`external` neutral with an icon.

**Show-more action.** Mono 14px muted link text: `show more...`,
`show more on blog...`, `show less...`.

**Article prose.** 16px Open Sans at 1.625 leading, 1rem between blocks. Blue
links with the same highlighter band. Code blocks on a flat tinted ground with
no border; inline code on Wash. Tables are auto-sized with a Wash header and
zebra rows. Blockquotes carry a 2px blue left rule and muted text. List
markers are mono and muted.

**Footer.** One mono 14px muted row over a hairline top rule: last-updated
date at left, contact links at right on desktop; on phones the links sit on
a second line.

## Do's and Don'ts

### Do:

- **Do** keep every corner at radius 0 and every border at 1px.
- **Do** give each section one hue and use it only for that section's marks,
  hover states, and tags.
- **Do** set dates, counts, labels, and controls in mono; sentences in Open
  Sans.
- **Do** hold blog titles at weight 600 in every list and on the article page.
- **Do** keep entries to one line of detail and put the date under its title on mobile.
- **Do** give every clickable control default, hover, pressed, disabled, and
  keyboard-focus states, with hover rules inside `@media (hover: hover)`.
- **Do** keep the ledger, sheet frame, shadow, and hero portrait to 809px and
  wider.

### Don't:

- **Don't** add animation, transitions, scroll effects, canvas, or dither.
- **Don't** add rounded corners, blurred shadows, gradients, pills, or glass.
- **Don't** inflate whitespace or type to fill a screen with one fact.
- **Don't** set body text in mono or style the site as a terminal.
- **Don't** color a link, dot, or leader at rest.
- **Don't** put a shadow on anything inside the sheet.
- **Don't** use orange for anything but Experience and current-state markers.
- **Don't** hand-style a tag or link; use the `Tag`, `PostTags`, and
  `ExternalLink` primitives.
