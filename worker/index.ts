import { defaultLang, languages } from "../src/i18n/ui";
import { preferredLang } from "./language";
import { loadReleases, releasesApiUrl, type Fetcher, type ReleasesCache } from "./releases/github";
import { injectReleases, renderReleases } from "./releases/render";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RELEASES_API_URL?: string;
}

interface Options {
  languages: readonly string[];
  defaultLang: string;
  fetch?: Fetcher;
  cache?: () => ReleasesCache;
  now?: () => number;
}

const vary = "Accept-Language, Cookie";

function defaultCache(): ReleasesCache {
  return (globalThis as unknown as { caches: { default: ReleasesCache } }).caches.default;
}

function releasesLang(pathname: string, languages: readonly string[], defaultLang: string): string | undefined {
  if (pathname === "/releases") return defaultLang;
  const lang = /^\/([^/]+)\/releases$/.exec(pathname)?.[1];
  return lang && lang !== defaultLang && languages.includes(lang) ? lang : undefined;
}

export function createHandler({
  languages,
  defaultLang,
  fetch = (input, init) => globalThis.fetch(input, init),
  cache = defaultCache,
  now = Date.now,
}: Options) {
  async function releasesPage(request: Request, env: Env, lang: string): Promise<Response> {
    const shell = await env.ASSETS.fetch(request);
    if (!shell.ok) return shell;
    const releases = await loadReleases({
      url: env.RELEASES_API_URL || releasesApiUrl,
      fetch,
      cache: cache(),
      now: now(),
    });
    if (!releases) return shell;
    const html = injectReleases(await shell.text(), renderReleases(releases, lang));
    const headers = new Headers(shell.headers);
    headers.delete("Content-Length");
    headers.delete("ETag");
    headers.set("Cache-Control", "public, max-age=0, must-revalidate");
    return new Response(html, { status: shell.status, headers });
  }

  return {
    async fetch(request: Request, env: Env): Promise<Response> {
      const url = new URL(request.url);
      const isRead = request.method === "GET" || request.method === "HEAD";
      const isHome = url.pathname === "/" && isRead;

      const pageLang = isRead ? releasesLang(url.pathname, languages, defaultLang) : undefined;
      if (pageLang) return releasesPage(request, env, pageLang);

      if (isHome) {
        const lang = preferredLang(request, languages, defaultLang);
        if (lang !== defaultLang) {
          return new Response(null, {
            status: 302,
            headers: {
              Location: `/${lang}${url.search}`,
              Vary: vary,
              "Cache-Control": "private, no-store",
            },
          });
        }
      }

      const response = await env.ASSETS.fetch(request);
      if (!isHome) return response;
      const localized = new Response(response.body, response);
      localized.headers.append("Vary", vary);
      return localized;
    },
  };
}

export default createHandler({ languages: Object.keys(languages), defaultLang });
