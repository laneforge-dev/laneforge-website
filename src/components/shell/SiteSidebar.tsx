import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { SlidingIndicator, useSlidingIndicator } from "@/components/motion";
import { Button } from "@/components/ui/button";
import { t } from "@/i18n";
import { cn } from "@/lib/utils";
import { navGroups, navHref, type NavItem, type PageHrefs, type SitePage } from "./navigation";
import { closeOverlay, sidebarVisible, useNarrow, useSidebarState } from "./sidebarState";

interface SiteSidebarProps {
  hrefs: PageHrefs;
  page: SitePage;
}
const restingBackground = "bg-[color-mix(in_srgb,var(--surface)_48%,var(--bg))]";
const navActiveAttribute = "data-nav-active";

export function SiteSidebar({ page, hrefs }: SiteSidebarProps) {
  const narrow = useNarrow();
  const visible = sidebarVisible(useSidebarState(), narrow);
  const overlay = narrow && visible;
  const list = useRef<HTMLDivElement>(null);
  const indicator = useSlidingIndicator(list, { activeSelector: `[${navActiveAttribute}]`, selectionAttribute: navActiveAttribute });

  useEffect(() => {
    if (!overlay) {
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        closeOverlay();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [overlay]);

  const isActive = (item: NavItem) => item.target.kind === "page" && page === item.target.page;

  return (
    <>
      {overlay && (
        <div aria-hidden="true" className="fixed inset-0 top-[var(--page-header-height)] z-20 bg-bg/40 animate-fade-in" onClick={closeOverlay} />
      )}
      <aside
        id="site-sidebar"
        data-visible={visible}
        inert={!visible}
        className={cn(
          "sticky top-[var(--page-header-height)] z-30 h-[calc(100dvh-var(--page-header-height))] flex-none overflow-hidden transition-[width,transform,box-shadow] duration-slow ease-quiet [view-transition-name:site-sidebar]",
          "max-[720px]:fixed max-[720px]:left-0 max-[720px]:w-[232px]",
          visible ? "w-[232px] border-r border-divider" : "w-0 max-[720px]:-translate-x-full",
          overlay ? "bg-surface shadow-[8px_0_24px_-12px_rgb(0_0_0/0.45)]" : restingBackground
        )}
      >
        <nav aria-label={t("nav.primary")} className="flex h-full w-[232px] flex-col overflow-y-auto px-2.5 py-2.5">
          <div ref={list} className="relative grid content-start gap-3">
            <SlidingIndicator state={indicator} variant="pill" className="rounded-md bg-raised" />
            {navGroups.map((group) => (
              <div key={group.id} role="group" aria-labelledby={`nav-group-${group.id}`} className="grid gap-0.5">
                <p id={`nav-group-${group.id}`} className="px-2 pt-1.5 pb-1 text-[11px] font-medium text-muted-foreground">
                  {t(group.label)}
                </p>
                {group.items.map((item) => {
                  const active = isActive(item);
                  const external = item.target.kind === "external";
                  return (
                    <Button
                      key={item.id}
                      asChild
                      variant="ghost"
                      size="xs"
                      className={cn(
                        "relative w-full min-w-0 max-w-full justify-start rounded-md font-normal hover:bg-raised hover:shadow-none active:scale-100",
                        "min-h-7 gap-[9px] text-[13px]",
                        active && "text-text hover:bg-transparent"
                      )}
                    >
                      <a
                        href={navHref(item.target, hrefs)}
                        rel={external ? "noopener noreferrer" : undefined}
                        aria-current={active ? "page" : undefined}
                        {...(active ? { [navActiveAttribute]: "" } : {})}
                        onClick={closeOverlay}
                      >
                        <item.icon strokeWidth={1.8} aria-hidden="true" className="size-4 flex-none" />
                        <span className="min-w-0 flex-1 truncate text-left">{t(item.label)}</span>
                        {external && <ArrowUpRight aria-hidden="true" strokeWidth={1.8} className="size-3 flex-none text-muted-foreground" />}
                      </a>
                    </Button>
                  );
                })}
              </div>
            ))}
          </div>
        </nav>
      </aside>
    </>
  );
}
