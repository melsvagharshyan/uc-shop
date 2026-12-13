// ─── Edit everything about your shop here ────────────────────────────────

export const TELEGRAM_USERNAME = "uc_pubg_online";
export const TELEGRAM_URL = `https://t.me/${TELEGRAM_USERNAME}`;

export const CURRENCY = "$";

// Pack prices below are in US dollars. Each language shows them converted
// to its own currency (set per language in src/i18n/config.ts) using
// exchange rates refreshed automatically every few hours.
//
// To use your own fixed rate for a currency instead of the market rate,
// add it here as "units per 1 US dollar", for example:
//   MMK: 4500,
export const RATE_OVERRIDES: Partial<Record<string, number>> = {};

export type UcPack = {
  id: string;
  uc: number;
  bonus: number;
  price: number;
  tag?: "popular" | "bestValue"; // label text comes from the translations
};

// Selling prices shown on the site.
export const PACKS: UcPack[] = [
  { id: "60", uc: 60, bonus: 0, price: 1.29 },
  { id: "325", uc: 300, bonus: 25, price: 5.99 },
  { id: "660", uc: 600, bonus: 60, price: 11.99, tag: "popular" },
  { id: "1800", uc: 1500, bonus: 300, price: 29.99 },
  { id: "3850", uc: 3000, bonus: 850, price: 59.99 },
  { id: "8100", uc: 6000, bonus: 2100, price: 114.99, tag: "bestValue" },
];

// ─── Recent orders (shown in the scrolling "Recent top-ups" list) ────────
// Add your REAL completed orders here: newest first. Write the full nickname;
// the site masks it automatically (e.g. "Melsik99" → "Me***99").
// The examples below only show how it looks: replace them before going live.
// If the list is empty, the section is hidden.
export type RecentOrder = { nickname: string; uc: number; date: string /* YYYY-MM-DD */ };

export const RECENT_ORDERS: RecentOrder[] = [
  { nickname: "Melsik99", uc: 660, date: "2026-12-13" },
  { nickname: "ArmKing", uc: 1800, date: "2026-12-13" },
  { nickname: "SniperGor", uc: 325, date: "2026-12-12" },
  { nickname: "NightWolf", uc: 3850, date: "2026-12-12" },
  { nickname: "Ani_777", uc: 60, date: "2026-12-11" },
  { nickname: "DavidPro", uc: 8100, date: "2026-12-11" },
  { nickname: "HeadShot21", uc: 660, date: "2026-12-10" },
];

// ─── Customer reviews (shown in the "Customer reviews" section) ──────────
// Only add REAL reviews customers sent you (for example on Telegram), in the
// customer's own words and language. Newest first. If the list is empty,
// the section is hidden.
//   name:    how the customer wants to be shown (first name or nickname)
//   country: optional two-letter country code, e.g. "AM", "RU", "TR"
//   rating:  1 to 5 stars
//   date:    YYYY-MM-DD
// Example:
//   { name: "Arman", country: "AM", rating: 5, text: "Got 660 UC in 10 minutes, thanks!", date: "2026-12-12" },
export type Review = { name: string; country?: string; rating: 1 | 2 | 3 | 4 | 5; text: string; date: string };

export const REVIEWS: Review[] = [];

export function maskNickname(nickname: string) {
  const name = nickname.trim();
  if (name.length <= 4) return `${name.slice(0, 1)}***`;
  return `${name.slice(0, 2)}***${name.slice(-2)}`;
}

export function formatOrderDate(date: string, locale = "en") {
  // "-u-nu-latn" keeps digits as 0–9 in every language
  return new Date(`${date}T00:00:00Z`).toLocaleDateString(`${locale}-u-nu-latn`, {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

// The order message stays in English so you can always read it; it also
// tells you which language the customer uses, so you can reply in it.
export function telegramOrderLink(
  pack?: UcPack,
  playerId?: string,
  languageName?: string,
  localPrice?: string,
) {
  if (!pack) return TELEGRAM_URL;
  const usd = `${CURRENCY}${pack.price}`;
  const price = localPrice && !localPrice.includes(usd) ? `${localPrice} ≈ ${usd}` : usd;
  const lines = [
    "Hi! I want to buy UC 🎮",
    `Pack: ${(pack.uc + pack.bonus).toLocaleString("en-US")} UC (${price})`,
  ];
  if (playerId?.trim()) lines.push(`Player ID: ${playerId.trim()}`);
  if (languageName && languageName !== "English") lines.push(`Language: ${languageName}`);
  return `${TELEGRAM_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
}
