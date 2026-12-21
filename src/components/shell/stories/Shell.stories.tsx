import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { SiteFrame, storyHrefs } from "../SiteFrame";
import { SiteSidebar } from "../SiteSidebar";
import { SiteTopbar } from "../SiteTopbar";
import { ThemeToggle } from "../ThemeToggle";

const meta = {
  title: "Site/Shell",
  parameters: { layout: "fullscreen" },
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Frame: Story = {
  render: () => (
    <SiteFrame page="other">
      <div className="p-8 text-[13px] text-muted-foreground">Content</div>
    </SiteFrame>
  ),
};

export const Topbar: Story = {
  render: () => (
    <>
      <SiteTopbar hrefs={storyHrefs} page="releases" />
      <div id="site-sidebar" />
    </>
  ),
};

export const Sidebar: Story = {
  render: () => (
    <div className="flex h-[560px]">
      <SiteSidebar hrefs={storyHrefs} page="releases" />
    </div>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: "Releases" })).toHaveAttribute("aria-current", "page");
  },
};

export const CollapseSidebar: Story = {
  name: "Collapse sidebar",
  render: () => (
    <SiteFrame page="other">
      <div className="p-8 text-[13px] text-muted-foreground">Content</div>
    </SiteFrame>
  ),
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Hide navigation" }));
    await expect(canvas.getByRole("button", { name: "Show navigation" })).toHaveAttribute("aria-expanded", "false");
    await userEvent.click(canvas.getByRole("button", { name: "Show navigation" }));
  },
};

export const Toggle: Story = {
  name: "Theme toggle",
  parameters: { layout: "centered" },
  render: () => <ThemeToggle />,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const root = document.documentElement;
    const before = root.dataset.resolvedTheme;
    await userEvent.click(canvas.getByRole("button"));
    await expect(root.dataset.resolvedTheme).not.toBe(before);
  },
};
