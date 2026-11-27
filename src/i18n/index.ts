import type { Locale } from "@/types";
import en, { type Dictionary } from "./en";
import hi from "./hi";
import mr from "./mr";

export const dictionaries: Record<Locale, Dictionary> = {
  en,
  hi,
  mr,
};

export const localeLabels: Record<Locale, string> = {
  en: "English",
  hi: "हिन्दी",
  mr: "मराठी",
};

export const locales: Locale[] = ["en", "hi", "mr"];

export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale] ?? en;
}

export type { Dictionary };
