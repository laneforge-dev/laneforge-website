import type { MessageKey } from "@/i18n";

export type ScreenId = "home" | "laneChat" | "tasks" | "overlap" | "diff";

export interface ScreenImage {
  src: string;
  srcSet: string;
  width: number;
  height: number;
}

export interface Screen {
  id: ScreenId;
  light: ScreenImage;
  dark: ScreenImage;
}

export const screenIds: ScreenId[] = ["home", "laneChat", "tasks", "overlap", "diff"];

export const screenText: Record<ScreenId, { tab: MessageKey; alt: MessageKey; caption: MessageKey }> = {
  home: { tab: "screens.homeTab", alt: "screens.homeAlt", caption: "screens.homeCaption" },
  laneChat: { tab: "screens.laneChatTab", alt: "screens.laneChatAlt", caption: "screens.laneChatCaption" },
  tasks: { tab: "screens.tasksTab", alt: "screens.tasksAlt", caption: "screens.tasksCaption" },
  overlap: { tab: "screens.overlapTab", alt: "screens.overlapAlt", caption: "screens.overlapCaption" },
  diff: { tab: "screens.diffTab", alt: "screens.diffAlt", caption: "screens.diffCaption" },
};
