# Wesan site design (identity v5: one drawing, three voices, one story)

wesan.co takes the feel of the Wesan Instagram set, not its layout. The page is one continuous drawing on a near-black ground: a live contour map behind everything, two long hairline rails at the frame's inset, full-width hairlines that divide the page with crop marks where they cross. Over it, three voices with clear jobs: Archivo carries the strong display moments with the stance of the W, Inter Tight states the facts, JetBrains Mono counts. Real product screens float as tilted cards. The home page is told as one scrolled story, not a stack of sections: one giant moment, then everything a size down. Every Wesan product site uses the same system and adds only its accent and its own imagery.

## Shared with every Wesan product site

- **Type, three voices:**
  - **Archivo, the strong voice** (`--font-strong`, OFL, Omnibus-Type; the variable files subset to Latin in `app/fonts/archivo/` with `OFL.txt`, loaded by `next/font/local`; width 62 to 125, weight 100 to 900): the hero headline and the big chapter and product headings, chosen for the stance of the W mark. Width and weight step down with the hierarchy. The hero is the one wide and heavy moment, width 125 and weight 800 at -0.03em, so two short lines hold the whole measure with the W's breadth (width 112 on a phone, where 125 would break the lines). The product names are 112 and 750, still wide but a size down, `clamp(44px, 5vw, 86px)`. Chapter titles are 100 and 700 at up to 66px. The statement band repeats the hero's lines, so it takes the hero's 125 and 800. A word may lean at the W's angle (`.slant`): Archivo's italic, drawn at 10 degrees, leant a further 7.7 so the angle is the mark's 17.7 and echoes the wordmark. Twice on the home page, no more: `*Useful*` in the hero and `What we are *building*`.
  - **Inter Tight, the fact:** body, UI, ledes, smaller headings (the index names, Now's part headings) and the reading passages: the manifesto at 500, up to 52px, -0.03em, and the founder's letter at 500, up to 42px. Archivo at 400 was tried on the manifesto and read the same but looser; keeping the display voice for the big moments keeps it strong. Headlines elsewhere on the site are Inter Tight 700 with tight tracking (`.h-display` and the page opening at -0.055em and line height 0.95, `.h-1` -0.05em, `.h-2` -0.04em). Ledes are 500 at -0.015em, body 400 at -0.01em. Links in the body are Inter Tight 550 with a hairline under them (`.tlink` on the home page).
  - **JetBrains Mono, the count:** numbers (the proof figures, the commit count, dates, response times, a frame's `01/03`) and the few labels that are real: the nav, footer headings, the hero kicker, the lockup row. Not every hairline carries a label any more.
- **The period:** a headline ends on a period coloured `--p` (the product's accent) or, on Wesan's own pages, `--dot` (`#22c55e`, the colour the Instagram profile ends on). `app/_components/dot.tsx` colours a period that is already there and adds one, hidden from screen readers, after a title that ends on a letter or a figure.
- **Shape:** 6px radius (`--r`) for buttons, inputs and switches; 12px (`--r-lg`) for panels; status pills are full round. The grid's own pieces (the nav search, the burger, rules, crop marks) are square.
- **Lines:** hairlines (`--rule`, `--rule-strong`, `--frame-line` `rgba(184,189,194,0.42)`) instead of shadows on flat surfaces. Shadows belong only to things that float: product screens (`--float-shadow`, the set's two shadows scaled: `0 52px 104px rgba(0,0,0,.6), 0 18px 36px rgba(0,0,0,.4)`) and the blades on a product page (`--card-shadow`).
- **Nav:** the top line of the grid, 64px, sticky. No bar: the wordmark (the W and ESAN in Archivo leant at the mark's 17.7 degrees, `public/brand/wesan-wordmark.svg`, drawn in the ink as a mask so it follows the theme, 20px high), mono links and the search sit on the ground; the bottom edge is the grid's first hairline, the rails run through it and a crop mark sits on each crossing. The current page is underlined with a hairline. Search and the burger are square hairline boxes. Once the page scrolls under it, a veil of the ground at 62% with a 14px blur keeps it readable.
- **Footer:** the wordmark at 24px, one line about the company, link columns under mono headings, then the copyright and the `auto / light / dark` switch.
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
- **Rules:** a chapter starts on a hairline the full width of the screen (`Rule` in `app/page.tsx`). A crop mark, a small cross in `--ink-3`, sits where the rule crosses each rail; on the home page the thread lights the left one in `--ink` as it passes. Rules carry no labels on the home page.
- **Labels:** JetBrains Mono, uppercase, 0.14em, `clamp(11px, 0.98vw, 15px)`, `--label` (`.lbl`): the nav, footer headings, an opening's corners, the hero kicker, the lockup row. Decoration, hidden from assistive technology.
- **The lockup row:** `W WESAN` and the bio line `Practical AI · Useful software` sit on a rule at the foot of every opening and at the end of the home page.

## The post (inner page openings)

`app/_components/post.tsx` and `app/post.css`. Every inner page opens on a post (`PageHead`): its own texture at full strength (no veil over the picture, only a shade low in it where the words stand), the light leak and grain, the frame drawn as its four corners (crop marks, not a box), the page's number and name top left, the lockup row at the foot. It fills the screen under the nav (min 640px). The headline is giant (`clamp(44px, min(7.2vw, 12.5svh), 128px)`), then a hairline, the lede in Inter Tight 500, and the actions on the right. A product page opens on the product's name at the opening's giant size with the period in its colour, its own line as the mono kicker above, and its real screens floating in the upper right (`floats.tsx`): a desktop capture behind two phones, or three phones fanned. A newsroom release about a product floats two of its screens; other pages carry the satin W in the upper right.

## The home page

One story on one ground, in six chapters (`app/page.tsx`, `app/home.css`, the motion in `app/_components/story.tsx`):

1. **Hero, joined by its proof.** `Practical AI. / *Useful* software.` in Archivo 125/800 is the page's one giant moment: it rests at `clamp(40px, min(6vw, 11svh), 112px)` and starts 1.4 times that (`--hero-s`) on a wide screen. The third line of the title is the mono kicker, then the lede. The proof row stands under it inside the hero: the last measured result of each case in `lib/measured.ts` whose feature is in the shipped app (the Levios reel waits until video is in the app, and is marked planned on its page) in mono numerals with the product's period, the product (a link to its page, where the case is drawn) and what was measured above, what it was before below. On a phone the hero also carries the one action, since the nav hides it.
2. **The products,** Meltir, Levios AI, Dante, as one sequence of frames. Each frame: its real screens on three depth layers (the back the widest picture, a desk capture where there is one), its name in Archivo 112/750 at the one product size (`clamp(44px, 5vw, 86px)`) with its accent period, its line from the product collection, its page and store links, and `01/03` in mono. On a wide screen with motion the frames run sideways in one pinned row, screens leading; elsewhere they stand in a column. The other products follow as a quiet index under `What we are *building*`: one hairline row each, number in mono, name at up to 38px with its period, tagline, status and platforms; pointing at a row brings its screen up beside it, tilted.
3. **The statement band:** the hero's two lines in Archivo 125/800 at up to 108px, running sideways with the focus products' screens between them. Ink and ground swapped: ivory with the paper contour drawing on the dark theme, dark with the dark drawing on paper. Decoration, hidden from assistive technology.
4. **The manifesto** in Inter Tight 500 at up to 52px, under two slanted marks, its words lit one by one by the scroll. The ground is quiet under it: a veil of the ground in CSS, and the live lines lowered to a quarter.
5. **Now:** `Where we are` and the focus line as a spread, then one compact index of what used to be three sections: half a year of work (the weekly chart at 120 to 180px high, the commit count in mono, the services answering), then the progress steps (satin on what is done) beside the three newsroom releases. Each part links out: the monthly note, the newsroom. A veil of the ground sits under the reading.
6. **The letter:** the founder's words in Inter Tight 500, the satin W beside them, `Read the mission`, then the story's one action as a solid button, and the closing lockup row.

### Flow

- **One action.** "Explore our products" is the site's one primary action: the nav's only solid button on a wide screen and the button at the end of the story; on a phone, where the nav has no room for it, it stands in the hero. There is no sticky action bar: the story ends on the action, so a bar following the reader would say it a third time.
- **The thread:** one bright line down the left rail draws itself with the scroll, its head (a 5px dot with a soft glow) held at 62% of the screen, so the page reads as one drawing being made. Each chapter's left crop mark lights as the head passes it. Only with the story; never under reduced motion.
- **The ground calms as the reading starts:** the live contour lines go from full strength to 0.55 while the hero settles and drift at 0.35 of their speed (`live/drive.ts`), fall to 0.25 under the manifesto and come back to 0.4 for Now and the letter.
- **Tonal shifts,** two: the statement band (ink and ground swapped) and the quiet ground under the manifesto.
- **Editorial spreads:** an inner section with a heading and a lede sets the heading on the left and the lede in a narrow column on the right under a hairline (`Section` in `page-head.tsx`); on the home page, Now sets its focus line the same way.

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

Every movement has a reason, an easing and a duration. Motion moves transform, opacity and the ground's canvas only.

### The home story (GSAP 3.15 and ScrollTrigger, `app/_components/story.tsx`)

`gsap.matchMedia` sets three modes: **full** (`min-width: 861px` and motion allowed), **lite** (`max-width: 860px` and motion allowed) and **none** (reduced motion: nothing runs, the page is static and whole). The hero's first frame is drawn by CSS under `html.js` (set before paint in `layout.tsx`), so the first paint and the first frame of the scrub are the same picture; without script nothing is held back. `matchMedia.revert` kills every trigger on unmount. No smooth-scroll library: the scrub lag below gives the softness, and native scroll keeps touch and keyboard as they are.

| Piece | Mode | Trigger | Values | Easing, timing |
|---|---|---|---|---|
| Hero | full | pinned from the top of the page for 55% of a screen | title scale 1.4 to 1 (from its left baseline), the kicker rises with it; proof figures y 48px to 0, opacity 0 to 1, 80ms stagger from 30% in; ground opacity 1 to 0.55; drift 1 to 0.35 | `power2.inOut`, proof `power3.out`; scrub 0.6s |
| Products | full | pinned under the nav for 70% of the track's sideways distance; each frame is a whole screen wide, self-contained (its screens, then its words), clipped to itself, a hairline between frames | track x 0 to minus its overflow; each screen x from (depth - 1) x 13vw to its negative as its frame crosses the screen (at most 6vw, inside the frame's clip, so a screen never sits beside another product's name); a 1px progress line scaleX 0 to 1; at rest it snaps to the nearest frame, centred | `none` (the hand sets the pace); scrub 0.8s, layers scrub true; snap 0.25 to 0.6s `power2.inOut` after 0.1s, not projected by speed |
| Products | lite | each frame crossing the screen | screens y (depth - 1) x 56px to its negative | `none`, scrub true |
| Band | full, lite | while on screen | runs 50% of its width in 70s; scroll pushes it up to 13 times faster in the scroll's direction and turns it back on an upward scroll, then it eases to its idle pace; a fine pointer stops it | push 0.18s `power1.out`, settle 1.2s `power2.out`, stop 0.4s, resume 0.6s `power2.out` |
| Manifesto | full, lite | the text from 80% to 45% of the screen | each word opacity 0.2 to 1, in order | `none`, scrub 0.4s |
| Ground | full, lite | the manifesto entering, then leaving | opacity 0.55 to 0.25, then 0.25 to 0.4 | `none`, scrub true |
| Thread | full, lite | the whole page | line scaleY and head y to 62% of the screen; crop marks light | follows the scroll |

Measured on the production build at 1440 x 900 (headless Chromium): 60 frames a second through the pinned products, no frame over 16.8ms. GSAP and ScrollTrigger add about 46 KB gzipped to the home page; the tab component and the `motion` package it needed went with the old Measured section.

### Elsewhere

- **The hero title** paints with the first frame: no load animation and no hidden state; only the scroll scales it.
- **Index rows:** pointing at a portfolio row slides the name 12px and brings the screen up, tilting it 4 degrees, 320ms `--ease`.
- **Blades** rise once on load, in order, 700ms `cubic-bezier(0.16, 1, 0.3, 1)` with 40ms between them: the portfolio arriving. A blade hands its room to the next on 420ms `--ease` (`cubic-bezier(0.23, 1, 0.32, 1)`): a large surface, so drawer length rather than UI feedback. Only the open blade's film plays.
- **Live grounds** fade in over 700ms ease-out, then drift at the engines' own idle rate (about 30 frames a second).
- **Press:** buttons scale to 0.97 in 160ms `--ease`; hover changes colour in 150 to 180ms `ease`, behind `(hover: hover) and (pointer: fine)` where it moves anything.
- **The closing W:** its light follows the pointer on a spring.
- **Under reduced motion** nothing moves: no story, no live ground, no blade entrance, films show their first frame.
