import type { ResponseCache } from "../cache";
import { documentUrl, loadDocument, renderDocument, type DocumentId } from "./documents";

const memory = new Map<string, Response>();

const memoryCache: ResponseCache = {
  match: async (request) => memory.get(request.url)?.clone(),
  put: async (request, response) => {
    memory.set(request.url, response);
  },
};

export async function renderDocumentForDev(id: DocumentId, lang: string): Promise<string | undefined> {
  const markdown = await loadDocument({ url: documentUrl(id), fetch: (input, init) => fetch(input, init), cache: memoryCache, now: Date.now() });
  return markdown ? renderDocument(markdown, lang) : undefined;
}
