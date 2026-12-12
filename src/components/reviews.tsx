import { reviews } from "@/lib/content";

export function Reviews() {
  return (
    <section
      id="reviews"
      className="scroll-mt-24 border-y border-ink/10 bg-paper-dim/50 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">
              05 — Отзывы
            </p>
            <h2 className="mt-4 text-balance-tight text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
              Что говорят команды
            </h2>
          </div>
          <p className="max-w-xs text-[14px] leading-relaxed text-ink/50">
            Мы не просили писать хорошее. Просили написать честно — в том числе
            о том, что не сработало.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reviews.map((item) => (
            <figure
              key={item.name}
              className="flex flex-col rounded-2xl border border-ink/10 bg-white/70 p-7"
            >
              <span className="font-mono text-[26px] leading-none text-acid-deep">
                “
              </span>
              <blockquote className="mt-3 flex-1 text-[15px] leading-relaxed text-ink/75">
                {item.quote}
              </blockquote>
              <figcaption className="mt-6 border-t border-ink/10 pt-4">
                <p className="text-[14px] font-medium">{item.name}</p>
                <p className="mt-0.5 text-[12.5px] leading-snug text-ink/45">
                  {item.role}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
