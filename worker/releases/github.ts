import type { Release } from "./render";

export const releasesApiUrl = "https://api.github.com/repos/laneforge-dev/laneforge/releases";

export type Fetcher = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export interface ReleasesCache {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
}

interface LoadOptions {
  url: string;
  fetch: Fetcher;
  cache: ReleasesCache;
  now: number;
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
    const body: unknown = await response.json();
    return Array.isArray(body) ? (body as Release[]) : undefined;
  } catch {
    return undefined;
  }
}

const freshFor = 60 * 60_000;
const keepFor = 7 * 24 * 60 * 60;
const fetchedAtHeader = "X-Fetched-At";

interface Cached {
  releases: Release[];
  fetchedAt: number;
}

async function readCache(cache: ReleasesCache, key: Request): Promise<Cached | undefined> {
  try {
    const response = await cache.match(key);
    if (!response) return undefined;
    const fetchedAt = Number(response.headers.get(fetchedAtHeader));
    const releases: unknown = await response.json();
    return Array.isArray(releases) && Number.isFinite(fetchedAt)
      ? { releases: releases as Release[], fetchedAt }
      : undefined;
  } catch {
    return undefined;
  }
}

async function writeCache(cache: ReleasesCache, key: Request, releases: Release[], now: number): Promise<void> {
  try {
    await cache.put(
      key,
      Response.json(releases, {
        headers: { "Cache-Control": `public, max-age=${keepFor}`, [fetchedAtHeader]: String(now) },
      }),
    );
  } catch {}
}

export async function loadReleases({ url, fetch, cache, now }: LoadOptions): Promise<Release[] | undefined> {
  const key = new Request(url);
  const cached = await readCache(cache, key);
  if (cached && now - cached.fetchedAt < freshFor) return cached.releases;
  const releases = await fetchReleases(url, fetch);
  if (!releases) return cached?.releases;
  await writeCache(cache, key, releases, now);
  return releases;
}
