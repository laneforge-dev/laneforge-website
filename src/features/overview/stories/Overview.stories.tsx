import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { OverviewPage } from "../OverviewPage";

function Page() {
  return (
    <SiteFrame page="overview">
      <OverviewPage installHref="/install" howHref="/how-it-works" localHref="/local" />
    </SiteFrame>
  );
}

const meta = {
  title: "Site/Overview/Page",
  component: Page,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Dark: Story = { globals: { theme: "dark" } };

export const Light: Story = { globals: { theme: "light" } };

export const OnePrimaryAction: Story = {
  play: async ({ canvasElement }) => {
    await expect(canvasElement.querySelectorAll('[data-slot="button"][data-variant="default"]')).toHaveLength(1);
  },
};
