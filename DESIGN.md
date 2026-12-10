# Wesan site design (identity v4: the Instagram set)

wesan.co carries the look of the Wesan Instagram set: a near-black ground, warm ivory ink, graded photographic textures behind each opening, an inset hairline frame with mono labels in its corners, and headlines that end on a period in the product's colour. Every Wesan product site uses the same system and adds only its accent and its own imagery.

## Shared with every Wesan product site

- **Type:** Inter Tight for everything, sentence case. Headlines are 700 with tight tracking (`.h-display` and the page opening at -0.055em and line height 0.95, `.h-1` -0.05em, `.h-2` -0.04em). Ledes are 500 at -0.015em, body 400 at -0.01em. JetBrains Mono, uppercase, letter spacing 0.14em, is the label voice (`.lbl`): corner labels, the nav, footer headings, dates and meta lines.
- **The period:** a headline ends on a period coloured `--p` (the product's accent) or, on Wesan's own pages, `--dot` (`#22c55e`, the colour the Instagram profile ends on). `app/_components/dot.tsx` colours a period that is already there and adds one, hidden from screen readers, after a title that ends on a letter or a figure.
- **Shape:** 6px radius (`--r`) for buttons, inputs and switches; 12px (`--r-lg`) for panels; status pills are full round.
- **Lines:** hairlines (`--rule`, `--rule-strong`, `--frame-line` `rgba(184,189,194,0.42)`) instead of shadows on flat surfaces. Shadows belong only to things that float: product screens and the blade on a product page (`--card-shadow`).
- **Nav:** one sticky bar, 64px: the W and `WESAN` in mono, mono links, search on the right.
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

The light theme is the same composition printed on paper: each texture has a `-paper` version, inverted and held to low contrast, the light leak multiplies a warm tone instead of screening a light one, and headlines lose their shadow.

## The post

`app/_components/post.tsx` and `app/post.css` build one composition of the set. It is full bleed and holds:

- **Ground:** a graded texture (`--tex`, `--tex-paper`), cover, with a veil that deepens toward the foot so the words hold. Where the texture has a live engine, the texture is its poster (see Live grounds).
- **Leak:** two blurred radials in the top left corner at 0.42 opacity, screened on dark, multiplied on paper. It stands still: the live ground is the one thing that moves.
- **Grain:** an SVG noise layer at 0.1, overlay.
- **Frame:** a 1px hairline inset `clamp(8px, 2.2vw, 28px)` from the edges.
- **Labels:** top left `N° 05 · About` (the page's number and name from `lib/posts.ts`; only `N° 05` where a back link already names the section), top right a value when there is a real one (the founding year on the hero), bottom left the `W WESAN` lockup with the bio line `Practical AI · Useful software` on the right (dropped under 360px). The lockup row appears once per page, on the hero or the opening; a later post on the same page has no foot. Labels are decoration and hidden from assistive technology; the name on the left gives way before the value on the right.

Content inside a post keeps `--gutter` from the frame line, not only from the screen edge; on a phone the gutter is 16px and the frame sits 8px in. A screen or a blade may run out over the frame to the screen edge, the way a card runs off a post.

Every inner page opens on a post (`PageHead`): the label row, the `h1` low in the frame, a hairline, the lede, the actions, and a figure beside it when the page has one (a product's blade or the satin W). On the home page the hero, the manifesto, the studio rail and the closing letter are posts; the products, the weeks, the measurements, the progress and the newsroom stand on the flat ground with their headline alone. Mono labels over headlines are rationed to one in three sections: the hero's `N° 01 · Wesan`, the manifesto's and the letter's own labels from content, nothing over the flat sections.

## Live grounds

Three textures have a live engine from `@wesanjs/interactive` (Kokonut UI, MIT), copied as source into `app/_components/live/` with the author header kept and the markup rewritten without Tailwind:

| Texture | Engine | Where | Settings |
|---|---|---|---|
| contours | Topo Background, 2D canvas | home manifesto, About, Trust | interval 0.07, speed 0.6, no elevation labels, no cursor |
| dunes, silk | Flow Field, 2D canvas | home hero (cursor parts the streams), Divisions, Reports, Software and its product pages, Press | density 0.6 to 0.8, speed 0.5 to 0.6 |
| water | Caustics Background, WebGL 2 | Careers, Calendar | no cursor; floor is the ground colour |

Smoke, ink, clouds-moon and metal stay still. `app/_components/live-ground.tsx` is the one driver:

- **Poster first.** The static AVIF paints first and stays as the fallback; the canvas fades in over 700ms ease-out once the engine has drawn, and the texture fades to `keep` (0.3 under topo for its glow, 0.55 under the flow streams, 0 under caustics).
- **One at a time.** Every live ground reports how much of the screen it fills; the largest share above a fifth wins, its engine is fetched (dynamic import, 3 to 4KB gzipped each) and mounted, and the previous one is unmounted. Off screen nothing draws; a hidden tab pauses the engine; device pixel ratio is capped at 2 (1.5 for caustics).
- **Not at all** under reduced motion, data saving, or under 641px wide: there the texture is the background.
- **Interaction** only on the home hero, where the cursor parts the flow streams; links and buttons keep their clicks.
- **Colour** is the ink at low strength, so the lines print dark on paper in the light theme; caustics reads the ground and a faint light from `post.css`.

## Textures

Sources are `assets/textures/*.jpg` from the set (smoke, contours, dunes, silk, ink, clouds-moon, water, metal). `bun run textures` grades them as the set does (grayscale, the set's exposure per texture, contrast 1.18, a blur, a vignette) and writes `public/textures/<name>.avif|webp` and `<name>-paper.avif|webp` at 1600 x 1000. Grain is CSS, not baked in. A texture is 1 to 14KB as AVIF. `lib/posts.ts` gives each page its texture so that neighbours never share one, the way the grid alternates.

## Product colour

`lib/portfolio.ts` holds each product's accent, taken from the product's own app: Levios `#2b4bff`, Dante `#fa403f`, Empire Inc. `#22c55e`, Block Forge `#7b9fee`, and the rest. A product sets it as `--p`: its period, a blade's ground, its share of a week, the shadow of a game card. A product without a brand colour stays in ink.

## Imagery

- **Screens:** real product screens float as tilted cards with a hairline border and a deep soft shadow: a desktop capture at -1.5 degrees, phones alternating -2.5 and 2 degrees.
- **The blade:** the W is cut from blades, a 17.7 degree slant with the top left and bottom right corners rounded (`--slant`, `app/blade.css`). The home hero is the portfolio as blades. Each blade is a film of its product drawn from its own interface parts: 1440 x 800, eight seconds, silent, looping on its first frame. The open blade takes its width from the film; a closed blade is the product's colour with the icon at the foot and the name along the slant; pointing, tabbing or tapping opens it (one line, five to a line under 1000px, a scrolling line on a phone). Scenes live in `video/scenes/<slug>.html`; `bun run films [slug]` writes `public/blades/<slug>.mp4` and its first frame as `.webp`. Focus products show their real screens.
- **Data:** the weekly work is drawn from `content/activity.json` (`bun run activity` before a release); measurements live in `lib/measured.ts`, each with the file it comes from. Satin marks only what is done or proven.

## Inner pages

`app/_components/page-head.tsx` holds what an inner page is made of: the opening (`PageHead`, the one `h1`), a `Section` (its `h2` ends on the period), `Terms` and a `Table`. Long reading pages (research) stay on the flat ground. Labels that come in capitals from content are put in sentence case by `lib/text.ts`, except in the mono label voice, which is uppercase by design.

## Motion

Every movement has a reason, an easing and a duration:

- **Blades** rise once on load, in order, 700ms `cubic-bezier(0.16, 1, 0.3, 1)` with 40ms between them: the portfolio arriving. A blade hands its room to the next on 420ms `--ease` (`cubic-bezier(0.23, 1, 0.32, 1)`): a large surface, so drawer length rather than UI feedback. Only the open blade's film plays.
- **Live grounds** fade in over 700ms ease-out, then drift at the engines' own idle rate (about 30 frames a second); the hero's streams follow the cursor.
- **Press:** buttons scale to 0.97 in 160ms `--ease`; hover changes colour in 150 to 180ms `ease`, behind `(hover: hover) and (pointer: fine)` where it moves anything.
- **The closing W:** its light follows the pointer on a spring.
- **Under reduced motion** nothing moves: no live ground, no blade entrance, films show their first frame.
