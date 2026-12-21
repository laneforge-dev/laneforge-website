import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { GitHubMark } from "@/components/icons/GitHubMark";
import { Logo } from "@/components/icons/Logo";
import { IconAction } from "@/components/IconAction";
import { t } from "@/i18n";
import { links } from "@/lib/site";
import { pageTitles, type PageHrefs, type SitePage } from "./navigation";
import { sidebarVisible, toggleSidebar, useNarrow, useSidebarState } from "./sidebarState";
import { ThemeToggle } from "./ThemeToggle";

interface SiteTopbarProps {
  hrefs: PageHrefs;
  page: SitePage;
  title?: string;
  subtitle?: string;
}

export function SiteTopbar({ hrefs, page, title, subtitle }: SiteTopbarProps) {
  const narrow = useNarrow();
  const visible = sidebarVisible(useSidebarState(), narrow);
  const logoOnly = page === "overview";
  const heading = page === "other" ? { title, subtitle } : { title: t(pageTitles[page].title), subtitle: t(pageTitles[page].subtitle) };

  return (
    <header
      data-slot="topbar"
      className="sticky top-0 z-40 flex h-[var(--page-header-height)] flex-none items-center gap-3 border-b border-divider bg-bg px-4 [view-transition-name:site-topbar] max-[720px]:px-3"
    >
      <IconAction
        label={t(visible ? "nav.close" : "nav.open")}
        aria-expanded={visible}
        aria-controls="site-sidebar"
        className="-ml-1 size-8 flex-none"
        onClick={() => toggleSidebar(narrow)}
      >
        {visible ? <PanelLeftClose strokeWidth={1.8} aria-hidden="true" /> : <PanelLeftOpen strokeWidth={1.8} aria-hidden="true" />}
      </IconAction>
      <a href={hrefs.overview} aria-label={t("brand.home")} className="flex-none rounded-sm text-text focus-ring">
        <Logo className="w-[96px]" />
      </a>
      {logoOnly ? (
        heading.title && <h1 className="sr-only">{heading.title}</h1>
      ) : (
        <>
          <span aria-hidden="true" className="h-4 w-px flex-none bg-divider max-[480px]:hidden" />
          <div className="mr-auto flex min-w-0 flex-1 items-baseline gap-2 max-[480px]:sr-only">
            {heading.title && <h1 className="min-w-0 max-w-full shrink-0 truncate text-[14px] leading-5 font-semibold tracking-normal text-text">{heading.title}</h1>}
            {heading.subtitle && <p className="min-w-0 shrink-[2] truncate text-[13px] text-muted-foreground max-[720px]:hidden">{heading.subtitle}</p>}
          </div>
        </>
      )}
      <div className="ml-auto flex flex-none items-center gap-1">
        <IconAction label={t("nav.github")} href={links.repository}>
          <GitHubMark />
        </IconAction>
        <ThemeToggle />
      </div>
    </header>
  );
}
