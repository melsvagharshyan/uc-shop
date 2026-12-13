import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { isLocale, type Locale } from "./config";
import type { Dictionary } from "./dictionaries/en";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  en: () => import("./dictionaries/en").then((m) => m.default),
  ar: () => import("./dictionaries/ar").then((m) => m.default),
  id: () => import("./dictionaries/id").then((m) => m.default),
  "pt-BR": () => import("./dictionaries/pt-BR").then((m) => m.default),
  th: () => import("./dictionaries/th").then((m) => m.default),
  ru: () => import("./dictionaries/ru").then((m) => m.default),
  es: () => import("./dictionaries/es").then((m) => m.default),
  fr: () => import("./dictionaries/fr").then((m) => m.default),
  tr: () => import("./dictionaries/tr").then((m) => m.default),
  vi: () => import("./dictionaries/vi").then((m) => m.default),
  de: () => import("./dictionaries/de").then((m) => m.default),
  "zh-CN": () => import("./dictionaries/zh-CN").then((m) => m.default),
  "zh-HK": () => import("./dictionaries/zh-HK").then((m) => m.default),
  "zh-TW": () => import("./dictionaries/zh-TW").then((m) => m.default),
  ms: () => import("./dictionaries/ms").then((m) => m.default),
  uz: () => import("./dictionaries/uz").then((m) => m.default),
  my: () => import("./dictionaries/my").then((m) => m.default),
};

/** The current page's locale, read from the /[lang] URL segment. */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!isLocale(value)) notFound();
  return value;
}

export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()]();
}
