import type { StorybookConfig } from "@storybook/react-vite";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.tsx"],
  addons: ["@storybook/addon-docs", "@storybook/addon-a11y", "@storybook/addon-vitest"],
  framework: "@storybook/react-vite",
  storySorts: async (existing: unknown[] = []) => [
    ...existing,
    {
      method: "alphabetical",
      order: [
        "Site",
        [
          "Overview",
          ["Page"],
          "How it works",
          ["Page"],
          "Local by design",
          ["Page"],
          "Install",
          ["Page"],
          "Releases",
          ["Page", "Versions"],
          "Documents",
          ["Page"],
          "Not found",
          ["Page"],
          "Shell",
          ["Frame", "Topbar", "Sidebar", "Collapse sidebar", "Theme toggle"],
        ],
        "Building blocks",
        [
          "Foundations",
          ["Tokens"],
          "Primitives",
          ["Button", "Badge", "Kbd", "Card", "Separator", "Tooltip", "UnderlineTabs", "*"],
          "Motion",
          ["CrossFade"],
          "Components",
          ["Eyebrow", "StatusDot", "Segmented", "KpiStrip", "Callout", "EmptyState", "Hint", "IconAction", "CopyButton", "CommandBlock", "*"],
        ],
      ],
    },
  ],
  viteFinal: (viteConfig) =>
    mergeConfig(viteConfig, {
      plugins: [tailwindcss()],
      resolve: { alias: { "@": path.resolve(import.meta.dirname, "../src") } },
    }),
};

export default config;
