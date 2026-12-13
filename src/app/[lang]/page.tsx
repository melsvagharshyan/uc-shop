import Image, { getImageProps } from "next/image";
import PackPicker from "@/components/PackPicker";
import MobileBar from "@/components/MobileBar";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import RecentOrders from "@/components/RecentOrders";
import Reviews from "@/components/Reviews";
import { TelegramIcon } from "@/components/icons";
import UcImage from "@/components/UcImage";
import { localeInfo } from "@/i18n/config";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { findImage } from "@/lib/images";
import { getLocalPrices } from "@/lib/pricing";
import StructuredData from "@/components/StructuredData";
import { PACKS, RECENT_ORDERS, TELEGRAM_URL, TELEGRAM_USERNAME } from "@/lib/shop";

/*
 * Real PUBG Mobile images: drop them into public/images/ with these names
 * (.webp, .png, .jpg, .jpeg or .avif all work). Missing ones fall back to gradients.
 *   hero       – wide key art behind the top banner (the main image)
 *   bg         – full-page background, shown blurred (uses hero if missing)
 *   banner     – wide image behind "Recent top-ups" (uses hero if missing)
 *   character  – optional cut-out with a TRANSPARENT background (.png/.webp)
 *   hero-mobile – tall art used instead of hero on phones
 *   cta-mobile  – picture shown on top of the Telegram box on phones
 */
function getImages() {
  const hero = findImage("hero");
  return {
    hero,
    heroMobile: findImage("hero-mobile"),
    ctaMobile: findImage("cta-mobile"),
    bg: findImage("bg") ?? hero,
    banner: findImage("banner") ?? hero,
    bannerIsHero: !findImage("banner") && !!hero,
    character: findImage("character"),
  };
}

/** Hero picture: the tall mobile art on phones, the wide art from tablet up. */
function HeroArt({ desktop, mobile, alt }: { desktop: string; mobile: string | null; alt: string }) {
  const common = { alt, fill: true, loading: "eager", fetchPriority: "high" } as const;
  const wide = getImageProps({ ...common, src: desktop, sizes: "(min-width: 1152px) 1152px, 100vw" }).props;
  if (!mobile) {
    // eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text
    return <img {...wide} className="object-cover object-[34%_top] md:object-center" />;
  }
  const tall = getImageProps({ ...common, src: mobile, sizes: "100vw" }).props;
  return (
    <picture>
      <source media="(min-width: 768px)" srcSet={wide.srcSet} sizes={wide.sizes} />
      {/* eslint-disable-next-line jsx-a11y/alt-text */}
      <img {...tall} className="object-cover md:object-center" />
    </picture>
  );
}

// Simple line icons for the three perks: clock, shield, chat
const PERK_ICONS = [
  <path key="0" d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0z" />,
  <path key="1" d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6l7-3zM9 12l2 2 4-4" />,
  <path key="2" d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12zM8.5 12h.01M12 12h.01M15.5 12h.01" />,
];

