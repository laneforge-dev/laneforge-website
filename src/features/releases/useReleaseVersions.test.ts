import { describe, expect, it } from "vitest";
import { readReleaseVersions } from "./useReleaseVersions";

describe("readReleaseVersions", () => {
  it("reads tag, short date and badge from the rendered releases", () => {
    const root = document.createElement("div");
    root.innerHTML = `
      <article><h2 id="release-v2" data-release-version="v2">v2</h2><span data-release-badge="">Pre-release</span><time datetime="2026-12-17T10:00:00Z">December 17, 2026</time></article>
      <article><h2 id="release-v1" data-release-version="v1">v1</h2><time datetime="2026-12-04T10:00:00Z">December 4, 2026</time></article>
      <article><h2 data-release-version="v0">v0</h2></article>`;
    expect(readReleaseVersions(root, "en")).toEqual([
      { id: "release-v2", tag: "v2", date: "Dec 17, 2026", badge: "Pre-release" },
      { id: "release-v1", tag: "v1", date: "Dec 4, 2026", badge: null },
    ]);
  });
});
