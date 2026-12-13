import type { Metadata, Viewport } from "next";
import { Inter, Rajdhani } from "next/font/google";
import { languageAlternates, LOCALES, localeInfo } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { absoluteUrl, SITE_NAME, SITE_URL, VERIFICATION } from "@/lib/site";
import "../globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext", "cyrillic", "vietnamese"],
});

const rajdhani = Rajdhani({
  variable: "--font-rajdhani",
  subsets: ["latin"],
  weight: ["600", "700"],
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
      className={`${inter.variable} ${rajdhani.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
