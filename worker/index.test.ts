import { describe, expect, it } from "vitest";
import { createHandler } from "./index";
import { isBot, negotiate, readCookie } from "./language";

const browser = "Mozilla/5.0 (Macintosh; Intel Mac OS X 15_0) AppleWebKit/605.1.15 Version/18.0 Safari/605.1.15";
const handler = createHandler({ languages: ["en", "de"], defaultLang: "en" });
const env = { ASSETS: { fetch: async () => new Response("home", { status: 200 }) } };

function request(path: string, headers: Record<string, string> = {}, method = "GET") {
  return new Request(`https://laneforge.dev${path}`, { method, headers: { "User-Agent": browser, ...headers } });
}

describe("negotiate", () => {
  it("matches exact tags and primary subtags by quality", () => {
    expect(negotiate("de-DE,de;q=0.9,en;q=0.8", ["en", "de"])).toBe("de");
    expect(negotiate("fr-FR, en;q=0.5, de;q=0.7", ["en", "de"])).toBe("de");
    expect(negotiate("EN-us", ["en", "de"])).toBe("en");
  });

  it("returns undefined without a supported language", () => {
    expect(negotiate("fr, ja;q=0.9", ["en", "de"])).toBeUndefined();
    expect(negotiate("*", ["en", "de"])).toBeUndefined();
    expect(negotiate("de;q=0", ["en", "de"])).toBeUndefined();
    expect(negotiate(null, ["en", "de"])).toBeUndefined();
  });
});

describe("readCookie", () => {
  it("reads one cookie from the header", () => {
    expect(readCookie("a=1; lang=de; b=2", "lang")).toBe("de");
    expect(readCookie("a=1", "lang")).toBeUndefined();
    expect(readCookie("lang=%", "lang")).toBeUndefined();
    expect(readCookie(null, "lang")).toBeUndefined();
  });
});

describe("isBot", () => {
  it("treats crawlers and missing user agents as bots", () => {
    expect(isBot("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)")).toBe(true);
    expect(isBot(null)).toBe(true);
    expect(isBot(browser)).toBe(false);
  });
});

describe("worker", () => {
  it("redirects the home page to the browser language", async () => {
    const response = await handler.fetch(request("/?ref=x", { "Accept-Language": "de-DE,de;q=0.9" }), env);
    expect(response.status).toBe(302);
    expect(response.headers.get("Location")).toBe("/de?ref=x");
    expect(response.headers.get("Vary")).toBe("Accept-Language, Cookie");
  });

  it("serves the default language when it is preferred or nothing matches", async () => {
    for (const header of ["en-US,de;q=0.5", "fr-FR"]) {
      const response = await handler.fetch(request("/", { "Accept-Language": header }), env);
      expect(response.status).toBe(200);
      expect(response.headers.get("Vary")).toContain("Accept-Language");
    }
  });

  it("lets the language cookie override the browser language", async () => {
    const stay = await handler.fetch(request("/", { "Accept-Language": "de", Cookie: "lang=en" }), env);
    expect(stay.status).toBe(200);
    const go = await handler.fetch(request("/", { "Accept-Language": "en", Cookie: "lang=de" }), env);
    expect(go.headers.get("Location")).toBe("/de");
  });

  it("never redirects bots", async () => {
    const response = await handler.fetch(
      request("/", { "Accept-Language": "de", Cookie: "lang=de", "User-Agent": "Googlebot/2.1" }),
      env,
    );
    expect(response.status).toBe(200);
  });

  it("passes other paths and methods straight to the assets", async () => {
    const page = await handler.fetch(request("/de", { "Accept-Language": "de" }), env);
    expect(page.status).toBe(200);
    expect(page.headers.get("Vary")).toBeNull();
    const post = await handler.fetch(request("/", { "Accept-Language": "de" }, "POST"), env);
    expect(post.status).toBe(200);
  });
});
