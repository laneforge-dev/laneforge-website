import { useSyncExternalStore } from "react";

interface SidebarState {
  desktopHidden: boolean;
  overlayOpen: boolean;
}

const narrowQuery = "(max-width: 720px)";
let state: SidebarState = { desktopHidden: false, overlayOpen: false };
const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function setState(next: Partial<SidebarState>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

export function useSidebarState(): SidebarState {
  return useSyncExternalStore(subscribe, () => state, () => state);
}

function subscribeNarrow(listener: () => void) {
  const media = window.matchMedia(narrowQuery);
  media.addEventListener("change", listener);
  return () => media.removeEventListener("change", listener);
}

export function useNarrow(): boolean {
  return useSyncExternalStore(subscribeNarrow, () => window.matchMedia(narrowQuery).matches, () => false);
}

export function toggleSidebar(narrow: boolean) {
  if (narrow) {
    setState({ overlayOpen: !state.overlayOpen });
  } else {
    setState({ desktopHidden: !state.desktopHidden });
  }
}

export function closeOverlay() {
  if (state.overlayOpen) {
    setState({ overlayOpen: false });
  }
}

export function sidebarVisible({ desktopHidden, overlayOpen }: SidebarState, narrow: boolean): boolean {
  return narrow ? overlayOpen : !desktopHidden;
}
