import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { StatusDot } from "@/components/StatusDot";
import { StatusIcon } from "@/components/StatusIcon";
import { t } from "@/i18n";

const sample = {
  branch: "lf/rate-limits",
  worktree: "~/.laneforge/worktrees/…",
  base: "main · 3f2a9c1",
};

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[96px_minmax(0,1fr)] items-center gap-3 py-2 not-first:border-t not-first:border-divider">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="min-w-0 truncate">{children}</span>
    </div>
  );
}

export function LaneSnippet() {
  return (
    <div className="grid min-w-0 gap-1 rounded-lg border border-divider bg-bg p-4 text-[13px]">
      <div className="flex min-w-0 items-center gap-2 pb-2">
        <StatusDot tone="idle" />
        <span className="font-semibold text-text">{t("demo.laneRateLimits")}</span>
        <span className="font-mono text-[11.5px] text-muted-foreground">{t("demo.taskKey")}</span>
      </div>
      <Row label={t("snippet.lane.branch")}>
        <span className="font-mono text-xs">{sample.branch}</span>
      </Row>
      <Row label={t("snippet.lane.worktree")}>
        <span className="font-mono text-xs">{sample.worktree}</span>
      </Row>
      <Row label={t("snippet.lane.base")}>
        <span className="font-mono text-xs">{sample.base}</span>
      </Row>
      <Row label={t("snippet.lane.main")}>
        <span className="inline-flex items-center gap-1.5 text-muted-foreground">
          <StatusIcon tone="success" icon={Check} />
          {t("snippet.lane.untouched")}
        </span>
      </Row>
    </div>
  );
}
