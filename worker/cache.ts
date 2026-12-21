export type Fetcher = (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;

export interface ResponseCache {
  match(request: Request): Promise<Response | undefined>;
  put(request: Request, response: Response): Promise<void>;
}

export interface CachedLoadOptions<T> {
  url: string;
  cache: ResponseCache;
  now: number;
  fetchFresh: () => Promise<T | undefined>;
  parse: (body: unknown) => T | undefined;
}

const freshFor = 60 * 60_000;
const keepFor = 7 * 24 * 60 * 60;
const fetchedAtHeader = "X-Fetched-At";

async function readCache<T>(cache: ResponseCache, key: Request, parse: (body: unknown) => T | undefined): Promise<{ value: T; fetchedAt: number } | undefined> {
  try {
    const response = await cache.match(key);
    if (!response) return undefined;
    const fetchedAt = Number(response.headers.get(fetchedAtHeader));
    const value = parse(await response.json());
    return value !== undefined && Number.isFinite(fetchedAt) ? { value, fetchedAt } : undefined;
  } catch {
    return undefined;
  }
}

async function writeCache(cache: ResponseCache, key: Request, value: unknown, now: number): Promise<void> {
  try {
    await cache.put(key, Response.json(value, { headers: { "Cache-Control": `public, max-age=${keepFor}`, [fetchedAtHeader]: String(now) } }));
  } catch {}
}

export async function loadCached<T>({ url, cache, now, fetchFresh, parse }: CachedLoadOptions<T>): Promise<T | undefined> {
  const key = new Request(url);
  const cached = await readCache(cache, key, parse);
  if (cached && now - cached.fetchedAt < freshFor) return cached.value;
  const fresh = await fetchFresh();
  if (fresh === undefined) return cached?.value;
  await writeCache(cache, key, fresh, now);
  return fresh;
}
