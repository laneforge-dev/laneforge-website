import { loadCached, type Fetcher, type ResponseCache } from "../cache";
import type { Release } from "./render";

export const releasesApiUrl = "https://api.github.com/repos/laneforge-dev/laneforge/releases";

interface LoadOptions {
  url: string;
  fetch: Fetcher;
  cache: ResponseCache;
  now: number;
}

function parseReleases(body: unknown): Release[] | undefined {
  return Array.isArray(body) ? (body as Release[]) : undefined;
}

async function fetchReleases(url: string, fetch: Fetcher): Promise<Release[] | undefined> {
  try {
    const response = await fetch(url, {
      headers: {
        Accept: "application/vnd.github+json",
        "User-Agent": "laneforge-website",
        "X-GitHub-Api-Version": "2022-11-28",
      },
    });
    if (!response.ok) return undefined;
    return parseReleases(await response.json());
  } catch {
    return undefined;
  }
}

export function loadReleases({ url, fetch, cache, now }: LoadOptions): Promise<Release[] | undefined> {
  return loadCached({ url, cache, now, fetchFresh: () => fetchReleases(url, fetch), parse: parseReleases });
}
