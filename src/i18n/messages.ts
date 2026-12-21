import i18next from "i18next";
import ICU from "i18next-icu";
import { defaultLang, type Lang } from "./languages";
import { resources, type MessageKey } from "./resources";

export type MessageValues = Record<string, string | number | boolean | Date | null | undefined>;

const i18n = i18next.createInstance();

void i18n.use(new ICU()).init({
  lng: defaultLang,
  fallbackLng: defaultLang,
  resources: Object.fromEntries(Object.entries(resources).map(([lang, translation]) => [lang, { translation }])),
  keySeparator: false,
  nsSeparator: false,
  interpolation: { escapeValue: false },
  initAsync: false,
});

export function t(key: MessageKey, values?: MessageValues, lang: Lang = defaultLang): string {
  return i18n.t(key as never, { ...values, lng: lang } as never) as unknown as string;
}
