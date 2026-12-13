import type { Metadata, Viewport } from "next";
import { Exo_2, Inter, Noto_Sans_Arabic, Noto_Sans_Myanmar, Noto_Sans_Thai } from "next/font/google";
import { languageAlternates, LOCALES, localeInfo } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { absoluteUrl, SITE_NAME, SITE_URL, VERIFICATION } from "@/lib/site";
import "../globals.css";

// Body text: Inter, very easy to read on screens.
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic", "vietnamese"],
});

// Headings: Exo 2, a bold gaming look that also has Cyrillic and Vietnamese
// letters, so Russian, Uzbek and Vietnamese headings match the others.
const exo = Exo_2({
  variable: "--font-exo",
  subsets: ["latin", "latin-ext", "cyrillic", "vietnamese"],
});

// Inter has no Arabic, Thai or Burmese letters. These fill the gap; the
// browser only downloads one when a page actually uses that script.
const notoArabic = Noto_Sans_Arabic({ variable: "--font-noto-ar", subsets: ["arabic"], preload: false });
const notoThai = Noto_Sans_Thai({ variable: "--font-noto-th", subsets: ["thai"], preload: false });
const notoMyanmar = Noto_Sans_Myanmar({
  variable: "--font-noto-my",
  subsets: ["myanmar"],
  weight: ["400", "600", "700"],
  preload: false,
});

export async function generateStaticParams() {
  return LOCALES.map(({ code }) => ({ lang: code }));
}

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const info = localeInfo(locale);
  const url = absoluteUrl(`/${locale}`);

  return {
    metadataBase: new URL(SITE_URL),
    title: t.meta.title,
    description: t.meta.description,
    keywords: t.meta.keywords,
    applicationName: SITE_NAME,
    category: "games",
    // One address per language, plus links to every other language version,
    // so each country's searchers are shown the page in their own language.
    alternates: {
      canonical: url,
      languages: {
        ...languageAlternates((code) => absoluteUrl(`/${code}`)),
        "x-default": absoluteUrl("/"),
      },
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      url,
      title: t.meta.title,
      description: t.meta.description,
      locale: info.og,
      alternateLocale: LOCALES.filter((l) => l.code !== locale).map((l) => l.og),
    },
    twitter: {
      card: "summary_large_image",
      title: t.meta.title,
      description: t.meta.description,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
    },
    verification: {
      google: VERIFICATION.google,
      yandex: VERIFICATION.yandex,
      other: VERIFICATION.bing ? { "msvalidate.01": VERIFICATION.bing } : undefined,
    },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = {
  themeColor: "#0b0f17",
};

export default async function RootLayout({ children }: LayoutProps<"/[lang]">) {
  const locale = await getLocale();
  return (
    <html
      lang={locale}
      dir={localeInfo(locale).dir}
      className={`${inter.variable} ${exo.variable} ${notoArabic.variable} ${notoThai.variable} ${notoMyanmar.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
