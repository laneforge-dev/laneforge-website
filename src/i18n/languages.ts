export const languages = {
  en: "English",
} as const;

export type Lang = keyof typeof languages;

export const defaultLang: Lang = "en";

export const languageCookie = {
  name: "lang",
  maxAge: 31_536_000,
} as const;
