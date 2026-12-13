// Languages offered, same set as the official PUBG Mobile website.
// (Its English NA / EU / SA variants share one English version here.)
// og: Open Graph locale for link previews. hreflang: language codes that
// tell search engines which version to show to which searchers.
// currency: prices in this language are shown converted to this currency.
export const LOCALES = [
  { code: "en", name: "English", dir: "ltr", og: "en_US", hreflang: ["en"], currency: "USD" },
  { code: "ar", name: "العربية", dir: "rtl", og: "ar_AR", hreflang: ["ar"], currency: "SAR" },
  { code: "id", name: "Bahasa Indonesia", dir: "ltr", og: "id_ID", hreflang: ["id"], currency: "IDR" },
  { code: "pt-BR", name: "Português (BR)", dir: "ltr", og: "pt_BR", hreflang: ["pt-BR", "pt"], currency: "BRL" },
  { code: "th", name: "ไทย", dir: "ltr", og: "th_TH", hreflang: ["th"], currency: "THB" },
  { code: "ru", name: "Русский", dir: "ltr", og: "ru_RU", hreflang: ["ru"], currency: "RUB" },
  { code: "es", name: "Español (Latam)", dir: "ltr", og: "es_LA", hreflang: ["es", "es-419"], currency: "MXN" },
  { code: "fr", name: "Français", dir: "ltr", og: "fr_FR", hreflang: ["fr"], currency: "EUR" },
  { code: "tr", name: "Türkçe", dir: "ltr", og: "tr_TR", hreflang: ["tr"], currency: "TRY" },
  { code: "vi", name: "Tiếng Việt", dir: "ltr", og: "vi_VN", hreflang: ["vi"], currency: "VND" },
  { code: "de", name: "Deutsch", dir: "ltr", og: "de_DE", hreflang: ["de"], currency: "EUR" },
  { code: "zh-CN", name: "简体中文", dir: "ltr", og: "zh_CN", hreflang: ["zh-CN", "zh-Hans"], currency: "CNY" },
  { code: "zh-HK", name: "繁體中文 (香港)", dir: "ltr", og: "zh_HK", hreflang: ["zh-HK", "zh-MO"], currency: "HKD" },
  { code: "zh-TW", name: "繁體中文 (台灣)", dir: "ltr", og: "zh_TW", hreflang: ["zh-TW", "zh-Hant"], currency: "TWD" },
  { code: "ms", name: "Bahasa Melayu", dir: "ltr", og: "ms_MY", hreflang: ["ms"], currency: "MYR" },
  { code: "uz", name: "Oʻzbek", dir: "ltr", og: "uz_UZ", hreflang: ["uz"], currency: "UZS" },
  { code: "my", name: "မြန်မာ", dir: "ltr", og: "my_MM", hreflang: ["my"], currency: "MMK" },
] as const;

export type Locale = (typeof LOCALES)[number]["code"];

export const DEFAULT_LOCALE: Locale = "en";
export const LOCALE_COOKIE = "NEXT_LOCALE";

export function isLocale(value: string): value is Locale {
  return LOCALES.some((l) => l.code === value);
}

export function localeInfo(code: Locale) {
  return LOCALES.find((l) => l.code === code)!;
}

/** Every language version of a page, for search engines (hreflang). */
export function languageAlternates(url: (code: Locale) => string) {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) for (const tag of l.hreflang) languages[tag] = url(l.code);
  return languages;
}

/** Picks the best supported locale from an Accept-Language header. */
export function matchLocale(acceptLanguage: string | null): Locale {
  if (!acceptLanguage) return DEFAULT_LOCALE;
  const wanted = acceptLanguage
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase(), q: q ? Number(q) : 1 };
    })
    .filter((x) => x.tag && x.tag !== "*")
    .sort((a, b) => b.q - a.q);

  for (const { tag } of wanted) {
    const exact = LOCALES.find((l) => l.code.toLowerCase() === tag);
    if (exact) return exact.code;
    const base = tag.split("-")[0];
    if (base === "zh") {
      if (tag.includes("hk") || tag.includes("mo")) return "zh-HK";
      if (tag.includes("tw") || tag.includes("hant")) return "zh-TW";
      return "zh-CN";
    }
    if (base === "pt") return "pt-BR";
    const byBase = LOCALES.find((l) => l.code.split("-")[0].toLowerCase() === base);
    if (byBase) return byBase.code;
  }
  return DEFAULT_LOCALE;
}
