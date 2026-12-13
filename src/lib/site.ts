// ─── Your website address ────────────────────────────────────────────────
// The live address search engines use for every link, sitemap entry and
// preview. NEXT_PUBLIC_SITE_URL (in .env.local or your hosting dashboard)
// can override it, e.g. for a test deployment.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.uc-shop.online").replace(/\/+$/, "");

export const SITE_NAME = "UC Shop";

// Currency code for search engines (ISO 4217), matching CURRENCY in shop.ts.
export const CURRENCY_CODE = "USD";

// Optional: verification codes from Google Search Console, Bing Webmaster
// Tools and Yandex Webmaster (Yandex matters for Russian and Uzbek searches).
export const VERIFICATION = {
  google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
  bing: process.env.NEXT_PUBLIC_BING_VERIFICATION,
  yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
};

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
