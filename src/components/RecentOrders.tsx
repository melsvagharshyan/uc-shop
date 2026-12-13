import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { formatOrderDate, maskNickname, RECENT_ORDERS, type RecentOrder } from "@/lib/shop";
import UcImage from "./UcImage";

const AVATAR_COLORS = [
  "from-amber-400 to-orange-600",
  "from-sky-400 to-blue-600",
  "from-emerald-400 to-teal-600",
  "from-fuchsia-400 to-purple-600",
  "from-rose-400 to-red-600",
];

function Row({
  order,
  index,
  locale,
  delivered,
}: {
  order: RecentOrder;
  index: number;
  locale: string;
  delivered: string;
}) {
  const name = maskNickname(order.nickname);
  return (
    <li className="glass flex items-center gap-3 rounded-2xl px-4 py-3">
      <span
        className={`grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br text-sm font-bold text-white ${
          AVATAR_COLORS[index % AVATAR_COLORS.length]
        }`}
      >
        {name.slice(0, 1).toUpperCase()}
      </span>
      <div className="min-w-0 flex-1">
        <div className="truncate font-semibold text-white">{name}</div>
        <div className="text-xs text-white/50">{formatOrderDate(order.date, locale)} · {delivered} ✓</div>
      </div>
      <div className="flex items-center gap-1.5 rounded-xl bg-amber-400/10 px-3 py-1.5 font-display text-lg font-bold text-amber-300">
        <UcImage sizes="28px" className="w-6" />
        {order.uc.toLocaleString("en-US")}
      </div>
    </li>
  );
}

export default async function RecentOrders() {
  if (RECENT_ORDERS.length === 0) return null;
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);

  // Repeat short lists so the box is always full, then render the list twice
  // so the scroll loops with no visible jump.
  const repeats = Math.ceil(6 / RECENT_ORDERS.length);
  const orders = Array.from({ length: repeats }, () => RECENT_ORDERS).flat();
  const duration = `${Math.max(orders.length * 3.5, 15)}s`;

  return (
    <div className="ticker relative h-[360px] overflow-hidden">
      <div className="ticker-track flex flex-col" style={{ animationDuration: duration }}>
        <ul className="flex flex-col gap-3 pb-3">
          {orders.map((o, i) => (
            <Row key={i} order={o} index={i} locale={locale} delivered={t.recent.delivered} />
          ))}
        </ul>
        <ul className="ticker-copy flex flex-col gap-3 pb-3" aria-hidden="true">
          {orders.map((o, i) => (
            <Row key={i} order={o} index={i} locale={locale} delivered={t.recent.delivered} />
          ))}
        </ul>
      </div>
    </div>
  );
}
