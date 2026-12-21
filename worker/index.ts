import { defaultLang, languages } from "../src/i18n/languages";
import { preferredLang } from "./language";
import type { Fetcher, ResponseCache } from "./cache";
import { documentUrl, documentsBaseUrl, injectDocument, isDocumentId, loadDocument, renderDocument, type DocumentId } from "./docs/documents";
import { loadReleases, releasesApiUrl } from "./releases/github";
import { injectReleases, renderReleases } from "./releases/render";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
  RELEASES_API_URL?: string;
  DOCUMENTS_BASE_URL?: string;
}

interface Options {
  languages: readonly string[];
  defaultLang: string;
  fetch?: Fetcher;
  cache?: () => ResponseCache;
  now?: () => number;
}

const vary = "Accept-Language, Cookie";

function defaultCache(): ResponseCache {
  return (globalThis as unknown as { caches: { default: ResponseCache } }).caches.default;
}

function pageRoute(pathname: string, languages: readonly string[], defaultLang: string): { lang: string; slug: string } | undefined {
  const match = /^(?:\/([^/]+))?\/([^/]+)$/.exec(pathname);
  if (!match) return undefined;
  const [, prefix, slug] = match;
  if (prefix === undefined) return { lang: defaultLang, slug };
  return prefix !== defaultLang && languages.includes(prefix) ? { lang: prefix, slug } : undefined;
}

function rewritten(shell: Response, html: string): Response {
  const headers = new Headers(shell.headers);
  headers.delete("Content-Length");
  headers.delete("ETag");
  headers.set("Cache-Control", "public, max-age=0, must-revalidate");
  return new Response(html, { status: shell.status, headers });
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
    return rewritten(shell, injectReleases(await shell.text(), renderReleases(releases, lang)));
  }

  async function documentPage(request: Request, env: Env, id: DocumentId, lang: string): Promise<Response> {
    const shell = await env.ASSETS.fetch(request);
    if (!shell.ok) return shell;
    const markdown = await loadDocument({
      url: documentUrl(id, env.DOCUMENTS_BASE_URL || documentsBaseUrl),
      fetch,
      cache: cache(),
      now: now(),
    });
    if (!markdown) return shell;
    return rewritten(shell, injectDocument(await shell.text(), renderDocument(markdown, lang)));
  }

  return {
    async fetch(request: Request, env: Env): Promise<Response> {
      const url = new URL(request.url);
      const isRead = request.method === "GET" || request.method === "HEAD";
      const isHome = url.pathname === "/" && isRead;

      const route = isRead ? pageRoute(url.pathname, languages, defaultLang) : undefined;
      if (route?.slug === "releases") return releasesPage(request, env, route.lang);
      if (route && isDocumentId(route.slug)) return documentPage(request, env, route.slug, route.lang);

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
