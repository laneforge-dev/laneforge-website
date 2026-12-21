import en from "./messages.en.json";
import type { Lang } from "./languages";

export const messages = en;

export const resources: Record<Lang, typeof en> = { en };

export type MessageKey = keyof typeof messages;