export default async function Home() {
  const [locale, t] = await Promise.all([getLocale(), getDictionary()]);
  const prices = await getLocalPrices(locale);
  const images = getImages();
  return (
    <div className="relative min-h-screen overflow-x-clip">
      <StructuredData locale={locale} t={t} prices={prices} />
      {/* Page background */}
      <div className="page-bg fixed inset-0 -z-20 overflow-hidden">
        {images.bg && (
          <Image src={images.bg} alt="" fill sizes="100vw" className="scale-110 object-cover opacity-70 blur-2xl saturate-150" />
        )}
      </div>
      <div className="fixed inset-0 -z-10 bg-gradient-to-b from-black/40 via-[#0b0f17]/80 to-[#0b0f17]" />

      {/* Navbar */}
      <header className="sticky top-0 z-50 px-3 pt-3 sm:px-6">
        <nav className="glass mx-auto flex max-md:bg-black/45! max-w-6xl items-center justify-between rounded-2xl px-4 py-3">
          <a href="#" className="flex items-center gap-2">
            <UcImage alt="UC Shop" sizes="48px" priority className="w-10" />
            <span className="font-display text-xl font-bold tracking-wide text-white">
              UC<span className="text-amber-400">SHOP</span>
            </span>
          </a>
          <div className="hidden items-center gap-6 text-sm text-white/80 md:flex">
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
        {/* Hero: artwork on the left, text on the right (desktop); text at the bottom (phones) */}
        {/* phones: edge to edge, starting under the header; from tablet up: a rounded card */}
        <section className="relative -mx-4 -mt-20 flex flex-col overflow-hidden [mask-image:linear-gradient(to_bottom,black_calc(100%-4rem),transparent)] sm:-mx-6 md:[mask-image:none] md:mx-0 md:mt-10 md:min-h-[580px] md:flex-row md:rounded-[2rem] md:shadow-[0_30px_80px_-30px_rgba(245,166,35,.45)] md:ring-1 md:ring-white/10">
          {/* phones: the whole tall picture, uncropped, with the text over its lower part */}
          <div className={`hero-bg relative w-full shrink-0 overflow-hidden max-md:[mask-image:linear-gradient(to_bottom,black_80%,transparent)] md:absolute md:inset-0 md:aspect-auto ${images.heroMobile ? "aspect-[9/16]" : "aspect-[4/5]"}`}>
            {images.hero && <HeroArt desktop={images.hero} mobile={images.heroMobile} alt={t.about.title} />}
          </div>
          {/* darken behind the text so it stays readable */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 via-45% to-transparent md:bg-gradient-to-l md:from-black/90 md:via-black/60 md:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-amber-600/25 to-transparent" />
          <div className="relative -mt-[88%] flex w-full items-end px-6 pb-16 sm:px-12 md:pb-10 md:mt-0 md:items-center md:py-16">
            <div className="w-full md:ml-auto md:max-w-[50%]">
              <span className="inline-flex items-center gap-2.5 rounded-full bg-black/70 px-4 py-2 text-sm font-semibold text-white shadow-[0_4px_20px_rgba(0,0,0,.5)] ring-1 ring-emerald-400/50 backdrop-blur-md sm:text-base">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                </span>
                {t.hero.badge}
              </span>
              <h1 className="font-display mt-5 text-5xl font-bold uppercase leading-[1.05] text-white drop-shadow-[0_4px_20px_rgba(0,0,0,.6)] sm:text-7xl">
                {t.hero.titleTop} <br />
                <span className="text-gold">{t.hero.titleAccent}</span>
              </h1>
              <p className="mt-5 max-w-md text-lg text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,.7)]">
                {t.hero.subtitle}
              </p>
              <div id="hero-buttons" className="mt-8 grid gap-3 sm:flex sm:flex-wrap">
                <a href="#packs" className="btn-gold flex w-full items-center justify-center gap-2 rounded-2xl px-7 py-4 text-lg font-bold sm:w-auto">
                  <UcImage sizes="40px" className="w-8 -my-1" />
                  {t.hero.buyNow}
                </a>
                <a
                  href={TELEGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-4 text-lg font-semibold text-white transition hover:bg-white/15 sm:w-auto"
                >
                  <TelegramIcon className="h-5 w-5 text-[#3db3ec]" /><span dir="ltr">@{TELEGRAM_USERNAME}</span>
                </a>
              </div>
            </div>
          </div>
          {images.character && (
            <div className="pointer-events-none absolute -bottom-2 left-0 h-[70%] w-[60%] opacity-60 md:left-6 md:h-[100%] md:w-[42%] md:opacity-100">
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
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-amber-400/10 text-amber-400 ring-1 ring-amber-400/20">
                <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  {PERK_ICONS[i]}
                </svg>
              </span>
              <div>
                <div className="font-semibold text-white">{p.title}</div>
                <div className="text-sm text-white/75">{p.text}</div>
              </div>
            </div>
          ))}
        </section>

        {/* Packs */}
        <section id="packs" className="scroll-mt-24 pt-16">
          <div className="mb-6 text-center">
            <h2 className="font-display text-3xl font-bold uppercase text-white sm:text-5xl">{t.packs.title}</h2>
            <p className="mt-2 text-white/75">{t.packs.subtitle}</p>
          </div>
          <PackPicker t={t.packs} languageName={localeInfo(locale).name} prices={prices} />
        </section>

        {/* Recent top-ups */}
        {RECENT_ORDERS.length > 0 && (
          <section id="recent" className="scroll-mt-24 pt-20">
            <div className="relative overflow-hidden rounded-[2rem]">
              <div className="hero-bg absolute inset-0">
                {images.banner && (
                  <Image
                    src={images.banner}
                    alt=""
                    fill
                    sizes="100vw"
                    // when reusing the hero art, zoom in on the golden car for variety
                    className={images.bannerIsHero ? "origin-right scale-[1.7] object-cover object-right" : "object-cover"}
                  />
                )}
              </div>
              <div className="absolute inset-0 bg-black/55 backdrop-blur-[2px]" />
              <div className="relative grid items-center gap-8 p-6 sm:p-10 md:grid-cols-2">
                <div>
                  <span className="inline-flex items-center gap-2.5 rounded-full bg-black/70 px-4 py-2 text-sm font-semibold text-white ring-1 ring-emerald-400/50 backdrop-blur-md">
                    <span className="relative flex h-2.5 w-2.5 shrink-0">
                      
                      <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                    </span>
                    {t.recent.badge}
                  </span>
                  <h2 className="font-display mt-4 text-3xl font-bold uppercase leading-none text-white sm:text-5xl">
                    {t.recent.titleA} <span className="text-gold">{t.recent.titleB}</span>
                  </h2>
                  <p className="mt-4 max-w-sm text-white/80">
                    {t.recent.text}
                  </p>
                  <a href="#packs" className="btn-gold mt-6 block w-full rounded-2xl px-6 py-4 text-center text-lg font-bold sm:inline-block sm:w-auto sm:py-3.5 sm:text-base">
                    {t.recent.cta}
                  </a>
                </div>
                <RecentOrders />
              </div>
            </div>
          </section>
        )}

        {/* Customer reviews (only shown once real reviews are added in src/lib/shop.ts) */}
        <Reviews locale={locale} title={t.reviews.title} subtitle={t.reviews.subtitle} />

        {/* How it works */}
        <section id="how" className="scroll-mt-24 pt-20">
          <h2 className="font-display mb-6 text-center text-3xl font-bold uppercase text-white sm:text-5xl">
            {t.how.title}
          </h2>
          <div className="grid gap-4 md:grid-cols-3">
            {t.how.steps.map((s, i) => (
              <div key={i} className="glass relative overflow-hidden rounded-3xl p-6">
                <span className="font-display grid h-11 w-11 place-items-center rounded-xl bg-amber-400 text-xl font-bold text-black">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-xl font-bold text-white">{s.title}</h3>
                <p className="mt-1 text-white/75">{s.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="mx-auto max-w-3xl scroll-mt-24 pt-20">
          <h2 className="font-display mb-6 text-center text-3xl font-bold uppercase text-white sm:text-5xl">{t.faq.title}</h2>
          <div className="space-y-3">
            {t.faq.items.map((f, i) => (
              <details key={i} className="glass group rounded-2xl px-5 py-4 [&_summary::-webkit-details-marker]:hidden">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white">
                  {f.q}
                  <span className="text-2xl text-amber-400 transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 text-white/75">{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* About: plain text for players and search engines */}
        <section id="about" className="mx-auto max-w-3xl pt-20">
          <div className="glass rounded-3xl p-6 sm:p-8">
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">{t.about.title}</h2>
            <p className="mt-4 leading-relaxed text-white/80">{t.about.p1}</p>
            <p className="mt-3 leading-relaxed text-white/80">
              {t.about.p2
                .replace("{min}", Math.min(...PACKS.map((p) => p.uc + p.bonus)).toLocaleString("en-US"))
                .replace("{max}", Math.max(...PACKS.map((p) => p.uc + p.bonus)).toLocaleString("en-US"))}
            </p>
          </div>
        </section>

        {/* CTA */}
        <section className="pt-20">
          <div className="glass-strong relative overflow-hidden rounded-[2rem] px-6 pb-8 pt-12 text-center sm:py-16">
            {images.ctaMobile && (
              // phones: a picture across the top of the box, fading into it
              <div className="relative -mx-6 -mt-12 mb-2 h-60 [mask-image:linear-gradient(to_bottom,black_55%,transparent)] sm:hidden">
                <Image src={images.ctaMobile} alt="" fill sizes="100vw" className="object-cover object-top" />
              </div>
            )}
            <div className="relative">
              <h2 className="font-display text-3xl font-bold uppercase text-white sm:text-5xl">{t.cta.title}</h2>
              <p className="mx-auto mt-3 max-w-md text-white/75">
                {t.cta.text}
              </p>
              <a
                href={TELEGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 flex w-full items-center justify-center gap-3 rounded-2xl bg-[#229ED9] px-7 py-4 text-lg font-bold text-white shadow-[0_10px_40px_-10px_#229ED9] transition hover:scale-[1.03] hover:bg-[#1c8cc2] sm:inline-flex sm:w-auto"
              >
                <TelegramIcon className="h-6 w-6" /><span dir="ltr">@{TELEGRAM_USERNAME}</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto mt-16 max-w-6xl px-6 pb-28 text-center text-xs text-white/55 sm:pb-10">
        {t.footer}
      </footer>

      {/* Phones: two equal buttons always at the bottom of the screen */}
      <MobileBar watchId="hero-buttons">
        <a href="#packs" className="btn-gold flex h-14 min-w-0 items-center justify-center gap-2 rounded-2xl px-3 font-bold">
          <UcImage sizes="32px" className="w-7 shrink-0" />
          <span className="truncate">{t.hero.buyNow}</span>
        </a>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.contactAria}
          className="flex h-14 min-w-0 items-center justify-center gap-2 rounded-2xl bg-[#229ED9] px-3 font-bold text-white shadow-[0_10px_30px_-10px_#229ED9]"
        >
          <TelegramIcon className="h-5 w-5 shrink-0" />
          <span className="truncate">{t.nav.contact}</span>
        </a>
      </MobileBar>
    </div>
  );
}
