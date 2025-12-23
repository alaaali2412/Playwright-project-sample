import en from "../locales/en.json";
import ar from "../locales/ar.json";

const locales: any = { en, ar };

export function t(key: string, locale: string) {
  return locales[locale][key];
}