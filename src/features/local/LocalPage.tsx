import { Cpu, Lock, Database, KeyRound, Network } from "lucide-react";
import { Callout } from "@/components/Callout";
import { PageBody } from "@/components/PageBody";
import { InfoRows } from "@/components/settings/InfoRows";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { IconAction } from "@/components/IconAction";
import { t } from "@/i18n";

export function LocalPage({ privacyHref }: { privacyHref: string }) {
  return (
    <PageBody className="max-w-[820px] gap-8">
      <section aria-labelledby="local-title" className="grid gap-2" data-reveal="">
        <h2 id="local-title" className="text-[22px] leading-snug font-medium tracking-[-0.02em] text-balance text-text">
          {t("local.title")}
        </h2>
        <p className="text-[15px] leading-relaxed text-pretty text-muted-foreground">{t("local.body")}</p>
      </section>
      <div data-reveal="">
        <SettingsSection id="local-host" title={t("local.sectionHost")} description={t("local.sectionHostBody")}>
          <InfoRows
            items={[
              { icon: Network, label: t("local.loopbackTitle"), description: t("local.loopbackBody") },
              { icon: KeyRound, label: t("local.tokenTitle"), description: t("local.tokenBody") },
            ]}
          />
        </SettingsSection>
      </div>
      <div data-reveal="">
        <SettingsSection id="local-data" title={t("local.sectionData")} description={t("local.sectionDataBody")}>
          <InfoRows
            items={[
              { icon: Database, label: t("local.stateTitle"), description: t("local.stateBody") },
              { icon: Cpu, label: t("local.agentsTitle"), description: t("local.agentsBody") },
            ]}
          />
        </SettingsSection>
      </div>
      <div data-reveal="">
        <Callout
          action={
            <IconAction outlined label={t("local.privacy")} href={privacyHref}>
                <Lock aria-hidden="true" strokeWidth={1.8} />
              </IconAction>
          }
        >
          {t("local.privacyNote")}
        </Callout>
      </div>
    </PageBody>
  );
}
