import { useCallback, useSyncExternalStore } from "react";
import { prefersReducedMotion } from "@/lib/motion";

export type AppearanceMode = "light" | "dark" | "system";
export type ResolvedTheme = "light" | "dark";

export const appearanceStorageKey = "laneforge.appearance";

const darkQuery = "(prefers-color-scheme: dark)";

function isMode(value: unknown): value is AppearanceMode {
  return value === "light" || value === "dark" || value === "system";
}

export function readMode(): AppearanceMode {
  try {
    const stored = JSON.parse(window.localStorage.getItem(appearanceStorageKey) ?? "null") as { mode?: unknown } | null;
    return isMode(stored?.mode) ? stored.mode : "system";
  } catch {
    return "system";
  }
}

function systemTheme(): ResolvedTheme {
  return window.matchMedia(darkQuery).matches ? "dark" : "light";
}

export function resolveTheme(mode: AppearanceMode): ResolvedTheme {
  return mode === "system" ? systemTheme() : mode;
}

export const themeTransitionAttribute = "data-theme-transition";

function switchTheme(theme: ResolvedTheme): void {
  const root = document.documentElement;
  root.setAttribute("data-theme-switching", "");
  root.dataset.theme = theme;
  root.dataset.resolvedTheme = theme;
  requestAnimationFrame(() => requestAnimationFrame(() => root.removeAttribute("data-theme-switching")));
}

function canAnimateThemeChange(): boolean {
  return typeof document.startViewTransition === "function" && document.visibilityState !== "hidden" && !prefersReducedMotion();
}

export function applyTheme(theme: ResolvedTheme, animate = false): void {
  const root = document.documentElement;
  if (root.dataset.resolvedTheme === theme) {
    return;
  }
  if (!animate || !canAnimateThemeChange()) {
    switchTheme(theme);
    return;
  }
  root.setAttribute(themeTransitionAttribute, "");
  const transition = document.startViewTransition(() => switchTheme(theme));
  const finish = () => root.removeAttribute(themeTransitionAttribute);
  transition.finished.then(finish, finish);
  transition.ready.catch(() => undefined);
}

export function saveMode(mode: AppearanceMode): void {
  try {
    window.localStorage.setItem(appearanceStorageKey, JSON.stringify({ mode }));
  } catch {
    return;
  }
}

function subscribe(onChange: () => void): () => void {
  const media = window.matchMedia(darkQuery);
  const followSystem = () => {
    if (readMode() === "system") {
      applyTheme(systemTheme());
    }
  };
  const followStorage = (event: StorageEvent) => {
    if (event.key === appearanceStorageKey) {
      applyTheme(resolveTheme(readMode()));
    }
  };
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-resolved-theme"] });
  media.addEventListener("change", followSystem);
  window.addEventListener("storage", followStorage);
  return () => {
    observer.disconnect();
    media.removeEventListener("change", followSystem);
    window.removeEventListener("storage", followStorage);
  };
}

function currentTheme(): ResolvedTheme {
  return document.documentElement.dataset.resolvedTheme === "light" ? "light" : "dark";
}

function serverTheme(): ResolvedTheme {
  return "dark";
}

export function useResolvedTheme(): readonly [ResolvedTheme, (mode: AppearanceMode) => void] {
  const theme = useSyncExternalStore(subscribe, currentTheme, serverTheme);
  const setMode = useCallback((mode: AppearanceMode) => {
    saveMode(mode);
    applyTheme(resolveTheme(mode), true);
  }, []);
  return [theme, setMode] as const;
}
