import type { ResponseCache } from "../cache";
import { loadReleases, releasesApiUrl } from "./github";
import { renderReleases } from "./render";

const memory = new Map<string, Response>();

const memoryCache: ResponseCache = {
  match: async (request) => memory.get(request.url)?.clone(),
  put: async (request, response) => {
    memory.set(request.url, response);
  },
};

export async function renderReleasesForDev(lang: string): Promise<string | undefined> {
  const releases = await loadReleases({ url: releasesApiUrl, fetch: (input, init) => fetch(input, init), cache: memoryCache, now: Date.now() });
  return releases ? renderReleases(releases, lang) : undefined;
}
