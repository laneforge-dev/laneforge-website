export const site = {
  name: "Laneforge",
  url: "https://laneforge.dev",
} as const;

export const links = {
  repository: "https://github.com/laneforge-dev/laneforge",
  releases: "https://github.com/laneforge-dev/laneforge/releases",
  contact: "mailto:info@laneforge.dev",
} as const;

export const contentWidth = "mx-auto w-full max-w-[960px] px-[clamp(16px,2.5vw,32px)]";

export function pageTitle(title?: string): string {
  const trimmed = title?.trim();
  return trimmed ? `${trimmed} · ${site.name}` : site.name;
}
