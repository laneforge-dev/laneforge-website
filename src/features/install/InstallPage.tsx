import { useState } from "react";
import { Bot, Monitor, Wrench } from "lucide-react";
import { Callout } from "@/components/Callout";
import { CommandBlock } from "@/components/CommandBlock";
import { CrossFade } from "@/components/motion";
import { PageBody } from "@/components/PageBody";
import { Segmented } from "@/components/Segmented";
import { InfoRows } from "@/components/settings/InfoRows";
import { SettingsRow } from "@/components/settings/SettingsRow";
import { SettingsSection } from "@/components/settings/SettingsSection";
import { t, type MessageKey } from "@/i18n";

type Platform = "macos" | "windows";

const platforms: Record<Platform, { name: MessageKey; label: MessageKey; command: MessageKey }> = {
  macos: { name: "install.macos", label: "install.macosLabel", command: "install.macosCommand" },
  windows: { name: "install.windows", label: "install.windowsLabel", command: "install.windowsCommand" },
};

export function InstallPage() {
  const [platform, setPlatform] = useState<Platform>("macos");
  const current = platforms[platform];

  return (
    <PageBody className="max-w-[820px] gap-8">
      <div data-reveal="">
        <SettingsSection id="install-platform" title={t("install.platformSection")} description={t("install.platformSectionBody")}>
          <SettingsRow label={t("install.platformRow")}>
            <Segmented
              label={t("install.platforms")}
              value={platform}
              options={(Object.keys(platforms) as Platform[]).map((value) => ({ value, label: t(platforms[value].name) }))}
              onChange={setPlatform}
            />
          </SettingsRow>
          <div role="region" aria-label={t(current.name)} className="pb-4">
            <CrossFade value={platform} motion="fade">
              <CommandBlock label={t(current.label)} command={t(current.command)} className="bg-bg/60" />
            </CrossFade>
          </div>
        </SettingsSection>
      </div>
      <div data-reveal="">
        <SettingsSection id="install-requirements" title={t("install.requirementsSection")} description={t("install.requirementsSectionBody")}>
          <InfoRows
            items={[
              { icon: Monitor, label: t("install.reqSystem"), description: t("install.reqSystemValue") },
              { icon: Wrench, label: t("install.reqToolchain"), description: t("install.reqToolchainValue") },
              { icon: Bot, label: t("install.reqAgents"), description: t("install.reqAgentsValue") },
            ]}
          />
        </SettingsSection>
      </div>
      <div data-reveal="">
        <Callout title={t("install.updateSection")}>{t("install.update")}</Callout>
      </div>
    </PageBody>
  );
}
