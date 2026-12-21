import { t, toLang } from "../../src/i18n";
import { renderNotes, type CopyLabels } from "./notes";

export interface Release {
  tag_name: string;
  name: string | null;
  html_url: string;
  published_at: string | null;
  draft: boolean;
  prerelease: boolean;
  body: string | null;
}

const fallbackPattern = /<section data-releases-fallback[^>]*>[\s\S]*?<\/section>/;

function escapeHtml(value: string): string {
  return value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
}

function published(releases: Release[]): Release[] {
  return releases
    .filter((release) => !release.draft && release.published_at)
    .sort((a, b) => Date.parse(b.published_at ?? "") - Date.parse(a.published_at ?? ""));
}

interface RenderContext {
  date: Intl.DateTimeFormat;
  prerelease: string;
  labels: CopyLabels;
}

function renderRelease(release: Release, { date, prerelease, labels }: RenderContext): string {
  const publishedAt = release.published_at ?? "";
  const id = `release-${release.tag_name.replace(/[^a-zA-Z0-9_-]/g, "-")}`;
  const badge = release.prerelease
    ? `<span data-release-badge="" class="inline-flex min-h-5 items-center rounded-md bg-soft px-2 text-[11px] font-medium text-text">${escapeHtml(prerelease)}</span>`
    : "";
  return `<li><article aria-labelledby="${id}" data-reveal="" class="grid min-w-0 gap-3">
<div class="flex flex-wrap items-center gap-x-3 gap-y-1 px-0.5">
<h2 id="${id}" data-release-version="${escapeHtml(release.tag_name)}" class="font-mono text-[14px] leading-tight font-semibold text-text"><a href="${escapeHtml(release.html_url)}" rel="noopener noreferrer" class="rounded-sm underline-offset-4 hover:underline focus-ring">${escapeHtml(release.tag_name)}</a></h2>
${badge}
<time datetime="${escapeHtml(publishedAt)}" class="ml-auto text-[12px] text-muted-foreground">${escapeHtml(date.format(new Date(publishedAt)))}</time>
</div>
<div class="release-notes min-w-0 rounded-lg bg-raised/60 px-4 py-4" lang="en">${renderNotes(release.body ?? "", labels)}</div>
</article></li>`;
}

export function renderReleases(releases: Release[], lang: string): string {
  const locale = toLang(lang);
  const list = published(releases);
  if (list.length === 0) {
    return `<p class="text-[13px] text-muted-foreground">${escapeHtml(t("releases.empty", undefined, locale))}</p>`;
  }
  const context: RenderContext = {
    date: new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }),
    prerelease: t("releases.prerelease", undefined, locale),
    labels: { copy: t("copy.copy", undefined, locale), copied: t("copy.copied", undefined, locale) },
  };
  return `<ol class="grid gap-8">${list.map((release) => renderRelease(release, context)).join("")}</ol>`;
}

export function injectReleases(shell: string, content: string): string {
  return shell.replace(fallbackPattern, () => content);
}
