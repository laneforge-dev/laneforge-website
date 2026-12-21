import type { ReactNode } from "react";
import type { PageHrefs, SitePage } from "./navigation";
import { SiteSidebar } from "./SiteSidebar";
import { SiteTopbar } from "./SiteTopbar";

export const storyHrefs: PageHrefs = {
  overview: "/",
  "how-it-works": "/how-it-works",
  local: "/local",
  install: "/install",
  releases: "/releases",
  contributing: "/contributing",
  privacy: "/privacy",
};

interface SiteFrameProps {
  page: SitePage;
  title?: string;
  children: ReactNode;
}

export function SiteFrame({ page, title, children }: SiteFrameProps) {
  return (
    <div className="flex min-h-dvh flex-col bg-bg text-text">
      <SiteTopbar hrefs={storyHrefs} page={page} title={title} />
      <div className="flex min-w-0 flex-1">
        <SiteSidebar hrefs={storyHrefs} page={page} />
        <main className="flex min-w-0 flex-1 flex-col">{children}</main>
      </div>
    </div>
  );
}
