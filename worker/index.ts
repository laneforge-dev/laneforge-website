import { defaultLang, languages } from "../src/i18n/ui";
import { preferredLang } from "./language";

interface Env {
  ASSETS: { fetch(request: Request): Promise<Response> };
}

interface Options {
  languages: readonly string[];
  defaultLang: string;
}

const vary = "Accept-Language, Cookie";

export function createHandler({ languages, defaultLang }: Options) {
  return {
    async fetch(request: Request, env: Env): Promise<Response> {
      const url = new URL(request.url);
      const isHome = url.pathname === "/" && (request.method === "GET" || request.method === "HEAD");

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
