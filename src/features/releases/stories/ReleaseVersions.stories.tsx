import type { Meta, StoryObj } from "@storybook/react-vite";
import { useState } from "react";
import { expect, userEvent, within } from "storybook/test";
import { ReleaseVersionList } from "../ReleaseVersions";

const versions = [
  { id: "release-v0-1-0-alpha-4", tag: "v0.1.0-alpha.4", date: "Dec 17, 2026", badge: "Pre-release" },
  { id: "release-v0-1-0-alpha-3", tag: "v0.1.0-alpha.3", date: "Dec 12, 2026", badge: "Pre-release" },
  { id: "release-v0-1-0-alpha-2", tag: "v0.1.0-alpha.2", date: "Dec 4, 2026", badge: "Pre-release" },
  { id: "release-v0-1-0-alpha-1", tag: "v0.1.0-alpha.1", date: "Dec 4, 2026", badge: null },
];

function Pane() {
  const [current, setCurrent] = useState(versions[0].id);
  return (
    <div onClickCapture={(event) => event.preventDefault()} className="flex h-[360px] w-[232px] flex-col border-r border-divider bg-[color-mix(in_srgb,var(--surface)_48%,var(--bg))]">
      <ReleaseVersionList versions={versions} current={current} onSelect={setCurrent} />
    </div>
  );
}

const meta = {
  title: "Site/Releases/Versions",
  component: Pane,
} satisfies Meta<typeof Pane>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Dark: Story = {};

export const Light: Story = { globals: { theme: "light" } };

export const SelectVersion: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const older = canvas.getByRole("link", { name: /v0\.1\.0-alpha\.2/ });
    await userEvent.click(older);
    await expect(older).toHaveAttribute("aria-current", "location");
  },
};
