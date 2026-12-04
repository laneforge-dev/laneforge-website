import { defaultLang, languages, ui, type Lang, type UiKey } from "./ui";

export function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

export function toLang(locale: string | undefined): Lang {
  return isLang(locale) ? locale : defaultLang;
}

export function useTranslations(lang: Lang) {
  const localized: Partial<Record<UiKey, string>> = ui[lang];
  return function t(key: UiKey): string {
    return localized[key] ?? ui[defaultLang][key];
  };
}

export function getPathWithoutLocale(pathname: string, lang: Lang): string {
  const segments = pathname
    .replace(/\.html$/, "")
    .split("/")
    .filter(Boolean);
  if (lang !== defaultLang && segments[0] === lang) segments.shift();
  if (segments.at(-1) === "index") segments.pop();
  return segments.join("/");
}
