import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { NotFoundPage } from "../NotFoundPage";

function Page() {
  return (
    <SiteFrame page="other" title="Page not found">
      <NotFoundPage homeHref="/" />
    </SiteFrame>
  );
}

const meta = {
  title: "Site/Not found/Page",
  component: Page,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Dark: Story = {};

export const Light: Story = { globals: { theme: "light" } };
