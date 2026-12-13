import type { MetadataRoute } from "next";
import { DEFAULT_LOCALE, languageAlternates, LOCALES } from "@/i18n/config";
import { absoluteUrl } from "@/lib/site";

// Lists every language version, each linking to all the others,
// so search engines find and index all 17 pages.
export default function sitemap(): MetadataRoute.Sitemap {
  const languages = {
    ...languageAlternates((code) => absoluteUrl(`/${code}`)),
    "x-default": absoluteUrl("/"),
  };
  return LOCALES.map(({ code }) => ({
    url: absoluteUrl(`/${code}`),
    changeFrequency: "weekly",
    priority: code === DEFAULT_LOCALE ? 1 : 0.9,
    alternates: { languages },
  }));
}
