import { Callout } from "@/components/Callout";
import { GitHubMark } from "@/components/icons/GitHubMark";
import { IconAction } from "@/components/IconAction";
import { t } from "@/i18n";
import { links } from "@/lib/site";

export function ReleasesFallback() {
  return (
    <Callout
      data-reveal=""
      title={t("releases.fallback")}
      action={
        <IconAction outlined label={t("releases.fallbackLink")} href={links.releases}>
          <GitHubMark />
        </IconAction>
      }
    />
  );
}
