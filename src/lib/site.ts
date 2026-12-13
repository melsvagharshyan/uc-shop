// ─── Your website address ────────────────────────────────────────────────
// Search engines need the real, public address of the site. Set it in a
// .env.local file (see .env.example) or in your hosting dashboard:
//   NEXT_PUBLIC_SITE_URL=https://your-domain.com
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/+$/, "");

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
