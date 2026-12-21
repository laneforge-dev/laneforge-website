import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";
import { SiteFrame } from "@/components/shell/SiteFrame";
import { InstallPage } from "../InstallPage";

function Page() {
  return (
    <SiteFrame page="install">
      <InstallPage />
    </SiteFrame>
  );
}

const meta = {
  title: "Site/Install/Page",
  component: Page,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Dark: Story = { globals: { theme: "dark" } };

export const Light: Story = { globals: { theme: "light" } };

export const SwitchPlatform: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("radio", { name: "Windows" }));
    await expect(canvas.getByRole("region", { name: "Windows" })).toHaveTextContent("install.ps1");
  },
};
