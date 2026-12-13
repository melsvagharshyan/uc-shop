import { REVIEWS, formatOrderDate } from "@/lib/shop";

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating}/5`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg key={n} viewBox="0 0 20 20" className={`h-4 w-4 ${n <= rating ? "text-amber-400" : "text-white/20"}`} fill="currentColor" aria-hidden="true">
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.9l-5.2 2.7 1-5.8L1.5 7.7l5.9-.9L10 1.5z" />
        </svg>
      ))}
    </div>
  );
}

/** Real customer reviews from src/lib/shop.ts. Renders nothing while the list is empty. */
export default function Reviews({ locale, title, subtitle }: { locale: string; title: string; subtitle: string }) {
  if (REVIEWS.length === 0) return null;
  const countries = new Intl.DisplayNames([locale, "en"], { type: "region" });
  return (
    <section id="reviews" className="scroll-mt-24 pt-20">
      <div className="mb-6 text-center">
        <h2 className="font-display text-3xl font-bold uppercase text-white sm:text-5xl">{title}</h2>
        <p className="mt-2 text-white/75">{subtitle}</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {REVIEWS.map((r, i) => (
          <figure key={i} className="glass flex flex-col rounded-3xl p-6">
            <Stars rating={r.rating} />
            <blockquote className="mt-4 flex-1 leading-relaxed text-white/90">{r.text}</blockquote>
            <figcaption className="mt-5 flex items-center gap-3 border-t border-white/10 pt-4">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/10 font-semibold text-white">
                {r.name.trim().charAt(0).toUpperCase()}
              </span>
              <span className="min-w-0">
                <bdi className="block truncate font-semibold text-white">{r.name}</bdi>
                <span className="block text-sm text-white/60">
                  {r.country ? `${countries.of(r.country.toUpperCase()) ?? r.country} · ` : ""}
                  {formatOrderDate(r.date, locale)}
                </span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
