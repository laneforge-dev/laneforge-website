import type { ReactNode } from "react";
import { Bot, Download, Eye, Gauge, ShieldCheck, SunMoon, GitBranch, GitMerge, Layers, ListTodo, UserRound, type LucideIcon } from "lucide-react";
import { Callout } from "@/components/Callout";
import { Kbd, KbdGroup } from "@/components/ui/kbd";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { InfoRows } from "@/components/settings/InfoRows";
import { LaneSnippet } from "./StepSnippets";
import { StepScreenshot } from "./StepScreenshot";
import type { Screen, ScreenId } from "./screenData";
import { PageBody } from "@/components/PageBody";
import { IconAction } from "@/components/IconAction";
import { t, type MessageKey } from "@/i18n";

interface DetailStep {
  id: string;
  icon: LucideIcon;
  title: MessageKey;
  body: MessageKey;
  points: MessageKey[];
  shortcut?: { label: MessageKey; keys: string[] };
  screen?: ScreenId;
  snippet?: ReactNode;
}

const modKey = "⌘ / Ctrl";

const details: DetailStep[] = [
  {
    id: "task",
    icon: ListTodo,
    title: "how.detail.task.title",
    body: "how.detail.task.body",
    points: ["how.detail.task.point1", "how.detail.task.point2", "how.detail.task.point3", "how.detail.task.point4"],
    shortcut: { label: "how.detail.task.shortcut", keys: ["L"] },
    screen: "tasks",
  },
  {
    id: "lane",
    icon: GitBranch,
    title: "how.detail.lane.title",
    body: "how.detail.lane.body",
    points: ["how.detail.lane.point1", "how.detail.lane.point2", "how.detail.lane.point3"],
    shortcut: { label: "how.detail.lane.shortcut", keys: [modKey, "N"] },
    snippet: <LaneSnippet />,
  },
  {
    id: "agents",
    icon: Bot,
    title: "how.detail.agents.title",
    body: "how.detail.agents.body",
    points: ["how.detail.agents.point1", "how.detail.agents.point2", "how.detail.agents.point3"],
    shortcut: { label: "how.detail.agents.shortcut", keys: [modKey, "↵"] },
    screen: "laneChat",
  },
  {
    id: "you",
    icon: UserRound,
    title: "how.detail.you.title",
    body: "how.detail.you.body",
    points: ["how.detail.you.point1", "how.detail.you.point2", "how.detail.you.point3"],
    shortcut: { label: "how.detail.you.shortcut", keys: ["N"] },
    screen: "home",
  },
  {
    id: "overlap",
    icon: Layers,
    title: "how.detail.overlap.title",
    body: "how.detail.overlap.body",
    points: ["how.detail.overlap.point1", "how.detail.overlap.point2", "how.detail.overlap.point3"],
    screen: "overlap",
  },
  {
    id: "review",
    icon: GitMerge,
    title: "how.detail.review.title",
    body: "how.detail.review.body",
    points: ["how.detail.review.point1", "how.detail.review.point2", "how.detail.review.point3", "how.detail.review.point4"],
    shortcut: { label: "how.detail.review.shortcut", keys: [modKey, "⇧", "M"] },
    screen: "diff",
  },
];

