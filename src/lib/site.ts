export const site = {
  name: "Laneforge",
  url: "https://laneforge.dev",
} as const;

export function pageTitle(title?: string): string {
  const trimmed = title?.trim();
  return trimmed ? `${trimmed} · ${site.name}` : site.name;
}
