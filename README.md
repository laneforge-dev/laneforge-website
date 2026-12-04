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

This repository contains [laneforge.dev](https://laneforge.dev), the public website for Laneforge. It is an Astro static site styled with Tailwind CSS v4 and a tagged [`laneforge-design`](https://github.com/laneforge-dev/laneforge-design) snapshot, deployed as Cloudflare Workers static assets.

User-facing copy lives in `src/i18n/`. English is the default locale; Astro's i18n routing keeps the site ready for additional languages.

## Stack

| Layer | Technology |
|---|---|
| Framework | Astro |
| Styling | Tailwind CSS v4 and vendored `laneforge-design` |
| Language | TypeScript, strict mode |
| Tests | Vitest and Playwright |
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
| `pnpm check:guidelines` | Check the shared Laneforge design guidelines |
| `pnpm check:design` | Verify the pinned design package is current |
| `pnpm test` | Run unit tests |
| `pnpm test:e2e` | Run Playwright smoke tests |
| `pnpm wrangler dev` | Preview the Workers runtime locally |

Install Playwright's browser once with `pnpm test:e2e:install`.

Design releases are synced explicitly with `sh scripts/sync-design.sh <tag>`; the current tag is recorded in `src/design/VERSION`.

## Deployment

Pushes to `main` deploy through [the CI workflow](.github/workflows/ci.yml) after all checks pass. Local development never deploys the site.

Cloudflare credentials belong in GitHub Actions secrets, never in the repository.

## Repository layout

| Path | Contents |
|---|---|
| `src/pages/` | Astro routes |
| `src/components/` | Shared site components |
| `src/i18n/` | User-facing copy and locale helpers |
| `src/assets/` | Product screenshots |
| `src/styles/` | Site-level styles |
| `worker/` | Language redirect Worker |
| `tests/` | Browser smoke tests |

## Laneforge repositories

| Repository | Purpose |
|---|---|
| [`laneforge`](https://github.com/laneforge-dev/laneforge) | Desktop app, local host, CLI, and agent integrations |
| **[`laneforge-website`](https://github.com/laneforge-dev/laneforge-website)** | Product website |
| [`laneforge-design`](https://github.com/laneforge-dev/laneforge-design) | Shared tokens, fonts, brand assets, and design checks |

## Contributing

Issues and focused pull requests are welcome. Read the main [contribution guide](https://github.com/laneforge-dev/laneforge/blob/main/CONTRIBUTING.md) and the scoped [repository guidance](AGENTS.md). Use pnpm; RTK is not required for contributors.

For security vulnerabilities, follow the private reporting instructions in the main [security policy](https://github.com/laneforge-dev/laneforge/blob/main/SECURITY.md).

## License

This repository is licensed under [Apache-2.0](LICENSE).
