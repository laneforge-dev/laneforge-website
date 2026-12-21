import type { Meta, StoryObj } from "@storybook/react-vite";
import { Moon } from "lucide-react";
import { expect, userEvent, within } from "storybook/test";
import { CommandBlock } from "@/components/CommandBlock";
import { CopyButton } from "@/components/CopyButton";
import { Hint } from "@/components/Hint";
import { IconAction } from "@/components/IconAction";
import { GitHubMark } from "@/components/icons/GitHubMark";
import { Button } from "@/components/ui/button";
import { Specimen, ThemePair } from "@/components/ui/stories/Specimen";

const meta = {
  title: "Building blocks/Components",
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const HintStory: Story = {
  name: "Hint",
  render: () => (
    <Hint label="Opens the repository">
      <Button variant="ghost">GitHub</Button>
    </Hint>
  ),
};

export const IconActionStory: Story = {
  name: "IconAction",
  render: () => (
    <Specimen label="Ghost and outlined">
      <IconAction label="GitHub" href="https://github.com/laneforge-dev/laneforge">
        <GitHubMark />
      </IconAction>
      <IconAction label="Use dark theme">
        <Moon aria-hidden="true" />
      </IconAction>
      <IconAction label="Use dark theme" outlined>
        <Moon aria-hidden="true" />
      </IconAction>
    </Specimen>
  ),
};

export const CopyButtonStory: Story = {
  name: "CopyButton",
  render: () => <CopyButton value="git clone https://github.com/laneforge-dev/laneforge.git" />,
  play: async ({ canvasElement }) => {
    Object.defineProperty(navigator, "clipboard", { value: { writeText: async () => undefined }, configurable: true });
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Copy" }));
    await expect(await canvas.findByRole("button", { name: "Copied" })).toBeVisible();
  },
};

export const CommandBlockStory: Story = {
  name: "CommandBlock",
  render: () => (
    <ThemePair>
      <CommandBlock label="macOS · Terminal" command={"git clone https://github.com/laneforge-dev/laneforge.git\ncd laneforge\n./install.sh"} />
    </ThemePair>
  ),
};
