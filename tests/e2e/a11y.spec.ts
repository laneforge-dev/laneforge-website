import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const pages = ["/", "/how-it-works", "/local", "/install", "/releases", "/contributing", "/privacy", "/does-not-exist"];
const themes = ["light", "dark"] as const;

async function settle(page: Page) {
  await page.evaluate(async () => {
    await document.fonts.ready;
    await Promise.all(document.getAnimations().map((animation) => animation.finished.catch(() => undefined)));
  });
}

for (const theme of themes) {
  test.describe(`${theme} theme`, () => {
    test.use({ colorScheme: theme, reducedMotion: "reduce" });

    for (const path of pages) {
      test(`${path} has no accessibility violations`, async ({ page }) => {
        await page.goto(path);
        await expect(page.locator("html")).toHaveAttribute("data-resolved-theme", theme);
        await settle(page);
        const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
        expect(results.violations.map(({ id, nodes }) => ({ id, targets: nodes.map((node) => node.target.join(" ")) }))).toEqual([]);
      });
    }
  });
}

for (const path of pages) {
  test(`${path} shows at most one primary action`, async ({ page }) => {
    await page.goto(path);
    expect(await page.locator('[data-slot="button"][data-variant="default"]:visible').count()).toBeLessThanOrEqual(1);
  });
}
