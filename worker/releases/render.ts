import { toLang, useTranslations } from "../../src/i18n/utils";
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

const fallbackPattern = /<div data-releases-fallback[^>]*>[\s\S]*?<\/div>/;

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
    ? `<span class="mt-4 inline-flex rounded-md border border-border bg-background px-3 py-1.5 text-xs text-muted-foreground">${escapeHtml(prerelease)}</span>`
    : "";
  return `<li class="border-b border-border"><article aria-labelledby="${id}" class="mx-auto grid w-full max-w-6xl gap-8 px-6 py-16 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12 lg:py-20">
<div class="min-w-0 lg:sticky lg:top-24 lg:self-start">
<time datetime="${escapeHtml(publishedAt)}" class="font-mono text-xs uppercase tracking-[0.18em] text-primary">${escapeHtml(date.format(new Date(publishedAt)))}</time>
<h2 id="${id}" class="mt-4 font-mono text-2xl leading-tight font-semibold tracking-[-0.02em] sm:text-3xl"><a href="${escapeHtml(release.html_url)}" rel="noopener noreferrer" class="rounded-sm transition-colors hover:text-primary">${escapeHtml(release.tag_name)}</a></h2>
${badge}
</div>
<div class="release-notes min-w-0" lang="en">${renderNotes(release.body ?? "", labels)}</div>
</article></li>`;
}

export function renderReleases(releases: Release[], lang: string): string {
  const t = useTranslations(toLang(lang));
  const list = published(releases);
  if (list.length === 0) {
    return `<p class="mx-auto w-full max-w-6xl px-6 py-16 text-lg leading-8 text-muted-foreground">${escapeHtml(t("releases.empty"))}</p>`;
  }
  const context: RenderContext = {
    date: new Intl.DateTimeFormat(lang, { dateStyle: "long", timeZone: "UTC" }),
    prerelease: t("releases.prerelease"),
    labels: { copy: t("hero.copy"), copied: t("hero.copied") },
  };
  return `<ol class="flex flex-col">${list.map((release) => renderRelease(release, context)).join("")}</ol>`;
}

export function injectReleases(shell: string, content: string): string {
  return shell.replace(fallbackPattern, () => content);
}
