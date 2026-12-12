import { offerCards } from "@/lib/content";

export function Offer() {
  return (
    <section id="offer" className="scroll-mt-24 bg-ink py-20 text-paper sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-paper/40">
              02 — Что мы даём
            </p>
            <h2 className="mt-4 max-w-xl text-balance-tight text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
              Четыре вещи, которые нужны на первом шаге
            </h2>
          </div>
          <p className="max-w-sm text-[15px] leading-relaxed text-paper/55">
            Мы не обещаем сеть из трёхсот менторов и не присылаем еженедельные
            рассылки. Только то, за чем к нам действительно приходят.
          </p>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-paper/12 sm:grid-cols-2">
          {offerCards.map((card) => (
            <article
              key={card.tag}
              className="group bg-ink p-7 transition-colors duration-300 hover:bg-ink-soft sm:p-9"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-acid/80">
                {card.tag}
              </p>
              <h3 className="mt-5 text-[19px] font-medium leading-snug tracking-[-0.01em]">
                {card.title}
              </h3>
              <p className="mt-3.5 text-[14.5px] leading-relaxed text-paper/60">
                {card.text}
              </p>
              <p className="mt-6 border-t border-paper/12 pt-4 text-[12.5px] leading-snug text-paper/40">
                {card.detail}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
