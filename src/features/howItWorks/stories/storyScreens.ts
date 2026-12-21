import diffDark from "@/assets/screenshots/diff-dark.png";
import diffLight from "@/assets/screenshots/diff-light.png";
import homeDark from "@/assets/screenshots/home-dark.png";
import homeLight from "@/assets/screenshots/home-light.png";
import laneChatDark from "@/assets/screenshots/lane-chat-dark.png";
import laneChatLight from "@/assets/screenshots/lane-chat-light.png";
import overlapDark from "@/assets/screenshots/overlap-dark.png";
import overlapLight from "@/assets/screenshots/overlap-light.png";
import tasksDark from "@/assets/screenshots/tasks-dark.png";
import tasksLight from "@/assets/screenshots/tasks-light.png";
import type { Screen, ScreenImage } from "../screenData";

function image(source: string | { src: string }): ScreenImage {
  const src = typeof source === "string" ? source : source.src;
  return { src, srcSet: src, width: 2208, height: 1242 };
}

export const storyScreens: Screen[] = [
  { id: "home", light: image(homeLight), dark: image(homeDark) },
  { id: "laneChat", light: image(laneChatLight), dark: image(laneChatDark) },
  { id: "tasks", light: image(tasksLight), dark: image(tasksDark) },
  { id: "overlap", light: image(overlapLight), dark: image(overlapDark) },
  { id: "diff", light: image(diffLight), dark: image(diffDark) },
];
