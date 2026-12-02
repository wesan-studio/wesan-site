# Wesan site design (identity v3)

Wesan is a monochrome parent. The company itself carries no colour; every product brings its own single accent, so the portfolio reads as one family on one ground. Every Wesan product site (levios.co first) uses the same system and adds only its accent and its own imagery.

## Shared with every Wesan product site

- **Type:** Inter Tight 400 to 700 for everything, sentence case, tight tracking on headings (`.h-display`, `.h-1`, `.h-2`). JetBrains Mono only for numbers, dates, status pills and small labels.
- **Shape:** 6px radius (`--r`) for buttons, inputs and switches; 12px (`--r-lg`) for panels and cards; status pills are full round.
- **Lines:** hairlines (`--rule`, `--rule-strong`) instead of shadows.
- **Nav:** one sticky hairline bar, 64px: mark and name, text links, actions on the right (search here; sign in and the product action on a product site).
- **Footer:** mark, one line about the company, link columns, then a bottom line with the copyright and the `auto / light / dark` switch.
- **Buttons:** 42px, Inter Tight 550. Solid uses the site's accent (ink on wesan.co), outline is a hairline. Press moves 1px, the arrow slides 3px.

## Themes

Both modes are first-class. The default follows the OS; the footer switch stores an override in `localStorage` and sets `data-theme` on `<html>`.

The ground and the ink come from the satin W: petrol and ivory in the dark, a cool paper and petrol ink in the light.

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#f1f3f2` | `#091113` | page ground |
| `--paper-2` | `#e7ebea` | `#0d181b` | band (games, closing) |
| `--paper-3` | `#fafbfa` | `#132125` | panel, card |
| `--ink` | `#0b1a1d` | `#f6f1e6` | text, solid button |
| `--ink-2` / `--ink-3` | `#2b3b3e` / `#556467` | `#cfcabd` / `#959b98` | body / secondary |
| `--satin` (home) | petrol satin | champagne satin | the mark, a finished step, a measured result |
| `--accent` | ink | ink | wesan.co has no colour of its own |

There are no inverted bands.

## The blade

The W is cut from blades: a 17.7 degree slant, the top left and bottom right corners rounded, the other two sharp. Every page is built from that one form (`--slant`, `app/blade.css`): the portfolio, the weeks, the measurements, the steps, a product's opening, a release's picture. A picture inside a blade is straightened again. Satin marks only what is done or proven; it is never a decoration on its own.

## Product colour

`lib/portfolio.ts` holds each product's accent, taken from the product's own app (`wesan/design-system`): Levios `#2b4bff`, Dante `#fa403f`, Empire Inc. `#22c55e`, Block Forge `#7b9fee`. A tile sets it as `--p`: a blade's ground, its share of a week, the hover edge of a game tile, the letter mark when there is no icon. A product without a brand colour stays in ink.

## Imagery

The home hero is the portfolio as blades. Each blade is a film of its product, drawn from the product's own interface parts rather than recorded: 1440 x 800, eight seconds, silent, ending on the frame it starts with. The open blade takes its width from the film, so nothing in it is cut; the scene is laid out on a 1200 x 800 set and shot from a step back (`--shot` in `video/kit.css`). A closed blade is the product's colour lit like its film, the icon at the foot and the name running up the blade's axis; pointing at it, tabbing to it or tapping it opens it, at every width (one line, five to a line under 1000px, a scrolling line on a phone). A scene lives in `video/scenes/<slug>.html`; `bun run films [slug]` takes fonts, icons and artwork from the product repositories next to this one and writes `public/blades/<slug>.mp4` and its first frame as `<slug>.webp`. Focus products show their real screens. The weekly work is drawn from `content/activity.json`, written by `bun run activity` on the machine that has the repositories; run it before a release. Measurements live in `lib/measured.ts`, each with the file it comes from. A release about a product carries that product's blade (`lib/news.ts`), one about the company carries the mark. The 1-bit dither scenes remain only for the parked Industries page.

## Inner pages

`app/_components/page-head.tsx` holds the four things an inner page is made of: the opening (`PageHead`, the one `h1`), a `Section`, `Terms` and a `Table`. A page adds a figure only when it has one of its own: a product's blade or the mark. Labels that come in capitals from content are put in sentence case by `lib/text.ts`.

## Motion

Nothing starts hidden. The hero's blades rise once, in order; a blade gives its room to the next on a 520ms ease-out, and only the open blade's film plays (`blade-film.tsx`: never off screen, the first frame alone under reduced motion or data saving); the light on the closing W follows the pointer on a spring (`satin-mark.tsx`). The measurement tabs are Smooth Tab from `@wesanjs/interactive`. UI transitions stay under 300ms, nothing moves under reduced motion.
