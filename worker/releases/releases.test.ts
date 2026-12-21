import { describe, expect, it } from "vitest";
import { createHandler } from "../index";

const shell =
  '<html><body><h1>Releases</h1><section data-releases-fallback class="x"><div><p>See <a href="https://github.com/laneforge-dev/laneforge/releases">GitHub</a></p></div></section></body></html>';

const releases = [
  {
    tag_name: "v0.1.0-alpha.1",
    name: "v0.1.0-alpha.1",
    html_url: "https://github.com/laneforge-dev/laneforge/releases/tag/v0.1.0-alpha.1",
    published_at: "2026-11-20T10:00:00Z",
    draft: false,
    prerelease: true,
    body: "First **alpha**.",
  },
  {
    tag_name: "v0.2.0",
    name: "v0.2.0",
    html_url: "https://github.com/laneforge-dev/laneforge/releases/tag/v0.2.0",
    published_at: "2026-12-02T10:00:00Z",
    draft: false,
    prerelease: false,
    body: "Stable.",
  },
  {
    tag_name: "v0.3.0",
    name: "v0.3.0",
    html_url: "https://github.com/laneforge-dev/laneforge/releases/tag/untagged-1",
    published_at: null,
    draft: true,
    prerelease: false,
    body: "Secret draft.",
  },
];

class MemoryCache {
  entries = new Map<string, Response>();
  async match(request: Request) {
    return this.entries.get(request.url)?.clone();
  }
  async put(request: Request, response: Response) {
    this.entries.set(request.url, response.clone());
  }
}

function setup({ github = async (): Promise<Response> => Response.json(releases), start = Date.UTC(2026, 11, 4) } = {}) {
  let now = start;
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
  return { get, calls, advance: (ms: number) => (now += ms), cache };
}

describe("releases page", () => {
  it("lists published releases newest first with date, badge and notes", async () => {
    const { get } = setup();
    const { response, html } = await get("/releases");
    expect(response.status).toBe(200);
    expect(response.headers.get("Content-Type")).toContain("text/html");
    expect(html).not.toContain("data-releases-fallback");
    expect(html).not.toContain("Secret draft");
    expect(html.indexOf("v0.2.0")).toBeLessThan(html.indexOf("v0.1.0-alpha.1"));
    expect(html).toMatch(/<time datetime="2026-12-02T10:00:00Z"[^>]*>December 2, 2026<\/time>/);
    expect(html.match(/Pre-release/g)).toHaveLength(1);
    expect(html).toContain("First <strong>alpha</strong>.");
    expect(html).toContain('href="https://github.com/laneforge-dev/laneforge/releases/tag/v0.2.0"');
  });

  it("fetches the GitHub releases once per hour", async () => {
    const { get, calls, advance } = setup();
    await get("/releases");
    advance(59 * 60_000);
    await get("/releases");
    expect(calls).toEqual(["https://api.github.com/repos/laneforge-dev/laneforge/releases"]);
    advance(2 * 60_000);
    const { html } = await get("/releases");
    expect(calls).toHaveLength(2);
    expect(html).toContain("v0.2.0");
  });

  it("serves the last cached releases when GitHub is unreachable", async () => {
    let online = true;
    const { get, advance } = setup({
      github: async () => {
        if (!online) throw new TypeError("network down");
        return Response.json(releases);
      },
    });
    await get("/releases");
    online = false;
    advance(3 * 60 * 60_000);
    const { response, html } = await get("/releases");
    expect(response.status).toBe(200);
    expect(html).toContain("v0.2.0");
  });

  it("keeps the GitHub link when nothing is cached and GitHub fails", async () => {
    const { get } = setup({ github: async () => new Response("rate limited", { status: 403 }) });
    const { response, html } = await get("/releases");
    expect(response.status).toBe(200);
    expect(html).toContain("data-releases-fallback");
    expect(html).toContain('href="https://github.com/laneforge-dev/laneforge/releases"');
  });

  it("formats dates in the page language and ignores unknown locales", async () => {
    const { get, calls } = setup();
    const { html } = await get("/de/releases");
    expect(html).toMatch(/<time datetime="2026-12-02T10:00:00Z"[^>]*>2\. Dezember 2026<\/time>/);
    const unknown = await get("/fr/releases");
    expect(unknown.html).toContain("data-releases-fallback");
    expect(calls).toHaveLength(1);
  });
});
