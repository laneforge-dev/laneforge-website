import { t, toLang } from "../../src/i18n";
import { documentFiles, isDocumentId, type DocumentId } from "../../src/lib/documents";
import { loadCached, type Fetcher, type ResponseCache } from "../cache";
import { renderNotes } from "../releases/notes";

export { isDocumentId, type DocumentId };

export const documentsBaseUrl = "https://raw.githubusercontent.com/laneforge-dev/laneforge/main/";

const fallbackPattern = /<section data-document-fallback[^>]*>[\s\S]*?<\/section>/;
const leadingTitle = /^\s*#\s+[^\n]*\n+/;

export function documentUrl(id: DocumentId, baseUrl = documentsBaseUrl): string {
  return new URL(documentFiles[id], baseUrl.endsWith("/") ? baseUrl : `${baseUrl}/`).href;
}

interface LoadOptions {
  url: string;
  fetch: Fetcher;
  cache: ResponseCache;
  now: number;
}

function parseMarkdown(body: unknown): string | undefined {
  return typeof body === "string" && body.trim() ? body : undefined;
}

async function fetchMarkdown(url: string, fetch: Fetcher): Promise<string | undefined> {
  try {
    const response = await fetch(url, { headers: { Accept: "text/plain", "User-Agent": "laneforge-website" } });
    if (!response.ok) return undefined;
    return parseMarkdown(await response.text());
  } catch {
    return undefined;
  }
}

export function loadDocument({ url, fetch, cache, now }: LoadOptions): Promise<string | undefined> {
  return loadCached({ url, cache, now, fetchFresh: () => fetchMarkdown(url, fetch), parse: parseMarkdown });
}

export function renderDocument(markdown: string, lang: string): string {
  const locale = toLang(lang);
  const labels = { copy: t("copy.copy", undefined, locale), copied: t("copy.copied", undefined, locale) };
  return `<article data-document="" data-reveal="" class="release-notes min-w-0 rounded-lg bg-raised/60 px-4 py-4" lang="en">${renderNotes(markdown.replace(leadingTitle, ""), labels, 2)}</article>`;
}

export function injectDocument(shell: string, content: string): string {
  return shell.replace(fallbackPattern, () => content);
}
