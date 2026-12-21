import { ArrowLeft } from "lucide-react";
import { EmptyState } from "@/components/EmptyState";
import { Button } from "@/components/ui/button";
import { t } from "@/i18n";

export function NotFoundPage({ homeHref }: { homeHref: string }) {
  return (
    <div className="flex flex-1 items-center justify-center">
      <EmptyState
        data-reveal=""
        title={t("notFound.title")}
        body={t("notFound.body")}
        action={
          <Button asChild variant="outline">
            <a href={homeHref}>
              <ArrowLeft aria-hidden="true" strokeWidth={1.8} />
              {t("notFound.back")}
            </a>
          </Button>
        }
      />
    </div>
  );
}
