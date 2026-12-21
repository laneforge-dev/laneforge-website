import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { HowItWorksPage } from "../HowItWorksPage";
import { storyScreens } from "./storyScreens";

function Page() {
  return (
    <SiteFrame page="how-it-works">
      <HowItWorksPage screens={storyScreens} localHref="/local" installHref="/install" />
    </SiteFrame>
  );
}

const meta = {
  title: "Site/How it works/Page",
  component: Page,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Dark: Story = { globals: { theme: "dark" } };

export const Light: Story = { globals: { theme: "light" } };
