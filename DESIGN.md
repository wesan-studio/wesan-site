# Wesan site design (identity v2)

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

| Token | Light | Dark | Role |
|---|---|---|---|
| `--paper` | `#f3f4f6` | `#0b0c0e` | page ground |
| `--paper-2` | `#eaecef` | `#111317` | band (games) |
| `--paper-3` | `#fbfbfc` | `#171a1f` | panel, card |
| `--ink` | `#0c0d10` | `#f1f2f4` | text, solid button |
| `--ink-2` / `--ink-3` | `#2f333a` / `#5a6069` | `#c3c7cd` / `#8c919a` | body / secondary |
| `--accent` | ink | ink | wesan.co has no colour of its own |

Dark is graphite, never pure black. There are no inverted bands.

## Product colour

`lib/portfolio.ts` holds each product's accent, taken from the product's own app (`wesan/design-system`): Levios `#2b4bff`, Dante `#fa403f`, Friday `#4d9375`, Empire Inc. `#22c55e`, Block Forge `#7b9fee`. A tile sets it as `--p`: the left edge of a catalogue row, the wash on a focus panel, the hover edge of a game tile, the letter mark when there is no icon. A product without a brand colour stays in ink.

## Imagery

Product icons (`public/products`, 256px) and store links are the main pictures: the home hero is the product index, the catalogue is one row per product, games are a store shelf. The 1-bit dither scenes (`dither-shader.ts`) remain as the still picture for news and detail pages, in the theme's ink.

## Motion

GSAP in `motion.tsx`: the hero settles in, content below the fold rises once. Ease-out `cubic-bezier(0.2, 0.7, 0.3, 1)`, UI transitions at or under 300ms, nothing for reduced motion.
