// ─── Edit everything about your shop here ────────────────────────────────

export const TELEGRAM_USERNAME = "uc_shop_pubg_uc";
export const TELEGRAM_URL = `https://t.me/${TELEGRAM_USERNAME}`;

export const CURRENCY = "$";

export type UcPack = {
  id: string;
  uc: number;
  bonus: number;
  price: number;
  tag?: "popular" | "bestValue"; // label text comes from the translations
};

// Prices are placeholders: change them to your real prices.
export const PACKS: UcPack[] = [
  { id: "60", uc: 60, bonus: 0, price: 0.99 },
  { id: "325", uc: 300, bonus: 25, price: 4.99 },
  { id: "660", uc: 600, bonus: 60, price: 9.99, tag: "popular" },
  { id: "1800", uc: 1500, bonus: 300, price: 24.99 },
  { id: "3850", uc: 3000, bonus: 850, price: 49.99, tag: "bestValue" },
  { id: "8100", uc: 6000, bonus: 2100, price: 99.99 },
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
export function telegramOrderLink(pack?: UcPack, playerId?: string, languageName?: string) {
  if (!pack) return TELEGRAM_URL;
  const lines = [
    "Hi! I want to buy UC 🎮",
    `Pack: ${(pack.uc + pack.bonus).toLocaleString("en-US")} UC (${CURRENCY}${pack.price})`,
  ];
  if (playerId?.trim()) lines.push(`Player ID: ${playerId.trim()}`);
  if (languageName && languageName !== "English") lines.push(`Language: ${languageName}`);
  return `${TELEGRAM_URL}?text=${encodeURIComponent(lines.join("\n"))}`;
}
