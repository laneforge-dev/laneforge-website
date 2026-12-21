import { useEffect, useState } from "react";

export interface ReleaseVersion {
  id: string;
  tag: string;
  date: string;
  badge: string | null;
}

const releaseVersionAttribute = "data-release-version";

function shortDate(time: HTMLTimeElement | null | undefined, lang: string): string {
  const value = time?.dateTime ? new Date(time.dateTime) : null;
  if (!value || Number.isNaN(value.getTime())) {
    return time?.textContent?.trim() ?? "";
  }
  return new Intl.DateTimeFormat(lang, { month: "short", day: "numeric", year: "numeric" }).format(value);
}

export function readReleaseVersions(root: ParentNode, lang = "en"): ReleaseVersion[] {
  return [...root.querySelectorAll<HTMLElement>(`[${releaseVersionAttribute}]`)]
    .map((heading) => {
      const article = heading.closest("article");
      return {
        id: heading.id,
        tag: heading.getAttribute(releaseVersionAttribute) ?? "",
        date: shortDate(article?.querySelector("time"), lang),
        badge: article?.querySelector("[data-release-badge]")?.textContent?.trim() || null,
      };
    })
    .filter((version) => version.id && version.tag);
}

export function useReleaseVersions(): ReleaseVersion[] {
  const [versions, setVersions] = useState<ReleaseVersion[]>([]);

  useEffect(() => {
    setVersions(readReleaseVersions(document, document.documentElement.lang || "en"));
  }, []);

  return versions;
}

function currentVersion(versions: ReleaseVersion[], offset: number): string | null {
  let current = versions[0]?.id ?? null;
  for (const version of versions) {
    const heading = document.getElementById(version.id);
    if (heading && heading.getBoundingClientRect().top - offset <= 0) {
      current = version.id;
    }
  }
  return current;
}

export function useCurrentVersion(versions: ReleaseVersion[]): [string | null, (id: string) => void] {
  const [current, setCurrent] = useState<string | null>(null);

  useEffect(() => {
    if (versions.length === 0) {
      return;
    }
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const header = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--page-header-height")) || 56;
        setCurrent(currentVersion(versions, header + window.innerHeight * 0.25));
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [versions]);

  return [current ?? versions[0]?.id ?? null, setCurrent];
}
