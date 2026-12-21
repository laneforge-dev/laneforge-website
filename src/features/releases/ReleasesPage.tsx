import type { ReactNode } from "react";
import { PageBody } from "@/components/PageBody";
import { t } from "@/i18n";
import { ReleasesFallback } from "./ReleasesFallback";

interface ReleasesPageProps {
  releasesHtml?: string;
  children?: ReactNode;
}

export function ReleasesPage({ releasesHtml, children }: ReleasesPageProps) {
  return (
    <PageBody className="max-w-[820px] gap-8">
      <p data-reveal="" className="max-w-2xl text-[15px] leading-relaxed text-pretty text-muted-foreground">
        {t("releases.intro")}
      </p>
      {releasesHtml ? <div dangerouslySetInnerHTML={{ __html: releasesHtml }} /> : <section data-releases-fallback>{children ?? <ReleasesFallback />}</section>}
    </PageBody>
  );
}
