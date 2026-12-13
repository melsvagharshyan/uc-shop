import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { PACKS, TELEGRAM_URL } from "@/lib/shop";
import { absoluteUrl, CURRENCY_CODE, SITE_NAME } from "@/lib/site";

/**
 * Structured data (JSON-LD) that tells search engines what this page is:
 * an online store selling PUBG Mobile UC packs at these prices, with these
 * questions and answers. It can make results show prices and extra details.
 */
export default function StructuredData({ locale, t }: { locale: Locale; t: Dictionary }) {
  const pageUrl = absoluteUrl(`/${locale}`);
  const storeId = absoluteUrl("/#store");
  const prices = PACKS.map((p) => p.price);

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "OnlineStore",
        "@id": storeId,
        name: SITE_NAME,
        url: absoluteUrl("/"),
        logo: absoluteUrl("/icon.svg"),
        description: t.meta.description,
        sameAs: [TELEGRAM_URL],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          url: TELEGRAM_URL,
          availableLanguage: ["en", "ar", "id", "pt", "th", "ru", "es", "fr", "tr", "vi", "de", "zh", "ms", "uz", "my"],
        },
      },
      {
        "@type": "WebSite",
        "@id": absoluteUrl("/#website"),
        name: SITE_NAME,
        url: absoluteUrl("/"),
        publisher: { "@id": storeId },
        inLanguage: locale,
      },
      {
        "@type": "WebPage",
        "@id": `${pageUrl}#webpage`,
        url: pageUrl,
        name: t.meta.title,
        description: t.meta.description,
        inLanguage: locale,
        isPartOf: { "@id": absoluteUrl("/#website") },
      },
      {
        "@type": "Product",
        "@id": `${pageUrl}#uc`,
        name: "PUBG Mobile UC",
        description: t.meta.description,
        image: absoluteUrl(`/${locale}/opengraph-image`),
        category: "Video game currency",
        brand: { "@type": "Brand", name: "PUBG MOBILE" },
        offers: {
          "@type": "AggregateOffer",
          priceCurrency: CURRENCY_CODE,
          lowPrice: Math.min(...prices),
          highPrice: Math.max(...prices),
          offerCount: PACKS.length,
          offers: PACKS.map((p) => ({
            "@type": "Offer",
            name: `${(p.uc + p.bonus).toLocaleString("en-US")} UC`,
            price: p.price,
            priceCurrency: CURRENCY_CODE,
            availability: "https://schema.org/InStock",
            url: `${pageUrl}#packs`,
            seller: { "@id": storeId },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: locale,
        mainEntity: t.faq.items.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      // "<" is escaped so the text can never close the script tag early
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
