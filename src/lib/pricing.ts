import { cacheLife } from "next/cache";
import { localeInfo, type Locale } from "@/i18n/config";
import { PACKS, RATE_OVERRIDES } from "@/lib/shop";

// Used only if the exchange-rate service can't be reached (units per 1 USD).
const FALLBACK_RATES: Record<string, number> = {
  USD: 1, SAR: 3.75, IDR: 18400, BRL: 5.76, THB: 34, RUB: 82.6, MXN: 19.9, EUR: 0.93,
  TRY: 51.2, VND: 26100, CNY: 6.7, HKD: 7.83, TWD: 33.1, MYR: 4.17, UZS: 12200, MMK: 2110,
};

/** Market exchange rates from US dollars, refreshed every few hours. */
async function getUsdRates(): Promise<Record<string, number>> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as { result?: string; rates?: Record<string, number> };
    if (data.result !== "success" || !data.rates) throw new Error("bad response");
    return data.rates;
  } catch {
    return FALLBACK_RATES;
  }
}

// How prices look in each currency once converted. Prices are always
// rounded UP, so converting never lowers what you earn.
//   cents: 1.29 / 12.99 / 119 (cents below 100, whole numbers ending in 9 above)
//   whole: 109 / 999 / 2499  (whole numbers ending in 9)
//   large: 23,800 / 111,000  (currencies with big numbers)
const STYLE: Record<string, "cents" | "whole" | "large"> = {
  USD: "cents", EUR: "cents", BRL: "cents", SAR: "cents", MYR: "cents", MXN: "cents",
  HKD: "cents", TRY: "cents", CNY: "cents",
  RUB: "whole", THB: "whole", TWD: "whole",
  IDR: "large", VND: "large", UZS: "large", MMK: "large",
};

function roundUp(value: number, style: "cents" | "whole" | "large") {
  if (style === "cents" && value < 100) {
    // under 10: next 0.10 minus a cent (1.195 → 1.29); under 100: next whole minus a cent
    const step = value < 10 ? 0.1 : 1;
    let nice = Math.ceil(value / step - 1e-9) * step - 0.01;
    if (nice < value) nice += step;
    return Math.round(nice * 100) / 100;
  }
  if (style === "whole" || style === "cents") {
    const step = value < 100 ? 1 : value < 1000 ? 10 : 100;
    const nice = Math.ceil(value / step) * step;
    return step === 1 ? nice : nice - 1 >= value ? nice - 1 : nice + step - 1;
  }
  // large: keep 3 significant digits, e.g. 23,746 → 23,800
  const step = Math.pow(10, Math.max(0, Math.floor(Math.log10(value)) - 2));
  return Math.ceil(value / step) * step;
}

// A few currencies read better formatted the way their own country writes
// them: "$25.99" for Mexican pesos (not "25,99 MXN"), "NT$399" for Taiwan
// dollars (not a bare "$" that looks like US dollars).
const FORMAT_LOCALE: Record<string, string> = { MXN: "es-MX", TWD: "en-US" };

export type LocalPrice = { amount: number; label: string };

export type LocalPrices = {
  currency: string;
  /** Local price of each pack, by pack id */
  byPack: Record<string, LocalPrice>;
};

/** Every pack's price in the currency of the given language. */
export async function getLocalPrices(locale: Locale): Promise<LocalPrices> {
  const { currency } = localeInfo(locale);
  const rates = await getUsdRates();
  const rate = RATE_OVERRIDES[currency] ?? rates[currency] ?? FALLBACK_RATES[currency];
  // Unknown currency and no rate: show US dollars rather than a wrong number.
  const useCurrency = rate ? currency : "USD";
  const useRate = rate ?? 1;
  const style = STYLE[useCurrency] ?? "cents";
  const formatLocale = FORMAT_LOCALE[useCurrency] ?? locale;
  const format = (amount: number) => {
    const digits = Number.isInteger(amount) ? 0 : 2;
    return new Intl.NumberFormat(`${formatLocale}-u-nu-latn`, {
      style: "currency",
      currency: useCurrency,
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
    }).format(amount);
  };

  const byPack: Record<string, LocalPrice> = {};
  for (const pack of PACKS) {
    const amount = useCurrency === "USD" ? pack.price : roundUp(pack.price * useRate, style);
    byPack[pack.id] = { amount, label: format(amount) };
  }
  return { currency: useCurrency, byPack };
}
