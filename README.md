<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/assets/laneforge-logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="docs/assets/laneforge-logo-light.svg">
    <img src="docs/assets/laneforge-logo-light.svg" alt="Laneforge" width="620">
  </picture>
</p>

<p align="center"><strong>The open-source website for Laneforge.</strong></p>

<p align="center">
  <a href="https://github.com/laneforge-dev/laneforge-website/actions/workflows/ci.yml"><img src="https://github.com/laneforge-dev/laneforge-website/actions/workflows/ci.yml/badge.svg" alt="CI"></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-Apache--2.0-blue.svg" alt="Apache-2.0 license"></a>
  <a href="https://laneforge.dev"><img src="https://img.shields.io/badge/website-laneforge.dev-3b82f6.svg" alt="Laneforge website"></a>
</p>

<p align="center">
  <a href="https://laneforge.dev">Live website</a> ·
  <a href="#development">Development</a> ·
  <a href="#deployment">Deployment</a> ·
  <a href="#contributing">Contributing</a> ·
  <a href="#license">License</a>
</p>

This repository contains [laneforge.dev](https://laneforge.dev), the public website for Laneforge. It is an Astro static site with React islands, styled with Tailwind CSS v4 and the desktop app's design tokens in `src/design/`, deployed as Cloudflare Workers static assets. Its layout, components and motion mirror the desktop app.

User-facing copy lives in `src/i18n/`. English is the default locale; Astro's i18n routing keeps the site ready for additional languages.

## Stack

| Layer | Technology |
|---|---|
| Framework | Astro with React islands |
| UI | Radix primitives and lucide icons, as in the desktop app |
| Styling | Tailwind CSS v4 and design tokens in `src/design/` |
| Language | TypeScript, strict mode |
| Components | Storybook |
| Tests | Vitest, Storybook tests with axe, and Playwright with axe |
| Hosting | Cloudflare Workers static assets |

## Development

Requires Node.js 24.15 or later and pnpm.

```bash
pnpm install
pnpm dev
```

The development server runs on [http://localhost:4321](http://localhost:4321).

| Script | Purpose |
|---|---|
| `pnpm dev` | Start the Astro development server |
| `pnpm build` | Build the static site into `dist/` |
| `pnpm preview` | Preview the production build |
| `pnpm check` | Run Astro and TypeScript diagnostics |
| `pnpm lint` | Lint import boundaries, raw controls and inline copy |
| `pnpm storybook` | Start Storybook on port 6006 |
| `pnpm build-storybook` | Build Storybook into `storybook-static/` |
| `pnpm test` | Run unit, Worker and Storybook tests |
| `pnpm test:e2e` | Run Playwright smoke and accessibility tests |
| `pnpm wrangler dev` | Preview the Workers runtime locally |

Install Playwright's browser once with `pnpm test:e2e:install`.

## Deployment

Pushes to `main` deploy through [the CI workflow](.github/workflows/ci.yml) after all checks pass. Local development never deploys the site.

Cloudflare credentials belong in GitHub Actions secrets, never in the repository.

## Repository layout

| Path | Contents |
|---|---|
| `src/pages/` | Astro routes that compose features |
| `src/layouts/` | The page shell |
| `src/features/` | One folder per page (`overview`, `howItWorks`, `local`, `install`, `releases`, `docs`, `notFound`); features never import each other |
| `src/components/` | `ui/` primitives, `motion/`, `shell/` (topbar, sidebar, navigation), `settings/`, `lanes/` and shared composites |
| `src/lib/` | Theme, motion, site links and utilities |
| `src/i18n/` | `t()` and `messages.en.json` |
| `src/design/` | Tokens, fonts and brand assets copied from the desktop app |
| `src/styles/` | App and site styles |
| `src/assets/` | Product screenshots |
| `.storybook/` | Storybook config; the sidebar mirrors the site |
| `eslint/` | Import-boundary lint rule |
| `worker/` | Worker: language redirect, live releases and project documents from GitHub |
| `tests/` | Playwright smoke and axe tests |

## Laneforge repositories

| Repository | Purpose |
|---|---|
| [`laneforge`](https://github.com/laneforge-dev/laneforge) | Desktop app, local host, CLI, and agent integrations |
| **[`laneforge-website`](https://github.com/laneforge-dev/laneforge-website)** | Product website |

## Contributing

Issues and focused pull requests are welcome. Read the main [contribution guide](https://github.com/laneforge-dev/laneforge/blob/main/CONTRIBUTING.md) and the scoped [repository guidance](AGENTS.md). Use pnpm; RTK is not required for contributors.

For security vulnerabilities, follow the private reporting instructions in the main [security policy](https://github.com/laneforge-dev/laneforge/blob/main/SECURITY.md).

## License

This repository is licensed under [Apache-2.0](LICENSE).
