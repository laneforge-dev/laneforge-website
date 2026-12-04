import { describe, expect, it } from "vitest";
import { pageTitle, site } from "./site";

describe("pageTitle", () => {
  it("returns the site name without a page title", () => {
    expect(pageTitle()).toBe(site.name);
    expect(pageTitle("   ")).toBe(site.name);
  });

  it("appends the site name to a page title", () => {
    expect(pageTitle("Page not found")).toBe("Page not found · Laneforge");
  });
});
