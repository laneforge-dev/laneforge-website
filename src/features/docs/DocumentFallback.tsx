import { Callout } from "@/components/Callout";
import { t } from "@/i18n";
import type { DocumentId } from "@/lib/documents";
import { DocumentSource } from "./DocumentSource";

export function DocumentFallback({ id }: { id: DocumentId }) {
  return <Callout data-reveal="" title={t("docs.fallback")} action={<DocumentSource id={id} />} />;
}
