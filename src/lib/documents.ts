const documentIds = ["contributing", "privacy"] as const;

export type DocumentId = (typeof documentIds)[number];

export const documentFiles: Record<DocumentId, string> = {
  contributing: "CONTRIBUTING.md",
  privacy: "PRIVACY.md",
};

const documentSourceBase = "https://github.com/laneforge-dev/laneforge/blob/main/";

export function isDocumentId(value: string): value is DocumentId {
  return (documentIds as readonly string[]).includes(value);
}

export function documentSourceHref(id: DocumentId): string {
  return `${documentSourceBase}${documentFiles[id]}`;
}
