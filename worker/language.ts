import { languageCookie } from "../src/i18n/languages";

const botPattern =
  /bot|crawl|spider|slurp|archiver|facebookexternalhit|embedly|quora link preview|whatsapp|telegram|discord|slack|lighthouse|headless|preview/i;

export function isBot(userAgent: string | null): boolean {
  return !userAgent || botPattern.test(userAgent);
}

export function readCookie(header: string | null, name: string): string | undefined {
  for (const part of header?.split(";") ?? []) {
    const [key, ...value] = part.trim().split("=");
    if (key !== name) continue;
    try {
      return decodeURIComponent(value.join("="));
    } catch {
      return undefined;
    }
  }
  return undefined;
}

export function negotiate(header: string | null, supported: readonly string[]): string | undefined {
  const ranges = (header ?? "")
    .split(",")
    .map((entry, index) => {
      const [tag = "", ...params] = entry.trim().split(";");
      const q = params.map((p) => p.trim()).find((p) => p.startsWith("q="));
      return { tag: tag.toLowerCase(), q: q ? Number(q.slice(2)) : 1, index };
    })
    .filter((range) => range.tag && range.tag !== "*" && range.q > 0)
    .sort((a, b) => b.q - a.q || a.index - b.index);

  const lower = supported.map((lang) => lang.toLowerCase());
  for (const { tag } of ranges) {
    const exact = lower.indexOf(tag);
    if (exact !== -1) return supported[exact];
    const primary = lower.indexOf(tag.split("-")[0]!);
    if (primary !== -1) return supported[primary];
  }
  return undefined;
}

export function preferredLang(request: Request, supported: readonly string[], fallback: string): string {
  if (isBot(request.headers.get("User-Agent"))) return fallback;
  const cookie = readCookie(request.headers.get("Cookie"), languageCookie.name);
  if (cookie && supported.includes(cookie)) return cookie;
  return negotiate(request.headers.get("Accept-Language"), supported) ?? fallback;
}
