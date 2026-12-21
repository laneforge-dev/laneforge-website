import { ArrowRight, Download, ShieldCheck } from "lucide-react";
import { Callout } from "@/components/Callout";
import { CommandBlock } from "@/components/CommandBlock";
import { Eyebrow } from "@/components/Eyebrow";
import { GitHubMark } from "@/components/icons/GitHubMark";
import { KpiStrip } from "@/components/KpiStrip";
import { PageBody } from "@/components/PageBody";
import { Button } from "@/components/ui/button";
import { IconAction } from "@/components/IconAction";
import { t, type MessageKey } from "@/i18n";
import { links } from "@/lib/site";
import { DemoLanes } from "./DemoLanes";

const facts: { label: MessageKey; value: MessageKey }[] = [
  { label: "facts.licenseLabel", value: "facts.licenseValue" },
  { label: "facts.platformLabel", value: "facts.platformValue" },
  { label: "facts.agentsLabel", value: "facts.agentsValue" },
  { label: "facts.dataLabel", value: "facts.dataValue" },
];

interface OverviewPageProps {
  installHref: string;
  howHref: string;
  localHref: string;
}

export function OverviewPage({ installHref, howHref, localHref }: OverviewPageProps) {
  return (
    <PageBody>
      <section aria-labelledby="overview-title" className="grid max-w-2xl gap-4">
        <div data-reveal="">
          <Eyebrow className="font-mono">{t("hero.eyebrow")}</Eyebrow>
        </div>
        <h2 id="overview-title" data-reveal="" className="text-[30px] leading-[1.12] font-medium tracking-[-0.03em] text-balance text-text sm:text-[38px]">
          {t("hero.title")}
        </h2>
        <p data-reveal="" className="max-w-xl text-[15px] leading-relaxed text-pretty text-muted-foreground">
          {t("hero.body")}
        </p>
        <div data-reveal="" className="flex flex-wrap items-center gap-2 pt-1">
          <Button asChild variant="default">
            <a href={installHref}>
              <Download aria-hidden="true" strokeWidth={1.8} />
              {t("hero.install")}
            </a>
          </Button>
          <Button asChild variant="outline">
            <a href={links.repository} rel="noopener noreferrer">
              <GitHubMark />
              {t("hero.github")}
            </a>
          </Button>
          <Button asChild variant="ghost">
            <a href={howHref}>
              {t("overview.howLink")}
              <ArrowRight aria-hidden="true" strokeWidth={1.8} />
            </a>
          </Button>
        </div>
        <div data-reveal="" className="max-w-xl pt-2">
          <CommandBlock label={t("hero.commandLabel")} command={t("hero.command")} prompt />
        </div>
      </section>
      <div data-reveal="">
        <DemoLanes />
      </div>
      <div data-reveal="">
        <KpiStrip
          label={t("facts.label")}
          items={facts.map((fact) => ({ label: t(fact.label), value: t(fact.value), valueClassName: "text-[15px] font-medium tracking-[-.01em] max-[780px]:text-[15px]" }))}
        />
      </div>
      <div data-reveal="">
        <Callout
          title={t("overview.localTitle")}
          action={
            <IconAction outlined label={t("overview.localLink")} href={localHref}>
                <ShieldCheck aria-hidden="true" strokeWidth={1.8} />
              </IconAction>
          }
        >
          {t("overview.localBody")}
        </Callout>
      </div>
    </PageBody>
  );
}
