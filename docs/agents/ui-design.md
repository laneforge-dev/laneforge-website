# UI Design

The cross-product design rules live in [`GUIDELINES.md` of `laneforge-dev/laneforge-design`](https://github.com/laneforge-dev/laneforge-design/blob/main/GUIDELINES.md): colour roles, no glows, tokens over hard-coded values, typography, light/dark and palettes, motion and reduced motion, Apple HIG, focus and keyboard, placeholders, and the desktop mockups as the visual reference. Read it first. This file holds only the website rules.

## Design package

- Tokens, palettes, fonts and brand assets are a tagged `laneforge-design` snapshot in `src/design/`. Change them upstream, release a tag, then run `rtk sh scripts/sync-design.sh <tag>`; never edit the snapshot directly.
- The site supports light and dark modes, follows the system on first visit, and persists an explicit choice in `localStorage`.
- Use tokens through Tailwind (`bg-background`, `text-muted-foreground`, `border-border`, `text-primary` for the accent, `font-mono` for `--font-code`, …) or `var(--…)`.
- `src/styles/global.css` overrides the app-shell rules of the design's `base.css` (no `overflow: hidden`, selectable text). Keep those overrides.

## Pages and components

- Pages ship static HTML with no client JavaScript by default. Add an island (`client:*`) only with explicit approval, and name the framework in the plan.
- Shared chrome lives in `src/layouts/`; reusable pieces go in `src/components/`.
- Images: SVG for brand assets; use `astro:assets` for raster images.
- Every page sets a title through `Base.astro` and keeps one `h1`.
- All copy, including alt text and ARIA labels, comes from `src/i18n/` (see `i18n.md`).

## Layout

- Layouts must work from 360px wide upward with no horizontal scroll.
