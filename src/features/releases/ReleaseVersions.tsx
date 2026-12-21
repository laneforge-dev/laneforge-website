import { useRef } from "react";
import { Tag } from "lucide-react";
import { SlidingIndicator, useSlidingIndicator } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { t } from "@/i18n";
import { cn } from "@/lib/utils";
import { useCurrentVersion, useReleaseVersions, type ReleaseVersion } from "./useReleaseVersions";

const restingBackground = "bg-[color-mix(in_srgb,var(--surface)_48%,var(--bg))]";
const activeAttribute = "data-version-active";

interface ReleaseVersionListProps {
  versions: ReleaseVersion[];
  current: string | null;
  onSelect: (id: string) => void;
}

export function ReleaseVersionList({ versions, current, onSelect }: ReleaseVersionListProps) {
  const list = useRef<HTMLDivElement>(null);
  const indicator = useSlidingIndicator(list, { activeSelector: `[${activeAttribute}]`, selectionAttribute: activeAttribute });

  return (
    <nav aria-label={t("releases.versions")} className="flex min-h-0 flex-1 flex-col">
      <p className="px-4.5 pt-4 pb-1 text-[11px] font-medium text-muted-foreground max-[720px]:sr-only">{t("releases.versions")}</p>
      <div
        ref={list}
        className="relative grid content-start gap-0.5 overflow-y-auto px-2.5 pb-2.5 max-[720px]:flex max-[720px]:overflow-x-auto max-[720px]:px-3 max-[720px]:py-2"
      >
        <SlidingIndicator state={indicator} variant="pill" className="rounded-md bg-raised" />
        {versions.map((version) => {
          const active = version.id === current;
          return (
            <Button
              key={version.id}
              asChild
              variant="ghost"
              size="xs"
              className={cn(
                "relative w-full min-w-0 justify-start gap-[9px] rounded-md py-1.5 font-normal hover:bg-raised hover:shadow-none active:scale-100",
                "max-[720px]:w-auto max-[720px]:flex-none max-[720px]:py-1",
                active && "text-text hover:bg-transparent"
              )}
            >
              <a href={`#${version.id}`} aria-current={active ? "location" : undefined} {...(active ? { [activeAttribute]: "" } : {})} onClick={() => onSelect(version.id)}>
                <Tag aria-hidden="true" strokeWidth={1.8} className="size-4 flex-none self-start mt-0.5 max-[720px]:hidden" />
                <span className="grid min-w-0 flex-1 text-left">
                  <span className="truncate text-[13px]">{version.tag}</span>
                  <span className="truncate text-[11px] text-muted-foreground max-[720px]:hidden">{[version.badge, version.date].filter(Boolean).join(" · ")}</span>
                </span>
              </a>
            </Button>
          );
        })}
      </div>
    </nav>
  );
}

export function ReleaseVersions() {
  const versions = useReleaseVersions();
  const [current, setCurrent] = useCurrentVersion(versions);

  if (versions.length === 0) {
    return null;
  }

  return (
    <aside
      data-release-versions=""
      className={cn(
        "sticky top-[var(--page-header-height)] z-10 flex h-[calc(100dvh-var(--page-header-height))] w-[232px] flex-none flex-col border-r border-divider animate-fade-in",
        "max-[720px]:h-auto max-[720px]:w-full max-[720px]:border-r-0 max-[720px]:border-b max-[720px]:bg-bg/90 max-[720px]:backdrop-blur",
        restingBackground
      )}
    >
      <ReleaseVersionList versions={versions} current={current} onSelect={setCurrent} />
    </aside>
  );
}
