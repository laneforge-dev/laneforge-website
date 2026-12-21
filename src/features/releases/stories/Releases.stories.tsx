import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { ReleasesPage } from "../ReleasesPage";

function Page() {
  return (
    <SiteFrame page="releases">
      <ReleasesPage />
    </SiteFrame>
  );
}

const meta = {
  title: "Site/Releases/Page",
  component: Page,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Fallback: Story = {};

export const Light: Story = { globals: { theme: "light" } };
