import { expect, test, type Page } from "@playwright/test";

const readClipboard = async (page: Page) =>
  (await page.evaluate(() => navigator.clipboard.readText())).replaceAll("\r\n", "\n");

const hydrated = (page: Page) => page.waitForFunction(() => document.querySelector("astro-island[ssr]") === null);

const pages = [
  { path: "/", title: "Laneforge", nav: "Overview" },
  { path: "/how-it-works", title: "How it works", nav: "How it works" },
  { path: "/local", title: "Local by design", nav: "Local by design" },
  { path: "/install", title: "Install", nav: "Install" },
  { path: "/releases", title: "Releases", nav: "Releases" },
  { path: "/contributing", title: "Contributing guide", nav: "Contributing guide" },
  { path: "/privacy", title: "Privacy", nav: "Privacy" },
];

for (const { path, title, nav } of pages) {
  test(`${path} shows its page in the shell`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    await expect(page.locator("html")).toHaveAttribute("lang", "en");
    await expect(page.getByRole("heading", { level: 1, name: title, exact: true })).toBeVisible();
    await expect(page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: nav, exact: true })).toHaveAttribute("aria-current", "page");
  });
}

test("overview tells the calm, local lane story", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Laneforge");
  await expect(page.getByRole("heading", { level: 2, name: "Calm, local control for agents working in parallel." })).toBeVisible();
  await expect(page.getByRole("figure", { name: "Laneforge Home with demo lanes" })).toBeVisible();
  await expect(page.getByRole("group", { name: "Project facts" })).toBeVisible();
  await expect(page.getByRole("link", { name: "Install Laneforge" })).toHaveAttribute("href", "/install");
  await expect(page.locator("header").getByRole("link", { name: "GitHub", exact: true })).toHaveAttribute("href", "https://github.com/laneforge-dev/laneforge");
  const project = page.getByRole("navigation", { name: "Primary navigation" }).getByRole("group", { name: "Project" });
  await expect(project.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "mailto:info@laneforge.dev");
});

test("how it works walks through every step", async ({ page }) => {
  await page.goto("/how-it-works");
  for (const [index, title] of ["Describe the task", "Start a lane", "Let the agents work", "Step in when it needs you", "Catch overlaps early", "Review and merge"].entries()) {
    const section = page.getByRole("region", { name: title });
    await expect(section.getByText(`Step ${index + 1}`)).toBeVisible();
    await expect(section.getByRole("figure", { name: `Example: ${title}` })).toBeVisible();
  }
  await expect(page.getByRole("link", { name: "Install Laneforge" })).toHaveAttribute("href", "/install");
});

test("overview command copies the clone command", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy" }).first().click();
  await expect(page.getByRole("button", { name: "Copied" }).first()).toBeVisible();
  expect(await readClipboard(page)).toBe("git clone https://github.com/laneforge-dev/laneforge.git");
});

test("install switches platforms and copies the commands", async ({ page }) => {
  await page.goto("/install");
  await hydrated(page);
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  const picker = page.getByRole("radiogroup", { name: "Installation platform" });
  await expect(picker.getByRole("radio", { name: "macOS" })).toHaveAttribute("aria-checked", "true");
  await expect(page.getByRole("region", { name: "macOS" })).toContainText("macOS · Terminal");
  await page.getByRole("button", { name: "Copy" }).click();
  expect(await readClipboard(page)).toBe("git clone https://github.com/laneforge-dev/laneforge.git\ncd laneforge\n./install.sh");

  await picker.getByRole("radio", { name: "Windows" }).click();
  const windows = page.getByRole("region", { name: "Windows" });
  await expect(windows).toContainText("Windows · PowerShell");
  await page.getByRole("button", { name: /Copy|Copied/ }).click();
  expect(await readClipboard(page)).toBe("git clone https://github.com/laneforge-dev/laneforge.git\ncd laneforge\n.\\install.ps1");
});

test("how it works shows the app screens and enlarges them", async ({ page }) => {
  await page.goto("/how-it-works");
  await hydrated(page);
  for (const image of [/Laneforge tasks board/, /Laneforge lane chat/, /Laneforge Home with five lanes/, /Laneforge overlap tab/, /Laneforge lane diff/]) {
    await expect(page.getByRole("img", { name: image }).first()).toBeAttached();
  }
  const enlarge = page.getByRole("button", { name: "Enlarge the Diff screenshot" });
  await enlarge.click();
  const dialog = page.getByRole("dialog", { name: "Diff" });
  await expect(dialog).toBeVisible();
  await expect(dialog.getByRole("img", { name: /Laneforge lane diff/ }).first()).toBeAttached();
  await page.keyboard.press("Escape");
  await expect(dialog).toHaveCount(0);
  await expect(enlarge).toBeFocused();
});

test("sidebar navigates between pages", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Local by design" }).click();
  await expect(page).toHaveURL(/\/local$/);
  await expect(page.getByRole("heading", { level: 1, name: "Local by design" })).toBeVisible();
});

test("sidebar collapses on desktop and opens as an overlay on phones", async ({ browser }) => {
  const desktop = await browser.newPage();
  await desktop.goto("/");
  await hydrated(desktop);
  const sidebar = desktop.locator("#site-sidebar");
  await expect(sidebar).toHaveAttribute("data-visible", "true");
  await desktop.getByRole("button", { name: "Hide navigation" }).click();
  await expect(sidebar).toHaveAttribute("data-visible", "false");
  await desktop.close();

  const context = await browser.newContext({ viewport: { width: 375, height: 812 } });
  const phone = await context.newPage();
  await phone.goto("/releases");
  await hydrated(phone);
  const overlay = phone.locator("#site-sidebar");
  await expect(overlay).toHaveAttribute("data-visible", "false");
  await phone.getByRole("button", { name: "Show navigation" }).click();
  await expect(overlay).toHaveAttribute("data-visible", "true");
  await expect(phone.getByRole("link", { name: "Releases" })).toHaveAttribute("aria-current", "page");
  await phone.keyboard.press("Escape");
  await expect(overlay).toHaveAttribute("data-visible", "false");
  await context.close();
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
  await hydrated(page);
  await expect(page.locator("html")).toHaveAttribute("data-resolved-theme", "dark");
  await page.getByRole("button", { name: "Use light theme" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-resolved-theme", "light");
  expect(await page.evaluate(() => window.localStorage.getItem("laneforge.appearance"))).toBe('{"mode":"light"}');
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-resolved-theme", "light");
  await context.close();
});

for (const path of ["/imprint", "/does-not-exist"]) {
  test(`${path} serves the 404 page`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1, name: "Page not found" })).toBeVisible();
  });
}

test("project documents render from the repository with a link to the source file", async ({ page }) => {
  await page.goto("/local");
  await hydrated(page);
  await page.getByRole("link", { name: "Read the privacy notes" }).click();
  await expect(page).toHaveURL(/\/privacy$/);
  await expect(page.getByRole("heading", { level: 2, name: "Data stored locally" })).toBeVisible();
  await expect(page.getByRole("link", { name: "View PRIVACY.md on GitHub" })).toHaveAttribute("href", "https://github.com/laneforge-dev/laneforge/blob/main/PRIVACY.md");

  await page.getByRole("navigation", { name: "Primary navigation" }).getByRole("link", { name: "Contributing guide" }).click();
  await expect(page).toHaveURL(/\/contributing$/);
  await expect(page.getByRole("heading", { level: 2, name: "Development setup" })).toBeVisible();
  await page.context().grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.getByRole("button", { name: "Copy" }).click();
  expect(await readClipboard(page)).toBe("./install.sh");
});
