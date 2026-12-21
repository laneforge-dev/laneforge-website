import { defaultLang, languages, type Lang } from "./languages";

function isLang(value: string | undefined): value is Lang {
  return value !== undefined && value in languages;
}

export function toLang(locale: string | undefined): Lang {
  return isLang(locale) ? locale : defaultLang;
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
