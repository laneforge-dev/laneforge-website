import { defineConfig, devices } from "@playwright/test";

const port = 4322;
const releasesPort = 4323;

export default defineConfig({
  testDir: "tests/e2e",
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: {
    baseURL: `http://localhost:${port}`,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
  webServer: [
    {
      command: `node tests/e2e/fixtures/releases-server.mjs ${releasesPort}`,
      port: releasesPort,
      reuseExistingServer: !process.env.CI,
    },
    {
      command: `pnpm build && pnpm wrangler dev --port ${port} --var RELEASES_API_URL:http://localhost:${releasesPort}/releases --var DOCUMENTS_BASE_URL:http://localhost:${releasesPort}/docs/`,
      port,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
  ],
});
