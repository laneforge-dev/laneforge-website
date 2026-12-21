import type { ReactNode } from "react";
import { PageBody } from "@/components/PageBody";
import { t, type MessageKey } from "@/i18n";
import type { DocumentId } from "@/lib/documents";
import { DocumentFallback } from "./DocumentFallback";

const intros: Record<DocumentId, MessageKey> = {
  contributing: "docs.contributing.intro",
  privacy: "docs.privacy.intro",
};

interface DocumentPageProps {
  id: DocumentId;
  documentHtml?: string;
  source?: ReactNode;
  children?: ReactNode;
}

export function DocumentPage({ id, documentHtml, source, children }: DocumentPageProps) {
  return (
    <PageBody className="max-w-[820px] gap-8">
      <div data-reveal="" className="flex items-start gap-4">
        <p className="min-w-0 flex-1 text-[15px] leading-relaxed text-pretty text-muted-foreground">{t(intros[id])}</p>
        {source}
      </div>
      {documentHtml ? (
        <div dangerouslySetInnerHTML={{ __html: documentHtml }} />
      ) : (
        <section data-document-fallback>{children ?? <DocumentFallback id={id} />}</section>
      )}
    </PageBody>
  );
}
