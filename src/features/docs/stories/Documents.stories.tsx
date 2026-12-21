import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";
import { SiteFrame } from "@/components/shell/SiteFrame";
import type { DocumentId } from "@/lib/documents";
import { DocumentPage } from "../DocumentPage";
import { DocumentSource } from "../DocumentSource";

const sampleHtml = `<article data-document="" class="release-notes min-w-0 rounded-lg bg-raised/60 px-4 py-4" lang="en"><p>Laneforge is a local desktop application. It has no account, telemetry or analytics.</p><h2>Data stored locally</h2><ul><li>Repositories, sessions and settings live in <code>~/.laneforge/laneforge.db</code>.</li><li>Managed worktrees live under <code>~/.laneforge/worktrees</code>.</li></ul></article>`;

function Page({ id, documentHtml }: { id: DocumentId; documentHtml?: string }) {
  return (
    <SiteFrame page={id}>
      <DocumentPage id={id} documentHtml={documentHtml} source={<DocumentSource id={id} />} />
    </SiteFrame>
  );
}

const meta = {
  title: "Site/Documents/Page",
  component: Page,
  parameters: { layout: "fullscreen" },
  args: { id: "privacy", documentHtml: sampleHtml },
} satisfies Meta<typeof Page>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Privacy: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByRole("link", { name: "View PRIVACY.md on GitHub" })).toHaveAttribute("href", "https://github.com/laneforge-dev/laneforge/blob/main/PRIVACY.md");
    await expect(canvas.getByRole("heading", { name: "Data stored locally" })).toBeVisible();
  },
};

export const Light: Story = { globals: { theme: "light" } };

export const Fallback: Story = {
  args: { id: "contributing", documentHtml: undefined },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await expect(canvas.getByText("This page could not be loaded right now.")).toBeVisible();
    await expect(canvas.getAllByRole("link", { name: "View CONTRIBUTING.md on GitHub" })).toHaveLength(2);
  },
};
