# Laneforge website

The marketing site at [laneforge.dev](https://laneforge.dev): Astro (static output) with React islands, TypeScript strict, Tailwind CSS v4 and the desktop app's design tokens in `src/design/`, hosted on Cloudflare Workers static assets with a small language-redirect Worker on `/`.

## Essentials

- Use `pnpm`; never npm or yarn.
- Build with the official [Astro docs](https://docs.astro.build/) and Astro best practices: read the relevant guide or recipe before adding a feature, use built-in APIs (`astro:i18n`, `astro:assets`, content collections, …) over custom code, and follow the documented file layout. Name the guide in the plan; if you deviate, say why.
- Keep documentation, code, slugs and file names in English. User-facing copy lives in `src/i18n/` dictionaries, never inline in pages; English is the default locale. See [i18n](docs/agents/i18n.md).
- Before editing, present a plan and wait for explicit approval, including for small fixes and follow-ups.
- Prefix every external shell command with `rtk`; shell builtins are exempt.
- Commit or push only when the user asks.
- Use terse output for every response: answer first, omit filler and repetition, and keep every technical fact needed to act. Expand only when the user requests detail. This applies until the user says `normal mode`.
- Design and architecture mirror the desktop app (`laneforge-dev/laneforge`, `desktop/ui`): app shell, primitives, composites and motion are copied from there. Read [UI design](docs/agents/ui-design.md) before changing them.
- Never run `wrangler deploy` locally; the `deploy` job in `.github/workflows/ci.yml` deploys on push to `main` once all checks pass.

## Verification

Run checks relevant to the changed area after each change. Before a requested commit or push, run the full matrix:

- Type and Astro check: `rtk pnpm check`
- Lint (import boundaries, no raw controls, no inline copy): `rtk pnpm lint`
- Build: `rtk pnpm build` and `rtk pnpm build-storybook`
- Unit and Storybook tests with axe: `rtk pnpm test` (requires `rtk pnpm test:e2e:install` once)
- E2E smoke and axe tests in light and dark: `rtk pnpm test:e2e`
- Storybook: `rtk pnpm storybook` (http://localhost:6006)
- Dev server: `rtk pnpm dev` (http://localhost:4321)
- Production preview on the Workers runtime: `rtk pnpm build && rtk pnpm wrangler dev` (http://localhost:8787)

## Detailed guidance

- [Workflow and Git](docs/agents/workflow.md)
- [Tooling and skills](docs/agents/tooling.md)
- [UI design](docs/agents/ui-design.md)
- [Hosting](docs/agents/hosting.md)
- [i18n](docs/agents/i18n.md)

## Agent skills

### Issue tracker

Specs and tickets live in GitHub Issues for `laneforge-dev/laneforge-website`. See [issue tracker guidance](docs/agents/issue-tracker.md).

### Triage labels

Use the standard Matt Pocock triage roles. See [triage labels](docs/agents/triage-labels.md).

### Domain docs

Use the single-context glossary and ADR layout. See [domain documentation](docs/agents/domain.md).
