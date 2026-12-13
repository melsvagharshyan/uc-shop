"use client";

import { useState } from "react";
import { CURRENCY, PACKS, telegramOrderLink, type UcPack } from "@/lib/shop";
import type { Dictionary } from "@/i18n/dictionaries/en";
import { TelegramIcon, UcCoin } from "./icons";

const fill = (text: string, values: Record<string, string>) =>
  text.replace(/\{(\w+)\}/g, (_, key) => values[key] ?? "");

// Coins fanned out behind the main coin: [x offset, y offset, rotation]
const BACK_COINS: [number, number, number][] = [
  [-26, 8, -20],
  [26, 8, 20],
  [-44, 20, -35],
  [44, 20, 35],
  [0, -14, 0],
];

function CoinStack({ tier }: { tier: number }) {
  const main = 44 + tier * 4; // the main coin grows with the pack size
  const back = BACK_COINS.slice(0, tier);
  return (
    <div className="relative mx-auto grid h-20 w-32 place-items-center">
      <div
        className="absolute rounded-full bg-amber-400/25 blur-2xl"
        style={{ width: main + tier * 10, height: main + tier * 10 }}
      />
      {back.map(([x, y, r], i) => (
        <UcCoin
          key={i}
          className="absolute h-9 w-9 brightness-75 drop-shadow-[0_4px_8px_rgba(0,0,0,.5)]"
          style={{ transform: `translate(${x}px, ${y}px) rotate(${r}deg)` }}
        />
      ))}
      <UcCoin
        className="relative drop-shadow-[0_8px_14px_rgba(0,0,0,.55)] transition-transform duration-300 group-hover:-translate-y-1 group-hover:rotate-6"
        style={{ width: main, height: main }}
      />
    </div>
  );
}

export default function PackPicker({
  t,
  languageName,
}: {
  t: Dictionary["packs"];
  languageName: string;
}) {
  const [selected, setSelected] = useState<UcPack | undefined>(PACKS[2]);
  const [playerId, setPlayerId] = useState("");

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {PACKS.map((pack, i) => {
          const active = selected?.id === pack.id;
          return (
            <button
              key={pack.id}
              type="button"
              onClick={() => setSelected(pack)}
              aria-pressed={active}
              className={`group glass relative overflow-hidden rounded-3xl p-4 text-start transition-all duration-300 hover:-translate-y-1 sm:p-6 ${
                active
                  ? "ring-2 ring-amber-400 shadow-[0_0_40px_-8px_rgba(251,191,36,.6)]"
                  : "hover:ring-1 hover:ring-white/30"
              }`}
            >
              {pack.tag && (
                <span className="absolute end-3 top-3 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-black sm:text-xs">
                  {t[pack.tag]}
                </span>
              )}
              <div
                className={`absolute -start-10 -top-10 h-32 w-32 rounded-full blur-3xl transition-opacity ${
                  active ? "bg-amber-400/40 opacity-100" : "bg-amber-400/20 opacity-0 group-hover:opacity-100"
                }`}
              />
              <CoinStack tier={i} />
              <div className="relative mt-3">
                <div className="font-display text-2xl font-bold leading-none text-white sm:text-3xl">
                  {pack.uc.toLocaleString("en-US")}
                  <span className="ms-1 text-base text-amber-300 sm:text-lg">UC</span>
                </div>
                <div className="mt-1 h-5 text-xs font-semibold text-emerald-300 sm:text-sm">
                  {pack.bonus > 0 && fill(t.bonus, { n: pack.bonus.toLocaleString("en-US") })}
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-lg font-bold text-white sm:text-xl">
                    {CURRENCY}
                    {pack.price}
                  </span>
                  <span
                    className={`grid h-6 w-6 place-items-center rounded-full border-2 transition-colors ${
                      active ? "border-amber-400 bg-amber-400" : "border-white/30"
                    }`}
                  >
                    {active && (
                      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 text-black" fill="currentColor">
                        <path d="M7.6 13.6 4 10l-1.4 1.4 5 5 10-10L16.2 5z" />
                      </svg>
                    )}
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Order panel */}
      <div className="glass-strong mt-6 rounded-3xl p-4 sm:p-6">
        <div className="flex flex-col gap-4 md:flex-row md:items-end">
          <label className="flex-1">
            <span className="mb-2 block text-sm font-medium text-white/70">
              {t.playerId} <span className="text-white/40">{t.optional}</span>
            </span>
            <input
              inputMode="numeric"
              placeholder={t.placeholder}
              value={playerId}
              onChange={(e) => setPlayerId(e.target.value.replace(/[^\d]/g, ""))}
              className="w-full rounded-2xl border border-white/15 bg-black/30 px-4 py-3.5 text-lg text-white placeholder:text-white/30 outline-none backdrop-blur transition focus:border-amber-400 focus:ring-4 focus:ring-amber-400/20"
            />
          </label>
          <a
            href={telegramOrderLink(selected, playerId, languageName)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-gold flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-lg font-bold md:min-w-[300px]"
          >
            <TelegramIcon className="h-6 w-6" />
            {selected ? (
              <>
                <span>{fill(t.buy, { uc: (selected.uc + selected.bonus).toLocaleString("en-US") })}</span>
                <span dir="ltr" className="rounded-lg bg-black/10 px-2 py-0.5">
                  {CURRENCY}
                  {selected.price}
                </span>
              </>
            ) : (
              t.order
            )}
          </a>
        </div>
        <p className="mt-3 text-center text-sm text-white/50 md:text-start">
          {t.hint}
        </p>
      </div>
    </>
  );
}
