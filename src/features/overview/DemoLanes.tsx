import { ChevronRight } from "lucide-react";
import { demoLanes, demoLaneStatusKey, demoLaneTone, type DemoLane } from "@/components/lanes/demoLanes";
import { LaneName } from "@/components/lanes/LaneName";
import { StatusDot } from "@/components/StatusDot";
import { Badge } from "@/components/ui/badge";
import { t, type MessageKey } from "@/i18n";
import { cn } from "@/lib/utils";

function age({ unit, count }: DemoLane["age"]): string {
  if (unit === "now") {
    return t("demo.ageNow");
  }
  return t(unit === "minutes" ? "demo.ageMinutes" : "demo.ageHours", { count });
}

function LaneActivity({ lane }: { lane: DemoLane }) {
  if (lane.status === "waiting") {
    return (
      <Badge variant="secondary" className="max-w-full gap-1.5">
        <StatusDot tone="waiting" compact />
        <span className="truncate">{t(demoLaneStatusKey.waiting)}</span>
      </Badge>
    );
  }
  return <span className="truncate text-xs text-muted-foreground">{t(demoLaneStatusKey[lane.status])}</span>;
}

function LaneRow({ lane }: { lane: DemoLane }) {
  return (
    <li className="mx-2 flex items-center rounded-md transition-[background-color] hover:bg-surface">
      <div className="grid h-10 min-w-0 flex-1 grid-cols-[10px_minmax(4rem,1fr)_minmax(0,110px)_36px] items-center gap-3 pl-10 text-left text-[13px] @[640px]:grid-cols-[10px_minmax(6rem,1fr)_120px_56px_80px_40px]">
        <StatusDot tone={demoLaneTone[lane.status]} />
        <span className="flex min-w-0 items-center gap-3">
          <LaneName name={t(lane.name)} branch={lane.branch} className="max-w-[360px] min-w-12 flex-initial text-[13px] font-medium text-text" />
          <span className="hidden min-w-0 flex-1 truncate text-muted-foreground @[640px]:block">{t(lane.title)}</span>
        </span>
        <span className="flex min-w-0 items-center">
          <LaneActivity lane={lane} />
        </span>
        <span className="hidden text-right text-xs text-muted-foreground tabular-nums @[640px]:block">{t("demo.files", { count: lane.files })}</span>
        <span className="hidden truncate text-xs text-muted-foreground @[640px]:block">{t(lane.agent)}</span>
        <span className="text-right text-xs text-muted-foreground tabular-nums">{age(lane.age)}</span>
      </div>
      <span className="flex flex-none items-center pr-4 pl-1 text-muted-foreground">
        <ChevronRight aria-hidden="true" className="size-3.5" />
      </span>
    </li>
  );
}

export function DemoLanes({ className }: { className?: string }) {
  const repos = [...new Set(demoLanes.map((lane) => lane.repo))] as MessageKey[];
  return (
    <figure aria-label={t("overview.lanesLabel")} className={cn("m-0 grid overflow-hidden rounded-lg border border-divider bg-bg", className)}>
      <div className="flex h-11 items-center gap-2 border-b border-divider px-4">
        <span className="text-[13px] font-semibold text-text">{t("overview.lanesTitle")}</span>
        <span className="text-[12px] text-muted-foreground">{t("overview.lanesSummary")}</span>
      </div>
      <div className="@container grid gap-3 py-3">
        {repos.map((repo) => {
          const lanes = demoLanes.filter((lane) => lane.repo === repo);
          const waiting = lanes.filter((lane) => lane.status === "waiting").length;
          return (
            <section key={repo} aria-label={t(repo)} className="grid gap-0.5">
              <div className="flex h-8 items-center gap-2 px-4">
                <ChevronRight aria-hidden="true" className="size-4 flex-none rotate-90 text-muted-foreground" />
                <strong className="min-w-0 truncate text-sm font-semibold text-text">{t(repo)}</strong>
                <small className="ml-1 flex-none text-xs text-muted-foreground">
                  {t("demo.repoLanes", { count: lanes.length })}
                  {waiting > 0 && ` · ${t("demo.repoNeedsYou", { count: waiting })}`}
                </small>
              </div>
              <ul className="grid gap-0.5">
                {lanes.map((lane) => (
                  <LaneRow key={lane.id} lane={lane} />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
      <figcaption className="border-t border-divider px-4 py-2 text-[11px] text-muted-foreground">{t("overview.demoNote")}</figcaption>
    </figure>
  );
}
