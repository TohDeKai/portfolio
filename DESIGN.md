---
name: Toh De Kai
description: A crisp, quiet developer portfolio where precision in type, borders and spacing carries the quality.
colors:
  page: "#ffffff"
  inset: "#fafafa"
  ink: "#0a0a0a"
  ink-hover: "#383838"
  ink-muted: "#4d4d4d"
  ink-subtle: "#737373"
  hairline: "#eaeaea"
  hairline-strong: "#d4d4d4"
  focus-blue: "#0068d6"
  status-live: "#16a34a"
typography:
  display:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "3.75rem"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "1.875rem"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  title:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.02em"
  card-title:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.375
    letterSpacing: "-0.01em"
  lead:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.625
  body:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.625
  label:
    fontFamily: "Geist Sans, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.43
  mono-data:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    lineHeight: 1.5
  mono-micro:
    fontFamily: "Geist Mono, ui-monospace, monospace"
    fontSize: "11px"
    fontWeight: 400
    lineHeight: 1
rounded:
  md: "6px"
  lg: "8px"
  xl: "12px"
  full: "9999px"
spacing:
  card: "20px"
  gutter: "24px"
  section-head: "40px"
  section: "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.page}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "40px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-secondary:
    backgroundColor: "{colors.page}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.lg}"
    padding: "0 16px"
    height: "40px"
  button-secondary-hover:
    backgroundColor: "{colors.inset}"
  work-card:
    backgroundColor: "{colors.page}"
    rounded: "{rounded.xl}"
    padding: "20px"
  work-card-media:
    backgroundColor: "{colors.inset}"
    height: "176px"
  tag:
    textColor: "{colors.ink-subtle}"
    typography: "{typography.mono-data}"
    rounded: "{rounded.md}"
    padding: "2px 8px"
  status-badge:
    textColor: "{colors.ink-muted}"
    rounded: "{rounded.full}"
    padding: "2px 10px"
  inset-panel:
    backgroundColor: "{colors.inset}"
    rounded: "{rounded.lg}"
    padding: "12px 16px"
---

# Design System: Toh De Kai

## Overview

**Creative North Star: "The Quiet Product Page"**

The portfolio is built to the category standard at Linear and Vercel product-page quality. Nothing is themed. Quality comes from small things done exactly: a tight type ramp with negative tracking, hairline borders, generous but regular section rhythm, and one soft shadow that appears only on hover. The work leads. Name, one line and two buttons come first, then three work cards, then the case studies and the rest.

The system turns down costumes and metaphors on purpose. An earlier race-course world was rejected and fully removed. There are no motifs, gradients, glows, dark mode or decorative colour. Colour is greyscale with a single blue, and that blue is used for focus and nothing else. Depth comes from a white page over #fafafa insets and 1px lines, not from chrome.

**Key Characteristics:**
- White page, near-black ink, three grey text steps, two hairline steps.
- Geist Sans for all text. Geist Mono only for dates, tags, stacks and schematic data.
- Radii by role: 6px tags, 8px controls and panels, 12px cards, pill badges.
- Near-flat: one soft shadow (`lift`), shown only on hovered work cards.
- Motion is 150ms colour, border, shadow and small translate transitions, removed under reduced motion.

## Colors

A greyscale palette held at a 4.5:1 minimum, with one blue kept for focus.

