# UI Design

This file holds the design rules for the website. The website looks and is built like the desktop app in `laneforge-dev/laneforge` (`desktop/ui`); when a rule leaves room, match the app's code.

## Colour roles

Use colours by role, never by hue:

| Role | Tokens | Use for |
|---|---|---|
| Accent | `--accent`, `--accent-soft`, `--accent-ink`, `--on-accent`, `--focus-ring` | Focus, selection, and the one thing waiting for the user or to act on. |
| Warn | `--warn`, `--warn-soft`, `--on-warn` | Errors, conflicts and destructive actions. |
| Good | `--good`, `--good-soft` | Healthy, running and successful states. |
| Info | `--info` | Neutral information and links that are not the main action. |
| Neutrals | `--bg`, `--surface`, `--surface-raised`, `--surface-soft`, `--text`, `--muted`, `--faint`, `--line`, `--line-strong` | Everything else. |

- `*-soft` tokens are for backgrounds and washes behind the role colour; `on-*` tokens are for text on a solid fill.
- Keep the accent scarce: if everything is orange, nothing stands out.
- Never signal state by colour alone; pair it with text, an icon or a shape.

## Surfaces and depth

- No glows, glossy effects, neon or decorative gradients.
- Depth comes from surface steps (`--bg` → `--surface` → `--surface-raised`) and 1px `--line` borders. `--shadow` is for floating overlays only (menus, dialogs, popovers).
- Radii are tight: `--r-sm`, `--r-md`, `--r-lg`. Spacing uses the `--space-*` scale.
- Use tokens (or their Tailwind names from `src/design/css/tailwind.css`) for colours, radii, spacing, shadows and font stacks. Never hard-code a hex value, pixel radius or font family in a component.

## Typography

- `--font-ui` for interface and body text. `--font-code` for paths, IDs, commands, costs, numbers that line up, and code.
- Users can change both fonts (`data-ui-font`, `data-code-font`), so always go through the variables, never a family name.
- Syntax highlighting uses the `--syntax-*` tokens.

## Light, dark and palettes

- Every colour is `light-dark()`. Set `color-scheme` and `data-resolved-theme` on `<html>`; a product may limit itself to one mode, but its components must still work in both.
- Palettes (`data-palette`) restyle every token. A screen must stay legible and keep its colour roles in all palettes, so never assume the default Laneforge values.
- Brand assets in `src/design/brand/` are dark only for now.

## Motion

- Use the app's motion tokens (`--motion-fast` 120 ms, `--motion-base` 180 ms, `--motion-slow` 260 ms, `--motion-ease`) from `src/styles/motion.css` and `src/lib/motion/`. Never a one-off duration or easing.
- Page content rises in on load and scroll: mark a unit with `data-reveal`; `revealOnScroll()` staggers units entering together by `motionStagger`, at most `maxStaggeredItems`.
- Page changes cross-fade through cross-document view transitions; the topbar and sidebar keep their place.
- Respect `prefers-reduced-motion`; `css/base.css` turns off all transitions and animations under it, and the reveal and view transitions skip themselves. Never override that.

## Layout, focus and keyboard

- Follow the Apple Human Interface Guidelines foundations for layout, typography, focus and keyboard navigation.
- Keep the `:focus-visible` ring from `css/base.css` (2px `--focus-ring`). Never remove an outline without an equal replacement.
- Every action works with the keyboard, in a sensible tab order. Dialogs trap focus and close on Escape.
- Interactive targets have a consistent height across a row (36px controls by default).

## Content

- Placeholders must not resemble real values (no fake paths, names, keys or amounts that could be mistaken for data).

## Agent skills

- Use `apple-design` for every screen or page, review and design decision, when installed.
- Use `frontend-design` for component implementation, when installed.

## Design tokens

- Tokens, palettes, fonts and brand assets live in `src/design/` and are owned by this repository. Add or change a colour, radius or font there as a token, never as a one-off value in a component.
- The site supports light and dark modes, follows the system on first visit, and persists an explicit choice in `localStorage`.
- Use tokens through Tailwind (`bg-bg`, `bg-raised`, `text-text`, `text-muted-foreground`, `border-divider`, `font-mono` for `--font-code`, …) or `var(--…)`.
- `src/styles/site.css` overrides the app-shell rules of the design's `base.css` (document scroll, selectable text). Keep those overrides.

## Pages and components

- Components are React and render to static HTML. Hydrate one (`client:*`) only when it needs state: the shell, tabs and copy buttons do.
- The page shell is the app's two-pane layout: `SiteTopbar` across the top with the page title (the page's `h1`) and subtitle, `SiteSidebar` on the left (it collapses on desktop and becomes an overlay below 720px), content in `PageBody`.
- Every sidebar item is its own route, like a page in the app: Overview, How it works, Local by design, Install, Releases, Contributing guide, Privacy. Only Contact leaves the site. Add a page in `components/shell/navigation.ts` (`sitePages`, `pageTitles`, `navGroups`), a route in `src/pages/` and a folder in `features/`.
- Pages reuse the app's page patterns: the Home lane list (Overview), the tasks board plus one section per step with a real app screenshot that opens in a dialog (How it works), and settings sections with rows (Local by design, Install, Releases). Contributing guide and Privacy render the repository's Markdown like the release notes, with a GitHub icon action to the source file. Demo data is illustrative and labelled as such.
- Layers follow the app: `components/ui` primitives, `components/motion`, composites in `components/`, one folder per page in `features/`. Features never import each other; shared layers never import features. `pnpm lint` enforces this.
- Prefer a component copied from the app (`KpiStrip`, `Callout`, `EmptyState`, `QuietCard`, `UnderlineTabs`, …) over a new one. Icons are lucide with `strokeWidth={1.8}`.
- Every component has a Storybook story; the Storybook sidebar mirrors the site (Site → pages and shell, Building blocks → foundations, primitives, motion, components).
- Images: SVG for brand assets; use `astro:assets` for raster images.
- Every page sets a title through `Base.astro` and keeps one `h1`.
- All copy, including alt text and ARIA labels, comes from `src/i18n/` (see `i18n.md`).

## Layout

- Layouts must work from 360px wide upward with no horizontal scroll.
