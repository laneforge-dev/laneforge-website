# Hosting

- Cloudflare Workers with static assets. `wrangler.jsonc` serves `./dist`, maps the custom domain `laneforge.dev` and runs `worker/index.ts` only for `/` (`assets.run_worker_first: ["/"]`). Every other path is served from the assets without invoking the Worker.
- The Worker redirects `/` to the visitor's language (see [i18n](i18n.md)); with one language it only adds `Vary: Accept-Language, Cookie`.
- `workers_dev` and preview URLs are off, so the custom domain is the only public URL.
- Unknown paths serve `dist/404.html` (`not_found_handling: "404-page"`).
- Astro builds `file` format with `trailingSlash: "never"`, so `/de` maps to `dist/de.html`.

## Deploys

- The `deploy` job in `.github/workflows/ci.yml` runs on every push to `main`, only after the `check` job (check, guidelines, build, unit and E2E tests) passes. A failing check blocks the deploy.
- It runs `wrangler deploy` with the repository secrets `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`, in the GitHub environment `production`.
- Never deploy from a local machine. To check the production behaviour locally, run `rtk pnpm build && rtk pnpm wrangler dev`.
