import en from "./locales/en.json";
import ar from "./locales/ar.json";

const locales: any = { en, ar };

export function t(key: string, locale: string) {
  return key.split('.').reduce((obj, k) => (obj ? obj[k] : undefined), locales[locale]);
}