### Primary
- **Ink** (#0a0a0a): Headings, primary text, primary button fill, the strong chip in illustrations, and text selection background.
- **Ink Hover** (#383838): Primary button hover fill only.

### Neutral
- **Page** (#ffffff): The ground under everything, and the fill for cards and secondary buttons.
- **Inset** (#fafafa): Recessed areas: work-card illustration wells, the Result panel, the client pipeline strip, the contact block, secondary-button hover and the kind pill.
- **Ink Muted** (#4d4d4d): Body copy, descriptions and the lead line.
- **Ink Subtle** (#737373): Metadata such as dates, org lines, nav links, tags, footer and struck-through text.
- **Hairline** (#eaeaea): Every border, divider and section rule.
- **Hairline Strong** (#d4d4d4): Hover border on cards and secondary buttons, link underline at rest, illustration connectors.

### Tertiary (functional only)
- **Focus Blue** (#0068d6): The 2px `:focus-visible` outline at 2px offset. Not used for links, fills or text.
- **Status Live** (#16a34a): The 6px dot on a "Current" status badge. Shipped work uses an Ink Subtle dot.

### Named Rules
**The One Blue Rule.** Blue appears only as the focus ring. Links stay ink with a grey underline that darkens to ink on hover. If blue shows up anywhere else, it's drift.

**The Hairline Rule.** Every border, divider and section separator is 1px Hairline. On hover it steps up to Hairline Strong and goes no darker, except for the ink-filled strong chip.

## Typography

**Sans Font:** Geist Sans (system-ui, sans-serif fallback), used for everything you read. It is neutral and engineered, and gets its character from negative tracking at large sizes.
**Mono Font:** Geist Mono (ui-monospace fallback), used only for dates, periods, tags, tech stacks, years and the schematic illustrations.

### Hierarchy
- **Display** (600, 3.75rem desktop / 3rem mobile, line-height 1, -0.04em): The name in the hero. Used once per page.
- **Headline** (600, 1.875rem desktop / 1.5rem mobile, -0.03em): Section titles and "Let's talk".
- **Title** (600, 1.25rem, -0.02em): Case-study titles.
- **Card Title** (600, 1rem, leading-snug, -0.01em): Work-card and client-card titles.
- **Lead** (400, 1.25rem desktop / 1.125rem mobile, leading 1.625, max 36rem): The hero pitch line.
- **Body** (400, 1rem, leading 1.625, max 65ch): All running copy, in Ink Muted.
- **Label** (500, 0.875rem): Buttons, sub-heads like "What I built" and "Result", and the header name (600).
- **Mono Data** (400, 0.75rem): Dates, periods, tags, stack lines.
- **Mono Micro** (400, 11px): Illustration chips and pipeline strips only.

### Named Rules
**The Mono Means Data Rule.** Mono marks facts that are machine-like: dates, tags, stacks and schematics. Never use it for headings, labels or prose.

## Layout

One centred column, 67.5rem (1080px) max, with 24px side gutters at every width. Running text is capped at 65ch. Sections stack vertically, separated by a full-width Hairline top border, with 80px vertical padding on mobile and 96px from `sm` (640px) up. A section header (headline plus optional description) sits 40px above its content.

Grids use Tailwind breakpoints: work cards and client cards go to three columns at `md` (768px) with 16px gaps. Case studies use a 14rem meta column plus the prose column at `md`. Experience rows use 11rem / 16rem / 1fr. About uses 1fr plus an 18rem sidebar. The hero starts 64px from the top on mobile and 96px on desktop, and the work cards sit 64px below the buttons.

The header is sticky, 56px tall, on an 80% white background with `backdrop-blur-md` and a hairline bottom border. Anchors scroll with a 5rem offset.

## Elevation & Depth

Surfaces are flat. Layering is tonal: Page over Inset, separated by hairlines. There is one shadow, and it only appears on hover.

**Shadow Vocabulary**
- **lift** (`0 1px 2px rgb(0 0 0 / 0.04), 0 8px 24px -12px rgb(0 0 0 / 0.12)`): Hovered work cards only.

**The Earned Shadow Rule.** Nothing has a shadow at rest. A shadow means "this card opens something", so it belongs only to hover on a linked card.

## Shapes

Corner radius depends on role, not on one uniform value: 6px for tags and illustration chips, 8px for buttons, the Result panel, pipeline strips and the illustration table, 12px for cards and the contact block, and fully round for status badges, the kind pill, dots and illustration bars. Borders are always 1px. Cards clip their media well with `overflow-hidden`, so the inset well keeps the card's 12px top corners.

## Components

### Buttons
Compact and solid, at product-UI scale rather than marketing scale.
- **Primary:** Ink fill, Page text, 40px tall, 16px horizontal padding, 8px radius, 14px/500 label with an optional 16px icon at 8px gap. On hover the fill goes to Ink Hover.
- **Secondary:** Page fill, 1px Hairline border, Ink text, same size. On hover the border goes to Hairline Strong and the fill to Inset.
- Focus uses the global Focus Blue outline. Both transition colours over 150ms.

### Work Card (Signature Component)
The hero's three entry points into the case studies. Each is a full-height link: 12px radius, Hairline border, Page fill. A 176px Inset well (hairline bottom) holds a code-drawn schematic illustration. Below it is a 20px body with an org/period row (14px Ink Subtle, mono period), the card title, and a "Read more" line with an arrow pinned to the bottom. On hover the border goes to Hairline Strong, `lift` appears, "Read more" goes from Muted to Ink, and the arrow moves 2px right.

### Schematic Illustrations
Small diagrams built in markup, not images: 11px mono chips (6px radius, Hairline on Page, or the strong chip in Ink with Page text) joined by 1px Hairline Strong connectors, or a mini table with rounded bars. They show the shape of a system and carry no figures.

### Case Study Entry
A two-column article: org, mono period and status badge on the left; title, context, "What I built" list (4px Ink Subtle dots), an optional Result panel (Inset, Hairline, 8px radius, 12px/16px padding) and mono tags on the right. Entries are separated by hairlines with 48px vertical padding.

### Chips and Badges
- **Tag:** Mono Data, Ink Subtle, 1px Hairline, 6px radius, 2px/8px padding.
- **Status badge:** Pill, Hairline, 12px/500 Ink Muted text, with a 6px dot in Status Live (current) or Ink Subtle (shipped).
- **Kind pill:** Pill on Inset, no border, 12px/500 Ink Subtle.

### Client Card
A static card: 12px radius, Hairline, 20px padding, no hover lift. It holds a title (with an external arrow if linked), a kind pill, a mono pipeline strip on Inset, a Problem / What I built definition list and a mono stack footer.

### Navigation
A sticky 56px header with the name on the left (14px/600). On the right are section links (hidden below `md`) and Résumé, in 14px Ink Subtle that goes to Ink on hover, 24px apart.

### Links
Inline text links are 500 Ink with a 1px Hairline Strong underline at a 4px offset; the underline darkens to Ink on hover. List links (experience orgs, client titles) show only an underline on hover.

### Contact Block
An Inset panel with a 12px radius and Hairline border, 32px padding (40px from `sm`). It holds a headline, a body line and the primary plus secondary buttons, and lays out in a row at `md`.

## Do's and Don'ts

### Do:
- **Do** keep every colour on the ten tokens above; Tailwind maps them from CSS custom properties in `globals.css`.
- **Do** use 1px Hairline (#eaeaea) for every border and step to Hairline Strong (#d4d4d4) on hover.
- **Do** keep display and section headings at weight 600 with negative tracking (-0.04em display, -0.03em headline, -0.02em title, -0.01em card title).
- **Do** use Geist Mono only for dates, tags, stacks and schematic data.
- **Do** keep transitions at 150ms on colour, border, shadow and transform, with none under `prefers-reduced-motion`.
- **Do** draw work illustrations in markup from tokens, as schematics with no numbers or claims.

### Don't:
- **Don't** use Focus Blue (#0068d6) for links, fills, icons or emphasis; it is the focus ring only.
- **Don't** add shadows at rest or anywhere except the hovered work card's `lift`.
- **Don't** introduce themes, metaphors, motifs, gradients, glows or decorative colour; the race-course world was rejected for exactly this.
- **Don't** add eyebrow or kicker labels above headings; sections open with their headline.
- **Don't** use one radius everywhere; follow the role mapping of 6px / 8px / 12px / pill.
- **Don't** go below Ink Subtle (#737373) for text on white; lighter greys fail contrast.

## Additions (character pass)

- **Signal accent:** `--color-signal` #ea580c for fills (status dot, illustration highlights) and `--color-signal-ink` #c2410c for text on white (AA). It is the only colour; it marks live or active things and nothing decorative. Focus blue stays focus-only.
- **Column rails:** the page column carries hairline rails (`Frame` in `ui.tsx`, md+), with a 13px plus mark where each section rule meets a rail. The intro has a faint 48px grid fading out radially. The hero work cards sit flush in a divided three-column strip, not floating cards.
- **Living illustrations:** on hover or keyboard focus, each work illustration runs once in the signal colour with a 90–120ms stagger (pipeline connectors fill, judge bars grow and the best row lights, checkout steps fill). Transitions only, disabled under reduced motion.
- **Optional assets:** `public/static/images/logo.(svg|png)` shows a 24px mark before the name in the header. It is picked up at build time (`src/lib/assets.ts`) and renders nothing when absent.
- **Company logos:** `OrgLogo` puts each employer's mark in a hairline tile (36px in Experience and case studies, 20px in the Earlier list and on the work cards). It reads `public/static/logos/<slug>.(svg|png|webp)`; the slugs are on each role in `experience.ts` and each case study in `work.ts`. If the file is missing, the tile shows the org's initial, so the layout stays the same either way.

## Dark scheme and page grid (supersedes the light palette above)

The site is now white on black. Tokens in `globals.css`: page #0a0a0a, inset #111111, ink #ededed, muted #a1a1a1, subtle #8a8a8a, hairline #222222 / strong #3a3a3a, focus blue #3291ff, signal #f97316 (fills) with #fb923c for text and a 12% wash for highlighted rows. The primary button is the inverse (light fill, dark text, #cfcfcf hover).

- **Page grid:** `GridBackground` draws a fixed 48px grid behind the whole page at 4.5% white. A second copy at 20% white is masked to a 260px circle that follows the mouse (rAF-throttled CSS variables), so lines light up around the cursor and fade out when the pointer leaves. Touch and coarse pointers get the static grid only. Content sits above it in a `relative z-10` wrapper; opaque surfaces (cards, panels) cover the grid on purpose.

## Original palette (supersedes the neutral dark values above)

The dark scheme uses the base colours from the first version of the site: cream `#fdf0d5` on warm black `#030101`, muted text `#a39b8a`, borders `#2a2520` / `#524e45`. The single accent is orange `#f97316`; orange text and links use `#fb923c` so they stay readable on black. The grid lines are faint cream and turn a soft orange around the cursor.

## Intro portrait

`Portrait.tsx` draws De Kai from the waist up in the same flat shapes as Dee, the logo mascot: cream face, dark textured hair (choppy fringe, faded temples, longer at the back), pale orange hoodie with signal-orange drawstrings. The hair is `--portrait-hair` rather than true black so it stays visible on the black page. From `md` up the figure is cropped by the intro's bottom rule; on phones it sits above the name at 112px. The eyes share Dee's blink and the head tilts on hover, both off under reduced motion.
