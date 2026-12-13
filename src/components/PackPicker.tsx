"use client";

import { useEffect, useRef, useState } from "react";
import { CURRENCY, PACKS, telegramOrderLink, type UcPack } from "@/lib/shop";
import type { Dictionary } from "@/i18n/dictionaries/en";
import Airdrop from "./Airdrop";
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

// Cards tilt toward the mouse and a soft light follows it (mouse only,
// and never for people who turned on "reduce motion").
function tilt(e: React.PointerEvent<HTMLElement>) {
  if (e.pointerType !== "mouse") return;
  if (!window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width;
  const y = (e.clientY - r.top) / r.height;
  el.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
  el.style.setProperty("--rx", `${(0.5 - y) * 12}deg`);
  el.style.setProperty("--mx", `${x * 100}%`);
  el.style.setProperty("--my", `${y * 100}%`);
}

function untilt(e: React.PointerEvent<HTMLElement>) {
  e.currentTarget.style.setProperty("--rx", "0deg");
  e.currentTarget.style.setProperty("--ry", "0deg");
}

// UC amounts count up from 0 the first time the packs scroll into view.
// The page is first rendered with the real numbers (good for search engines).
function useCountUp() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(1);

  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    let first = true;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const visible = entry.intersectionRatio >= 0.25;
        if (first) {
          first = false;
          if (visible) return observer.disconnect(); // already on screen: no animation
          return setProgress(0);
        }
        if (!visible) return;
        observer.disconnect();
        const start = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - start) / 1100, 1);
          setProgress(1 - Math.pow(1 - p, 3));
          if (p < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      },
      { threshold: [0, 0.25] },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  const count = (n: number) => Math.round(n * progress).toLocaleString("en-US");
  return { ref, count };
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
  const { ref: gridRef, count } = useCountUp();

  return (
    <>
      <div ref={gridRef} className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
        {PACKS.map((pack, i) => {
          const active = selected?.id === pack.id;
          return (
            <button
              key={pack.id}
              type="button"
              onClick={() => setSelected(pack)}
              onPointerMove={tilt}
              onPointerLeave={untilt}
              aria-pressed={active}
              className={`pack-card group glass relative overflow-hidden rounded-3xl p-4 text-start hover:-translate-y-1 sm:p-6 ${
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
              <div className="pack-shine pointer-events-none absolute inset-0" />
              {active && <Airdrop className="absolute start-2 top-2 z-10 h-[72px] w-[52px] sm:start-3 sm:h-24 sm:w-[68px]" />}
              <CoinStack tier={i} />
              <div className="relative mt-3">
                <div className="font-display text-2xl font-bold leading-none text-white tabular-nums sm:text-3xl">
                  {count(pack.uc)}
                  <span className="ms-1 text-base text-amber-300 sm:text-lg">UC</span>
                </div>
                <div className="mt-1 h-5 text-xs font-semibold text-emerald-300 sm:text-sm">
                  {pack.bonus > 0 && fill(t.bonus, { n: count(pack.bonus) })}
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
            className="btn-gold btn-pulse flex items-center justify-center gap-3 rounded-2xl px-6 py-4 text-lg font-bold md:min-w-[300px]"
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
