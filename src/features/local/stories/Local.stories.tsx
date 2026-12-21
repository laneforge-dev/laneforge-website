import type { Meta, StoryObj } from "@storybook/react-vite";
import { SiteFrame, storyHrefs } from "@/components/shell/SiteFrame";
import { LocalPage } from "../LocalPage";

function Page() {
  return (
    <SiteFrame page="local">
      <LocalPage privacyHref={storyHrefs.privacy} />
    </SiteFrame>
  );
}

const meta = {
  title: "Site/Local by design/Page",
  component: Page,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Dark: Story = { globals: { theme: "dark" } };

export const Light: Story = { globals: { theme: "light" } };
