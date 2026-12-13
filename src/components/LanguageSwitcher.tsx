"use client";

import { useEffect, useRef, useState } from "react";
import { LOCALE_COOKIE, LOCALES, type Locale } from "@/i18n/config";

// Remember the choice for a year, so the next visit opens in this language.
function remember(code: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${code}; path=/; max-age=31536000; samesite=lax`;
}

export default function LanguageSwitcher({ current, label }: { current: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const currentName = LOCALES.find((l) => l.code === current)?.name;

  useEffect(() => {
    if (!open) return;
    const onClick = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-label={label}
        className="flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-3 py-2 text-sm font-medium text-white transition hover:bg-white/10"
      >
        <svg viewBox="0 0 24 24" className="h-4 w-4 text-amber-300" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3Z" />
        </svg>
        <span className="hidden max-w-[120px] truncate sm:inline">{currentName}</span>
        <span className="uppercase sm:hidden">{current.split("-")[0]}</span>
        <svg
          viewBox="0 0 20 20"
          className={`h-3.5 w-3.5 opacity-60 transition-transform ${open ? "rotate-180" : ""}`}
          fill="currentColor"
        >
          <path d="M5.3 7.3 10 12l4.7-4.7 1.4 1.4L10 14.8 3.9 8.7z" />
        </svg>
      </button>

      {open && (
        <ul
          role="listbox"
          aria-label={label}
          className="absolute end-0 top-full z-50 mt-2 max-h-[70vh] w-60 overflow-y-auto rounded-2xl border border-white/15 bg-[#121821]/95 p-1.5 shadow-2xl shadow-black/60"
        >
          {LOCALES.map((l) => {
            const active = l.code === current;
            return (
              <li key={l.code} role="option" aria-selected={active}>
                <a
                  href={`/${l.code}`}
                  lang={l.code}
                  dir={l.dir}
                  onClick={() => remember(l.code)}
                  className={`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm transition ${
                    active ? "bg-amber-400/15 font-semibold text-amber-300" : "text-white/80 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  {l.name}
                  {active && <span aria-hidden="true">✓</span>}
                </a>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
