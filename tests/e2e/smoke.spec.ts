import { expect, test, type Page } from "@playwright/test";

const readClipboard = async (page: Page) =>
  (await page.evaluate(() => navigator.clipboard.readText())).replaceAll("\r\n", "\n");

test("home page renders the open-source project overview in English", async ({ page }) => {
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  await expect(page).toHaveTitle("Laneforge");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("link", { name: "Laneforge home" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 1, name: "One local cockpit for Claude Code and Codex." })).toBeVisible();
  await expect(page.locator("header").getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute(
    "href",
    "https://github.com/laneforge-dev/laneforge",
  );
  await expect(page.getByRole("link", { name: "View source on GitHub" })).toBeVisible();
  await expect(page.getByText("git clone https://github.com/laneforge-dev/laneforge.git", { exact: true })).toBeVisible();
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy" }).first().click();
  await expect(page.getByRole("button", { name: "Copied" }).first()).toBeVisible();
  expect(await readClipboard(page)).toBe(
    "git clone https://github.com/laneforge-dev/laneforge.git",
  );
  await expect(page.getByRole("heading", { level: 2, name: "Build Laneforge for macOS or Windows." })).toBeVisible();
  await expect(page.getByText(/coming soon/i)).toHaveCount(0);
  const install = page.locator("#install");
  const picker = install.getByRole("tablist", { name: "Installation platform" });
  const macosTab = picker.getByRole("tab", { name: "macOS" });
  const windowsTab = picker.getByRole("tab", { name: "Windows" });
  await expect(macosTab).toHaveAttribute("aria-selected", "true");
  await expect(install.getByRole("tabpanel", { name: "macOS" })).toContainText("macOS · Terminal · Build from source");
  await install.getByRole("button", { name: "Copy" }).click();
  expect(await readClipboard(page)).toBe(
    "git clone https://github.com/laneforge-dev/laneforge.git\ncd laneforge\n./install.sh",
  );
  await windowsTab.click();
  await expect(windowsTab).toHaveAttribute("aria-selected", "true");
  await expect(macosTab).toHaveAttribute("aria-selected", "false");
  await expect(install.getByRole("tabpanel", { name: "macOS" })).toBeHidden();
  const windowsPanel = install.getByRole("tabpanel", { name: "Windows" });
  await expect(windowsPanel).toContainText("Windows x64 · PowerShell · Build from source");
  await expect(windowsPanel).toContainText(".\\install.ps1");
  await install.getByRole("button", { name: /Copy|Copied/ }).click();
  expect(await readClipboard(page)).toBe(
    "git clone https://github.com/laneforge-dev/laneforge.git\ncd laneforge\n.\\install.ps1",
  );
  await windowsTab.press("ArrowLeft");
  await expect(macosTab).toBeFocused();
  await expect(macosTab).toHaveAttribute("aria-selected", "true");
  await macosTab.press("End");
  await expect(windowsTab).toHaveAttribute("aria-selected", "true");
  await expect(page.getByRole("link", { name: "Email us" })).toHaveAttribute("href", "mailto:info@laneforge.dev");
  await expect(page.getByRole("navigation", { name: "Project links" })).toBeVisible();
  await expect(page.getByRole("heading", { level: 2, name: "A desktop app with a local host. No cloud control plane." })).toBeVisible();
  await expect(page.getByRole("img", { name: /Laneforge Cockpit/ })).toBeVisible();
  await page.getByRole("button", { name: "Next screenshot" }).click();
  await expect(page.getByRole("img", { name: /Laneforge attention queue/ })).toBeVisible();
  await page.getByRole("region", { name: "Laneforge screenshots" }).press("ArrowRight");
  await expect(page.getByRole("img", { name: /Laneforge Conflict Radar/ })).toBeVisible();
  await page.getByRole("region", { name: "Laneforge screenshots" }).press("ArrowRight");
  await expect(page.getByRole("img", { name: /Laneforge diff view/ })).toBeVisible();
  await page.getByRole("button", { name: "Next screenshot" }).click();
  await expect(page.getByRole("img", { name: /Laneforge cost dashboard/ })).toBeVisible();
  await page.getByRole("button", { name: "Next screenshot" }).click();
  await expect(page.getByRole("img", { name: /Laneforge optimization dashboard/ })).toBeVisible();
  const featuresLink = page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Features" });
  await featuresLink.click();
  await expect(featuresLink).toHaveAttribute("aria-current", "location");

  const palettes = page.locator("[data-palette-gallery]");
  await expect(palettes.locator("[data-palette-card]")).toHaveCount(9);
  await expect(palettes.getByRole("heading", { name: "Catppuccin Latte / Macchiato" })).toBeVisible();
});

test("home page stays in English for other browser languages", async ({ browser }) => {
  const context = await browser.newContext({ locale: "de-DE" });
  const page = await context.newPage();
  const response = await page.goto("/");
  expect(response?.status()).toBe(200);
  expect(new URL(page.url()).pathname).toBe("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await context.close();
});

test("theme toggle follows the system theme and persists the choice", async ({ browser }) => {
  const context = await browser.newContext({ colorScheme: "dark" });
  const page = await context.newPage();

  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("data-resolved-theme", "dark");

  const toggle = page.getByRole("button", { name: "Use light theme" });
  await toggle.click();
  await expect(page.locator("html")).toHaveAttribute("data-resolved-theme", "light");
  await expect(page.getByRole("button", { name: "Use dark theme" })).toBeVisible();
  expect(await page.evaluate(() => window.localStorage.getItem("laneforge.theme"))).toBe("light");

  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-resolved-theme", "light");
  await context.close();
});

for (const path of ["/imprint", "/privacy", "/does-not-exist"]) {
  test(`${path} serves the 404 page`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
  });
}
