import en from "../locales/en.json";
import ar from "../locales/ar.json";
import 'dotenv/config';

const locales: any = { en, ar };
export const LANGUAGE = process.env.LANGUAGE || 'en';

export function translate(key: string) {
  return key.split('.').reduce((obj, part) => obj?.[part], locales[LANGUAGE]);
}