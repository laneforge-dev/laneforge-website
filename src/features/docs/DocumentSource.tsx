import { GitHubMark } from "@/components/icons/GitHubMark";
import { IconAction } from "@/components/IconAction";
import { t } from "@/i18n";
import { documentFiles, documentSourceHref, type DocumentId } from "@/lib/documents";

export function DocumentSource({ id }: { id: DocumentId }) {
  return (
    <IconAction outlined label={t("docs.source", { file: documentFiles[id] })} href={documentSourceHref(id)}>
      <GitHubMark />
    </IconAction>
  );
}
