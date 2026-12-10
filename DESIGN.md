# Wesan site design (identity v5: one drawing, the set's voice)

wesan.co takes the feel of the Wesan Instagram set, not its layout. The page is one continuous drawing on a near-black ground: a live contour map behind everything, two long hairline rails at the frame's inset, full-width hairlines that divide the page with mono labels on them and crop marks where they cross. Over it, the set's voice: giant Inter Tight headlines that end on a period in the product's colour, mono labels with wide tracking, ivory ink, and real product screens floating as tilted cards. The page is not a stack of Instagram tiles: no section sits in a closed box, not every heading is giant, not every screen is tilted. Every Wesan product site uses the same system and adds only its accent and its own imagery.

## Shared with every Wesan product site

- **Type:** Inter Tight for everything, sentence case. Headlines are 700 with tight tracking (`.h-display` and the page opening at -0.055em and line height 0.95, `.h-1` -0.05em, `.h-2` -0.04em). Ledes are 500 at -0.015em, body 400 at -0.01em. JetBrains Mono, uppercase, letter spacing 0.14em, is the label voice (`.lbl`): corner labels, the nav, footer headings, dates and meta lines.
- **The period:** a headline ends on a period coloured `--p` (the product's accent) or, on Wesan's own pages, `--dot` (`#22c55e`, the colour the Instagram profile ends on). `app/_components/dot.tsx` colours a period that is already there and adds one, hidden from screen readers, after a title that ends on a letter or a figure.
- **Shape:** 6px radius (`--r`) for buttons, inputs and switches; 12px (`--r-lg`) for panels; status pills are full round. The grid's own pieces (the nav search, the burger, rules, crop marks) are square.
- **Lines:** hairlines (`--rule`, `--rule-strong`, `--frame-line` `rgba(184,189,194,0.42)`) instead of shadows on flat surfaces. Shadows belong only to things that float: product screens (`--float-shadow`, the set's two shadows scaled: `0 52px 104px rgba(0,0,0,.6), 0 18px 36px rgba(0,0,0,.4)`) and the blades on a product page (`--card-shadow`).
- **Nav:** the top line of the grid, 64px, sticky. No bar: the W and `WESAN`, mono links and the search sit on the ground; the bottom edge is the grid's first hairline, the rails run through it and a crop mark sits on each crossing. The current page is underlined with a hairline. Search and the burger are square hairline boxes. Once the page scrolls under it, a veil of the ground at 62% with a 14px blur keeps it readable.
- **Footer:** the lockup, one line about the company, link columns under mono headings, then the copyright and the `auto / light / dark` switch.
- **Buttons:** 42px, Inter Tight 550. Solid is ink on the ground, outline is a hairline. Press moves 1px, the arrow slides 3px.

## Themes

Dark is the identity and the default: a first visit is dark whatever the OS says. The footer switch stores `light` or `auto` in `localStorage` and sets `data-theme` on `<html>`; `dark` removes both. Under `auto` the page follows the OS.

| Token | Dark (default) | Light (paper) | Role |
|---|---|---|---|
| `--paper` | `#080a0c` | `#f3f1eb` | page ground |
| `--paper-2` / `--paper-3` | `#0d1013` / `#13171b` | `#ebe8e0` / `#f8f7f3` | band, panel |
| `--ink` | `#f3f1eb` | `#080a0c` | text, solid button |
| `--ink-2` / `--ink-3` | `#bfbeba` / `#908f8b` | `#34363a` / `#5c5e61` | body / secondary |
| `--label` | ivory at 0.72 | ink at 0.66 | mono labels |
| `--frame-line` | `rgba(184,189,194,0.42)` | `rgba(8,10,12,0.24)` | the inset frame |
| `--dot` | `#22c55e` | `#16a34a` | Wesan's period |
| `--satin` | champagne satin | petrol satin | the mark, a finished step, a measured result |

The light theme is the same composition printed on paper: each photographic texture has a `-paper` version, inverted and held to low contrast, the engine-drawn ones are drawn in dark ink on paper, the grid's lines darken, the light leak multiplies a warm tone instead of screening a light one, and headlines lose their shadow.

## The drawing grid

Three tokens in `app/post.css` hold it, shared by the nav, the home page and every opening: `--rail` (the set's 36px inset on 1080, `clamp(8px, 2.6vw, 40px)`), `--pad-x` (the content edge beside the rail, the set's 80px margin scaled, centred past 1720px) and `--tick` (the arm of a crop mark, 9px, 6px on a phone).

- **Rails:** two 1px `--frame-line` verticals at `--rail` from each side, the height of the home page and through the nav.
- **Rules:** a section starts on a hairline the full width of the screen (`Rule` in `app/page.tsx`), with its label under it at the content edge: `N° 04 · In review` on the left, `04 / 11` on the right. A crop mark, a small cross in `--ink-3`, sits where the rule crosses each rail.
- **Labels:** JetBrains Mono, uppercase, 0.14em, `clamp(11px, 0.98vw, 15px)`, `--label`. They are decoration and hidden from assistive technology.
- **The lockup row:** `W WESAN` and the bio line `Practical AI · Useful software` sit on a rule at the foot of the hero and at the end of the page.

## The post (inner page openings)

`app/_components/post.tsx` and `app/post.css`. Every inner page opens on a post (`PageHead`): its own texture at full strength (no veil over the picture, only a shade low in it where the words stand), the light leak and grain, the frame drawn as its four corners (crop marks, not a box), the page's number and name top left, the lockup row at the foot. It fills the screen under the nav (min 640px). The headline is giant (`clamp(44px, min(7.2vw, 12.5svh), 128px)`), then a hairline, the lede in Inter Tight 500, and the actions on the right. A product page opens on the product's name at the size of the home page's product sections with the period in its colour, its own line as the mono kicker above, and its real screens floating in the upper right (`floats.tsx`): a desktop capture behind two phones, or three phones fanned. A newsroom release about a product floats two of its screens; other pages carry the satin W in the upper right.

## The home page

One ground, top to bottom (`app/page.tsx`, `app/home.css`):

1. **Hero:** `Practical AI. / Useful software.` at `clamp(46px, min(10.6vw, 19svh), 196px)`, the third line of the title as the mono kicker, the lede and the two actions as mono links, the lockup row at the foot.
2. **The focus products** (Meltir, Levios AI, Dante): each a section, the name giant with its accent period, its line as the kicker, the description, mono links to its page and stores, and its real screens laid three ways so they do not read as one template: Meltir a desk capture with two phones tilted, Levios three phones fanned on the left of the words, Dante three phones upright in a row over the name.
3. **The quote:** the manifesto in Inter Tight 700 at up to 64px under two slanted marks, its label on a short line.
4. **Portfolio:** an index, one hairline row per product: the number and status in mono, the name large with its period, its tagline and platforms; pointing at a row brings its screen up beside it, tilted.
5. **Work, Measured:** the heading at section size (`clamp(42px, 6.2vw, 104px)`), the chart and the tabs straight on the ground, their labels in mono.
6. **Progress, Newsroom:** heading on the left (sticky on desktop), a ledger on the right: mono date, the words at up to 30px, a satin mark on what is done.
7. **The letter:** the founder's words large, the satin W beside them, the closing lockup row.

Between the hero and the first product, a **proof row** (`PROOF` in `app/page.tsx`): the last measured result of each case in `lib/measured.ts` in big mono numerals with its accent period, the product and what was measured in a label above, what it was before below. Its section is the panel the hero opens into. Between Dante and the quote, the **statement band**.

### Craft

- **The panel opening.** As the proof section scrolls up it widens from the middle to the full page (`clip-path: inset(0 32%)` to `inset(0)`), a near-solid band of the ground over the contours. Scroll-driven (`animation-timeline: view()`, range `entry 0%` to `entry 90%`); full width where that is not supported and under reduced motion. Once on the page, not more.
- **Line reveals** (`app/_components/reveal.tsx`) on the big headings only: the hero title, the product names and the section titles. Each word sits in its own clip; a line rises 0.6em into place with an opacity fade, 720ms on `--ease`, each line 70ms after the one above. The hero plays from CSS on load. The others are held down only when script runs, motion is allowed and the heading is still below the screen when the page loads; the observer's root reaches far above the screen, so a fast scroll past a heading still releases it. Without script or under reduced motion the headings are plain and visible.
- **Tonal shifts,** three and no more: the proof panel (the ground almost solid), Measured (the contours lit, a soft ivory light screened over them) and the statement band (ink and ground swapped).
- **The statement band:** the hero's two lines in Inter Tight 700 at up to 152px, running sideways with the focus products' screens between them, small and tilted. Ivory with the paper contour drawing on the dark theme, dark with the dark drawing on paper. 70 seconds a loop; it stops on hover and under reduced motion. Decoration, hidden from assistive technology (the words are the hero's).
- **One action:** the hero's solid button ("Explore our products") is the site's one primary action. It stands in the nav as the only solid button (square, ink on the ground), and on the home page in a slim bar along the foot of the screen that comes up once the hero has gone and goes down when the footer arrives (desktop only, `app/_components/action-bar.tsx`).
- **Editorial spreads:** an inner section with a heading and a lede sets the heading on the left and the lede in a narrow column on the right under a hairline (`Section` in `page-head.tsx`); on the home page, Progress sets its focus line under its heading the same way.

## Live grounds

The contour map is the site's signature. Three textures have a live engine from `@wesanjs/interactive` (Kokonut UI, MIT), copied as source into `app/_components/live/` with the author header kept:

| Texture | Engine | Where | Settings |
|---|---|---|---|
| contours | Topo Background, 2D canvas | the whole home page (fixed behind it), About, Trust | interval 0.07, speed 0.6, no labels, no cursor |
| dunes, silk | Flow Field, 2D canvas | Divisions, Reports, Software and its product pages, Press | density 0.6 to 0.8, speed 0.5 to 0.6 |
| water | Caustics Background, WebGL 2 | Careers, Calendar | no cursor; floor is the ground colour |

- **No photograph under a live engine.** The engines draw the light and shade themselves (`live/relief.ts`): the height field each one already computes gives every grid point a brightness from its height and from a light low in the upper left, so a ridge has a lit side and a shadow side. The grid is drawn on a small canvas and scaled up with smoothing: about 0.04ms of shading and 0.03ms of drawing a frame at 1440 x 900, against 0.45ms the topo engine already spends sampling its terrain. The topo lines are firmer than before (minor 0.26 at 0.9px, index 0.52 at 1.3px) because they carry the drawing alone. The flow engine shades its ground on a second canvas under the streams, redrawn every 120ms.
- **The poster is a frame of the engine.** `bun run posters` renders the first frame of each engine, relief and lines, at 1600 x 1000 (`public/textures/contours|dunes|silk[-paper].avif|webp`), so the fallback and the live ground are the same drawing. Run it after changing an engine's look.
- **Poster first, one at a time, not at all** under reduced motion, data saving or under 641px wide: `live-ground.tsx` as before. The poster paints first; once the engine has drawn, its canvas fades in over 700ms and the poster fades out. The largest live ground above a fifth of the screen runs; on the home page that is the fixed ground.
- **Colour** is the ink, so the map prints dark on paper in the light theme.

## Textures

Smoke, ink, clouds-moon, water and metal are photographs from the set (`assets/textures/*.jpg`), graded by `bun run textures` (grayscale, the set's exposure, contrast 1.18, a blur, a vignette) into `public/textures/<name>[-paper].avif|webp`. Contours, dunes and silk come from their engines (`bun run posters`). `lib/posts.ts` gives each inner page its texture. The home page uses contours only.

## Product colour

`lib/portfolio.ts` holds each product's accent, taken from the product's own app: Levios `#2b4bff`, Dante `#fa403f`, Empire Inc. `#22c55e`, Block Forge `#7b9fee`, and the rest. A product sets it as `--p`: its period, a blade's ground, its share of a week, the shadow of a game card. A product without a brand colour stays in ink.

## Imagery

- **Screens:** real product screens float as cards with a hairline border, a radius of `clamp(14px, 1.9vw, 28px)` (the set's 30px on 1080) and `--float-shadow` (`floats.tsx`: x, y and height in percent of the floats box, a tilt). Tilt where the composition wants movement (Meltir, Levios), stand them upright where a row reads better (Dante). Under 860px the screens stand above the words.
- **The blade:** the W cut from blades (`app/blade.css`) stays on product pages as the row of other products at the foot, and on the newsroom list. It is no longer in any hero.
- **Data:** the weekly work is drawn from `content/activity.json` (`bun run activity` before a release); measurements live in `lib/measured.ts`, each with the file it comes from. Satin marks only what is done or proven.

## Inner pages

`app/_components/page-head.tsx` holds what an inner page is made of: the opening (`PageHead`, the one `h1`), a `Section` (its `h2` ends on the period), `Terms` and a `Table`. Long reading pages (research) stay on the flat ground. Labels that come in capitals from content are put in sentence case by `lib/text.ts`, except in the mono label voice, which is uppercase by design.

## Motion

Every movement has a reason, an easing and a duration:

- **Index rows:** pointing at a portfolio row slides the name 12px and brings the screen up, tilting it 4 degrees, 320ms `--ease`.
- **Blades** rise once on load, in order, 700ms `cubic-bezier(0.16, 1, 0.3, 1)` with 40ms between them: the portfolio arriving. A blade hands its room to the next on 420ms `--ease` (`cubic-bezier(0.23, 1, 0.32, 1)`): a large surface, so drawer length rather than UI feedback. Only the open blade's film plays.
- **Live grounds** fade in over 700ms ease-out, then drift at the engines' own idle rate (about 30 frames a second).
- **Press:** buttons scale to 0.97 in 160ms `--ease`; hover changes colour in 150 to 180ms `ease`, behind `(hover: hover) and (pointer: fine)` where it moves anything.
- **The closing W:** its light follows the pointer on a spring.
- **Under reduced motion** nothing moves: no live ground, no blade entrance, films show their first frame.
