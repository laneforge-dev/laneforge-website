import { describe, expect, it } from "vitest";
import { createHandler } from "../index";

const shell =
  '<html><body><h1>Privacy</h1><section data-document-fallback class="x"><div><a href="https://github.com/laneforge-dev/laneforge/blob/main/PRIVACY.md">GitHub</a></div></section></body></html>';

const privacy = "# Privacy\n\nLaneforge has **no** telemetry.\n\n## Data stored locally\n\nSee [SECURITY.md](SECURITY.md).\n\n```bash\nrm -rf ~/.laneforge\n```\n";

class MemoryCache {
  entries = new Map<string, Response>();
  async match(request: Request) {
    return this.entries.get(request.url)?.clone();
  }
  async put(request: Request, response: Response) {
    this.entries.set(request.url, response.clone());
  }
}

function setup({ github = async (): Promise<Response> => new Response(privacy) } = {}) {
  let now = Date.UTC(2026, 11, 4);
  const calls: string[] = [];
  const cache = new MemoryCache();
  const handler = createHandler({
    languages: ["en", "de"],
    defaultLang: "en",
    cache: () => cache,
    now: () => now,
    fetch: async (input: RequestInfo | URL) => {
      calls.push(String(input));
      return github();
    },
  });
  const env = { ASSETS: { fetch: async () => new Response(shell, { headers: { "Content-Type": "text/html" } }) } };
  const get = async (path: string) => {
    const response = await handler.fetch(new Request(`https://laneforge.dev${path}`), env);
    return { response, html: await response.text() };
  };
  return { get, calls, advance: (ms: number) => (now += ms) };
}

describe("document pages", () => {
  it("renders the markdown from the repository in place of the fallback", async () => {
    const { get, calls } = setup();
    const { response, html } = await get("/privacy");
    expect(response.status).toBe(200);
    expect(calls).toEqual(["https://raw.githubusercontent.com/laneforge-dev/laneforge/main/PRIVACY.md"]);
    expect(html).not.toContain("data-document-fallback");
    expect(html.match(/>Privacy</g)).toHaveLength(1);
    expect(html).toContain("Laneforge has <strong>no</strong> telemetry.");
    expect(html).toContain("<h2>Data stored locally</h2>");
    expect(html).toContain('href="https://github.com/laneforge-dev/laneforge/blob/main/SECURITY.md"');
    expect(html).toContain('data-copy-command="rm -rf ~/.laneforge"');
  });

  it("loads the contributing guide for its own path", async () => {
    const { get, calls } = setup();
    await get("/contributing");
    expect(calls).toEqual(["https://raw.githubusercontent.com/laneforge-dev/laneforge/main/CONTRIBUTING.md"]);
  });

  it("fetches each document once per hour", async () => {
    const { get, calls, advance } = setup();
    await get("/privacy");
    advance(59 * 60_000);
    await get("/privacy");
    expect(calls).toHaveLength(1);
    advance(2 * 60_000);
    await get("/privacy");
    expect(calls).toHaveLength(2);
  });

  it("keeps the GitHub link when GitHub fails and nothing is cached", async () => {
    const { get } = setup({ github: async () => new Response("missing", { status: 404 }) });
    const { html } = await get("/privacy");
    expect(html).toContain("data-document-fallback");
    expect(html).toContain('href="https://github.com/laneforge-dev/laneforge/blob/main/PRIVACY.md"');
  });

  it("leaves other paths and unknown locales to the static assets", async () => {
    const { get, calls } = setup();
    await get("/fr/privacy");
    await get("/install");
    expect(calls).toHaveLength(0);
  });
});
