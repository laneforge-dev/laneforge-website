import { afterEach, describe, expect, it, vi } from "vitest";
import { appearanceStorageKey, applyTheme, readMode, resolveTheme, saveMode, themeTransitionAttribute } from "./theme";

describe("appearance mode", () => {
  it("defaults_to_system", () => {
    expect(readMode()).toBe("system");
  });

  it("round_trips_a_saved_mode", () => {
    saveMode("light");
    expect(window.localStorage.getItem(appearanceStorageKey)).toBe('{"mode":"light"}');
    expect(readMode()).toBe("light");
  });

  it("ignores_unknown_values", () => {
    window.localStorage.setItem(appearanceStorageKey, "{broken");
    expect(readMode()).toBe("system");
  });

  it("resolves_explicit_modes_directly", () => {
    expect(resolveTheme("dark")).toBe("dark");
    expect(resolveTheme("light")).toBe("light");
  });

  it("applies_the_theme_to_the_root", () => {
    applyTheme("light");
    expect(document.documentElement.dataset.theme).toBe("light");
    expect(document.documentElement.dataset.resolvedTheme).toBe("light");
  });
});

describe("animated theme change", () => {
  afterEach(() => {
    Reflect.deleteProperty(document, "startViewTransition");
    vi.unstubAllGlobals();
  });

  function fakeViewTransitions() {
    let finish = () => undefined as void;
    const finished = new Promise<void>((resolve) => {
      finish = resolve;
    });
    const start = vi.fn((update: () => void) => {
      update();
      return { finished, ready: Promise.resolve(), updateCallbackDone: Promise.resolve(), skipTransition: vi.fn() };
    });
    Object.defineProperty(document, "startViewTransition", { configurable: true, value: start });
    return { start, finish: () => finish() };
  }

  it("cross_fades_through_a_view_transition_and_cleans_up", async () => {
    document.documentElement.dataset.resolvedTheme = "dark";
    const transitions = fakeViewTransitions();

    applyTheme("light", true);

    expect(transitions.start).toHaveBeenCalledTimes(1);
    expect(document.documentElement.dataset.resolvedTheme).toBe("light");
    expect(document.documentElement).toHaveAttribute(themeTransitionAttribute);
    transitions.finish();
    await Promise.resolve();
    await Promise.resolve();
    expect(document.documentElement).not.toHaveAttribute(themeTransitionAttribute);
  });

  it("switches_at_once_when_the_user_prefers_reduced_motion", () => {
    document.documentElement.dataset.resolvedTheme = "dark";
    vi.stubGlobal("matchMedia", (query: string) => ({ matches: query.includes("prefers-reduced-motion"), media: query, addEventListener() {}, removeEventListener() {} }));
    const transitions = fakeViewTransitions();

    applyTheme("light", true);

    expect(transitions.start).not.toHaveBeenCalled();
    expect(document.documentElement.dataset.resolvedTheme).toBe("light");
  });

  it("switches_at_once_without_view_transition_support", () => {
    document.documentElement.dataset.resolvedTheme = "light";

    applyTheme("dark", true);

    expect(document.documentElement.dataset.resolvedTheme).toBe("dark");
    expect(document.documentElement).not.toHaveAttribute(themeTransitionAttribute);
  });
});
