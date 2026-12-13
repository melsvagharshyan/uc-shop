import Image from "next/image";
import PackPicker from "@/components/PackPicker";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import RecentOrders from "@/components/RecentOrders";
import { TelegramIcon, UcCoin } from "@/components/icons";
import { localeInfo } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { findImage } from "@/lib/images";
import StructuredData from "@/components/StructuredData";
import { PACKS, RECENT_ORDERS, TELEGRAM_URL, TELEGRAM_USERNAME } from "@/lib/shop";

/*
 * Real PUBG Mobile images: drop them into public/images/ with these names
 * (.webp, .png, .jpg, .jpeg or .avif all work). Missing ones fall back to gradients.
 *   bg         – full-page background, shown blurred
 *   hero       – wide key art behind the top banner
 *   character  – a character cut-out with a TRANSPARENT background (.png/.webp)
 *   banner     – wide image behind the "Recent top-ups" section
 */
function getImages() {
  return {
    bg: findImage("bg"),
    hero: findImage("hero"),
    character: findImage("character"),
    banner: findImage("banner"),
  };
}

const PERK_ICONS = ["⚡", "🛡️", "💬"];

export default async function Home() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const images = getImages();
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <StructuredData locale={locale} t={t} />
      {/* Page background */}
      <div className="page-bg fixed inset-0 -z-20 overflow-hidden">
        {images.bg && (
          <Image src={images.bg} alt="" fill sizes="100vw" className="scale-110 object-cover blur-md saturate-125" />
        )}
      </div>
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-black/40 via-[#0b0f17]/80 to-[#0b0f17]" />
      <div className="pointer-events-none fixed -start-40 top-20 -z-10 h-[500px] w-[500px] rounded-full bg-amber-500/20 blur-[120px]" />
      <div className="pointer-events-none fixed -end-40 bottom-0 -z-10 h-[500px] w-[500px] rounded-full bg-orange-600/15 blur-[120px]" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
        <nav className="glass mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-4 py-3">
          <a href="#" className="flex items-center gap-2">
            <UcCoin className="h-8 w-8" />
            <span className="font-display text-xl font-bold tracking-wide text-white">
              UC<span className="text-amber-400">SHOP</span>
            </span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-white/70 md:flex">
            <a href="#packs" className="hover:text-white">{t.nav.packs}</a>
            <a href="#how" className="hover:text-white">{t.nav.how}</a>
            <a href="#faq" className="hover:text-white">{t.nav.faq}</a>
          </div>
          <div className="flex items-center gap-2">
            <LanguageSwitcher current={locale} label={t.nav.language} />
            <a
              href={TELEGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-xl bg-[#229ED9] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#1c8cc2]"
            >
              <TelegramIcon className="h-4 w-4" />
              <span className="hidden sm:inline">{t.nav.contact}</span>
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6">
        {/* Hero */}
        <section className="relative mt-6 overflow-hidden rounded-[2rem] sm:mt-10">
          <div className="hero-bg absolute inset-0">
            {images.hero && (
              <Image
                src={images.hero}
                alt={t.about.title}
                fill
                preload
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="object-cover"
              />
            )}
          </div>
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent rtl:bg-gradient-to-l" />
          <div className="relative grid items-center gap-8 px-6 py-14 sm:px-12 sm:py-20 md:grid-cols-[1.2fr_1fr]">
            <div>
              <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-amber-200 sm:text-sm">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                {t.hero.badge}
              </span>
              <h1 className="font-display mt-5 text-5xl font-bold uppercase leading-[0.95] text-white sm:text-7xl">
                {t.hero.titleTop} <br />
                <span className="text-gold">{t.hero.titleAccent}</span>
              </h1>
              <p className="mt-5 max-w-md text-lg text-white/75">
                {t.hero.subtitle}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <a href="#packs" className="btn-gold rounded-2xl px-7 py-4 text-lg font-bold">
                  {t.hero.buyNow}
                </a>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass flex items-center gap-2 rounded-2xl px-6 py-4 text-lg font-semibold text-white transition hover:bg-white/15"
                >
                  <TelegramIcon className="h-5 w-5 text-[#3db3ec]" /><span dir="ltr">@{TELEGRAM_USERNAME}</span>
                </a>
              </div>
            </div>
            <div className="relative hidden h-72 md:block">
              <UcCoin className="float absolute end-16 top-0 h-44 w-44 drop-shadow-[0_20px_40px_rgba(251,191,36,.45)]" />
              <UcCoin className="float-delay absolute bottom-0 end-48 h-24 w-24 opacity-90 blur-[1px]" />
              <UcCoin className="float absolute bottom-10 end-0 h-16 w-16 opacity-80 blur-[2px]" />
            </div>
          </div>
          {images.character && (
            <div className="pointer-events-none absolute -bottom-2 end-0 h-[85%] w-[60%] opacity-40 md:end-6 md:h-[105%] md:w-[42%] md:opacity-100">
              <Image
                src={images.character}
                alt=""
                fill
                sizes="(min-width: 768px) 480px, 60vw"
                className="object-contain object-bottom drop-shadow-[0_20px_40px_rgba(0,0,0,.6)]"
              />
            </div>
          )}
        </section>

        {/* Perks */}
        <section className="mt-6 grid gap-3 sm:grid-cols-3">
          {t.perks.map((p, i) => (
            <div key={i} className="glass flex items-center gap-4 rounded-2xl p-4">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/10 text-2xl">{PERK_ICONS[i]}</span>
              <div>
                <div className="font-semibold text-white">{p.title}</div>
                <div className="text-sm text-white/60">{p.text}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Packs */}
        <section id="packs" className="scroll-mt-24 pt-16">
          <div className="mb-6 text-center">
            <h2 className="font-display text-4xl font-bold uppercase text-white sm:text-5xl">{t.packs.title}</h2>
            <p className="mt-2 text-white/60">{t.packs.subtitle}</p>
          </div>
          <PackPicker t={t.packs} languageName={localeInfo(locale).name} />
        </section>

        {/* Recent top-ups */}
        {RECENT_ORDERS.length > 0 && (
          <section id="recent" className="scroll-mt-24 pt-20">
            <div className="relative overflow-hidden rounded-[2rem]">
              <div className="hero-bg absolute inset-0">
                {images.banner && (
                  <Image src={images.banner} alt="" fill sizes="100vw" className="object-cover" />
                )}
              </div>
              <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
              <div className="relative grid items-center gap-8 p-6 sm:p-10 md:grid-cols-2">
                <div>
                  <span className="glass inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium text-emerald-300 sm:text-sm">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    {t.recent.badge}
                  </span>
                  <h2 className="font-display mt-4 text-4xl font-bold uppercase leading-none text-white sm:text-5xl">
                    {t.recent.titleA} <span className="text-gold">{t.recent.titleB}</span>
                  </h2>
                  <p className="mt-4 max-w-sm text-white/70">
                    {t.recent.text}
                  </p>
                  <a href="#packs" className="btn-gold mt-6 inline-block rounded-2xl px-6 py-3.5 font-bold">
                    {t.recent.cta}
                  </a>
                </div>
                <RecentOrders />
              </div>
            </div>
          </section>
        )}

        {/* How it works */}
        <section id="how" className="scroll-mt-24 pt-20">
          <h2 className="font-display mb-6 text-center text-4xl font-bold uppercase text-white sm:text-5xl">
            {t.how.title}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {t.how.steps.map((s, i) => (
              <div key={i} className="glass relative overflow-hidden rounded-3xl p-6">
                <span className="font-display absolute -end-2 -top-6 text-[110px] font-bold leading-none text-white/5">
                  {i + 1}
                </span>
                <span className="font-display grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-amber-300 to-orange-500 text-xl font-bold text-black">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-1 text-white/60">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 pt-20">
          <h2 className="font-display mb-6 text-center text-4xl font-bold uppercase text-white sm:text-5xl">{t.faq.title}</h2>
          <div className="space-y-3">
            {t.faq.items.map((f, i) => (
              <details key={i} className="glass group rounded-2xl px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white">
                  {f.q}
                  <span className="text-2xl text-amber-400 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-white/65">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* About: plain text for players and search engines */}
        <section id="about" className="mx-auto max-w-3xl pt-20">
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{t.about.title}</h2>
            <p className="mt-4 leading-relaxed text-white/70">{t.about.p1}</p>
            <p className="mt-3 leading-relaxed text-white/70">
              {t.about.p2
                .replace("{min}", Math.min(...PACKS.map((p) => p.uc + p.bonus)).toLocaleString("en-US"))
                .replace("{max}", Math.max(...PACKS.map((p) => p.uc + p.bonus)).toLocaleString("en-US"))}
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="pt-20">
          <div className="glass-strong relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:py-16">
            <div className="absolute left-1/2 top-0 h-40 w-[60%] -translate-x-1/2 rounded-full bg-[#229ED9]/30 blur-3xl" />
            <div className="relative">
              <h2 className="font-display text-4xl font-bold uppercase text-white sm:text-5xl">{t.cta.title}</h2>
              <p className="mx-auto mt-3 max-w-md text-white/65">
                {t.cta.text}
              </p>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-[#229ED9] px-7 py-4 text-lg font-bold text-white shadow-[0_10px_40px_-10px_#229ED9] transition hover:scale-[1.03] hover:bg-[#1c8cc2]"
              >
                <TelegramIcon className="h-6 w-6" /><span dir="ltr">@{TELEGRAM_USERNAME}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto mt-16 max-w-6xl px-6 pb-28 text-center text-xs text-white/40 sm:pb-10">
        {t.footer}
      </footer>

      {/* Floating Telegram button on mobile */}
      <a
        href={TELEGRAM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t.contactAria}
        className="fixed bottom-5 end-5 z-50 grid h-14 w-14 place-items-center rounded-full bg-[#229ED9] text-white shadow-[0_10px_30px_-5px_#229ED9] sm:hidden"
      >
        <TelegramIcon className="h-7 w-7" />
      </a>
    </div>
  );
}
