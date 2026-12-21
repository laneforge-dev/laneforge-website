import { BookOpen, Download, House, Lock, Mail, ShieldCheck, Tag, Workflow, type LucideIcon } from "lucide-react";
import type { MessageKey } from "@/i18n";
import { links } from "@/lib/site";

export const sitePages = ["overview", "how-it-works", "local", "install", "releases", "contributing", "privacy"] as const;

export type SitePageId = (typeof sitePages)[number];

export type SitePage = SitePageId | "other";

export type PageHrefs = Record<SitePageId, string>;

export type NavTarget = { kind: "page"; page: SitePageId } | { kind: "external"; href: string };

export interface NavItem {
  id: string;
  label: MessageKey;
  icon: LucideIcon;
  target: NavTarget;
}

export interface NavGroup {
  id: string;
  label: MessageKey;
  items: NavItem[];
}

export const pageTitles: Record<SitePageId, { title: MessageKey; subtitle: MessageKey }> = {
  overview: { title: "page.overview.title", subtitle: "page.overview.subtitle" },
  "how-it-works": { title: "page.how.title", subtitle: "page.how.subtitle" },
  local: { title: "page.local.title", subtitle: "page.local.subtitle" },
  install: { title: "page.install.title", subtitle: "page.install.subtitle" },
  releases: { title: "releases.title", subtitle: "page.releases.subtitle" },
  contributing: { title: "page.contributing.title", subtitle: "page.contributing.subtitle" },
  privacy: { title: "page.privacy.title", subtitle: "page.privacy.subtitle" },
};

export const navGroups: NavGroup[] = [
  {
    id: "product",
    label: "nav.groupProduct",
    items: [
      { id: "overview", label: "nav.overview", icon: House, target: { kind: "page", page: "overview" } },
      { id: "how-it-works", label: "nav.howItWorks", icon: Workflow, target: { kind: "page", page: "how-it-works" } },
      { id: "local", label: "nav.local", icon: ShieldCheck, target: { kind: "page", page: "local" } },
    ],
  },
  {
    id: "start",
    label: "nav.groupStart",
    items: [
      { id: "install", label: "nav.install", icon: Download, target: { kind: "page", page: "install" } },
      { id: "releases", label: "nav.releases", icon: Tag, target: { kind: "page", page: "releases" } },
    ],
  },
  {
    id: "project",
    label: "nav.groupProject",
    items: [
      { id: "contributing", label: "contribute.guide", icon: BookOpen, target: { kind: "page", page: "contributing" } },
      { id: "privacy", label: "contribute.privacy", icon: Lock, target: { kind: "page", page: "privacy" } },
      { id: "contact", label: "contribute.contact", icon: Mail, target: { kind: "external", href: links.contact } },
    ],
  },
];

export function navHref(target: NavTarget, hrefs: PageHrefs): string {
  return target.kind === "page" ? hrefs[target.page] : target.href;
}
