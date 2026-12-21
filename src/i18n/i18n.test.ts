import { describe, expect, it } from "vitest";
import config from "../../astro.config.mjs";
import { defaultLang, getPathWithoutLocale, languages, t, toLang, type Lang } from ".";
import { resources } from "./resources";

describe("i18n config", () => {
  it("matches the locales in astro.config", () => {
    expect(config.i18n?.defaultLocale).toBe(defaultLang);
    expect(config.i18n?.locales).toEqual(Object.keys(languages));
    expect(Object.keys(resources)).toEqual(Object.keys(languages));
  });
});

describe("t", () => {
  it("returns the English message", () => {
    expect(t("notFound.title")).toBe("Page not found");
  });

  it("keeps multi-line commands intact", () => {
    expect(t("install.windowsCommand")).toBe("git clone https://github.com/laneforge-dev/laneforge.git\ncd laneforge\n.\\install.ps1");
  });
});

describe("toLang", () => {
  it("falls back to the default language", () => {
    expect(toLang(undefined)).toBe(defaultLang);
    expect(toLang("xx")).toBe(defaultLang);
    expect(toLang("en")).toBe("en");
  });
});

describe("getPathWithoutLocale", () => {
  it("strips slashes for the default language", () => {
    expect(getPathWithoutLocale("/", "en")).toBe("");
    expect(getPathWithoutLocale("/features", "en")).toBe("features");
  });

  it("strips build output file names", () => {
    expect(getPathWithoutLocale("/index.html", "en")).toBe("");
    expect(getPathWithoutLocale("/features.html", "en")).toBe("features");
    expect(getPathWithoutLocale("/de/index.html", "de" as Lang)).toBe("");
    expect(getPathWithoutLocale("/de.html", "de" as Lang)).toBe("");
    expect(getPathWithoutLocale("/de/features.html", "de" as Lang)).toBe("features");
  });

  it("strips the locale prefix for other languages", () => {
    const other = "de" as Lang;
    expect(getPathWithoutLocale("/de", other)).toBe("");
    expect(getPathWithoutLocale("/de/features", other)).toBe("features");
  });
});
