import { expect, test } from "@playwright/test";

test("releases page lists the GitHub releases and is reachable from the navigation", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Releases" }).click();

  await expect(page).toHaveURL(/\/releases$/);
  await expect(page).toHaveTitle("Releases · Laneforge");
  await expect(page.getByRole("heading", { level: 1, name: "Releases" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Releases" })).toHaveAttribute(
    "aria-current",
    "page",
  );

  const headings = page.getByRole("heading", { level: 2 });
  await expect(headings).toHaveText(["v0.1.0-alpha.2", "v0.1.0-alpha.1"]);
  const latest = page.getByRole("article", { name: "v0.1.0-alpha.2" });
  await expect(latest.locator("time")).toHaveText("December 3, 2026");
  await expect(latest.getByText("Pre-release", { exact: true })).toBeVisible();
  await expect(latest.getByRole("heading", { level: 3, name: "Windows" })).toBeVisible();
  await expect(page.getByText("Draft notes")).toHaveCount(0);

  await latest.getByRole("link", { name: "v0.1.0-alpha.2", exact: true }).focus();
  await page.keyboard.press("Tab");
  await expect(latest.getByRole("link", { name: "installer docs" })).toBeFocused();
  await expect(latest.getByRole("link", { name: "installer docs" })).toHaveAttribute(
    "href",
    "https://github.com/laneforge-dev/laneforge/blob/main/docs/install.md",
  );

  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await expect(latest.getByText("powershell", { exact: true })).toBeVisible();
  await latest.getByRole("button", { name: "Copy" }).click();
  await expect(latest.getByRole("button", { name: "Copied" })).toBeVisible();
  expect((await page.evaluate(() => navigator.clipboard.readText())).replaceAll("\r\n", "\n")).toBe(
    "irm https://laneforge.dev/install.ps1 | iex\nlaneforge",
  );
});

test("the versions pane lists every release and marks the one in view", async ({ page }) => {
  await page.goto("/releases");
  const versions = page.getByRole("navigation", { name: "Versions" });
  await expect(versions.getByRole("link")).toHaveCount(2);
  await expect(versions.getByRole("link").first()).toContainText("v0.1.0-alpha.2");
  await expect(versions.getByRole("link").first()).toHaveAttribute("aria-current", "location");
  await expect(page.getByRole("navigation", { name: "Primary navigation" }).getByRole("group", { name: "Versions" })).toHaveCount(0);

  const older = versions.getByRole("link", { name: /v0\.1\.0-alpha\.1/ });
  await expect(older).toHaveAttribute("href", "#release-v0-1-0-alpha-1");
  await older.click();
  await expect(page).toHaveURL(/#release-v0-1-0-alpha-1$/);
  await expect(older).toHaveAttribute("aria-current", "location");

  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Install" }).click();
  await expect(page).toHaveURL(/\/install$/);
});