function DetailSection({ step, number, screen }: { step: DetailStep; number: number; screen?: Screen }) {
  const headingId = `how-${step.id}`;
  return (
    <section aria-labelledby={headingId} data-reveal="" className="grid items-start gap-6 border-t border-divider pt-10 md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] md:gap-10">
      <div className="grid min-w-0 gap-3">
        <span className="flex items-center gap-2 text-[12px] text-muted-foreground">
          <step.icon aria-hidden="true" strokeWidth={1.8} className="size-3.5" />
          {t("how.stepLabel", { number })}
        </span>
        <h2 id={headingId} className="text-[19px] leading-snug font-medium tracking-[-0.02em] text-text">
          {t(step.title)}
        </h2>
        <p className="text-[14px] leading-relaxed text-pretty text-muted-foreground">{t(step.body)}</p>
        <ul className="grid gap-2 pt-1">
          {step.points.map((point) => (
            <li key={point} className="flex gap-2.5 text-[13px] leading-relaxed text-text">
              <span aria-hidden="true" className="mt-[9px] size-1 flex-none rounded-full bg-muted-foreground" />
              {t(point)}
            </li>
          ))}
        </ul>
        {step.shortcut && (
          <p className="flex flex-wrap items-center gap-2 pt-1 text-[12px] text-muted-foreground">
            <KbdGroup>
              {step.shortcut.keys.map((key) => (
                <Kbd key={key}>{key}</Kbd>
              ))}
            </KbdGroup>
            {t(step.shortcut.label)}
          </p>
        )}
      </div>
      <figure aria-label={t("how.example", { title: t(step.title) })} className="m-0 min-w-0">
        {screen ? <StepScreenshot screen={screen} /> : step.snippet}
      </figure>
    </section>
  );
}

const extras = [
  { icon: Eye, title: "features.previewTitle", body: "features.previewBody" },
  { icon: Gauge, title: "features.limitsTitle", body: "features.limitsBody" },
  { icon: SunMoon, title: "features.appearanceTitle", body: "features.appearanceBody" },
] satisfies { icon: LucideIcon; title: MessageKey; body: MessageKey }[];

interface HowItWorksPageProps {
  screens: Screen[];
  localHref: string;
  installHref: string;
}

export function HowItWorksPage({ screens, localHref, installHref }: HowItWorksPageProps) {
  return (
    <PageBody>
      <section aria-labelledby="how-title" className="grid max-w-2xl gap-2" data-reveal="">
        <h2 id="how-title" className="text-[22px] leading-snug font-medium tracking-[-0.02em] text-balance text-text">
          {t("how.title")}
        </h2>
        <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground">{t("how.body")}</p>
      </section>
      <nav aria-label={t("how.board")} data-reveal="">
        <ol className="grid gap-1 sm:grid-cols-2 lg:grid-cols-3">
          {details.map((step, index) => (
            <li key={step.id} className="min-w-0">
              <a
                href={`#how-${step.id}`}
                className="flex min-w-0 items-center gap-3 rounded-md px-3 py-2.5 transition-[background-color] hover:bg-surface focus-ring"
              >
                <step.icon aria-hidden="true" strokeWidth={1.8} className="size-4 flex-none text-muted-foreground" />
                <span className="grid min-w-0">
                  <span className="text-[12px] text-muted-foreground">{t("how.stepLabel", { number: index + 1 })}</span>
                  <span className="truncate text-[14px] font-medium text-text">{t(step.title)}</span>
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>
      {details.map((step, index) => (
        <DetailSection key={step.id} step={step} number={index + 1} screen={screens.find((screen) => screen.id === step.screen)} />
      ))}
      <div data-reveal="" className="border-t border-divider pt-10">
        <SettingsSection id="how-more" title={t("how.moreTitle")} description={t("how.moreBody")}>
          <InfoRows items={extras.map((extra) => ({ icon: extra.icon, label: t(extra.title), description: t(extra.body) }))} />
        </SettingsSection>
      </div>
      <div data-reveal="" className="grid gap-3 border-t border-divider pt-10">
        <Callout
          title={t("how.localTitle")}
          action={
            <IconAction outlined label={t("overview.localLink")} href={localHref}>
                <ShieldCheck aria-hidden="true" strokeWidth={1.8} />
              </IconAction>
          }
        >
          {t("how.localBody")}
        </Callout>
        <Callout
          title={t("how.installTitle")}
          action={
            <IconAction outlined label={t("hero.install")} href={installHref}>
                <Download aria-hidden="true" strokeWidth={1.8} />
              </IconAction>
          }
        >
          {t("how.installBody")}
        </Callout>
      </div>
    </PageBody>
  );
}
