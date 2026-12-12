import { faq } from "@/lib/content";

export function Faq() {
  return (
    <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">
              06 — Вопросы
            </p>
            <h2 className="mt-4 text-balance-tight text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
              Часто задаваемые вопросы
            </h2>
            <p className="mt-5 max-w-sm text-[15.5px] leading-relaxed text-ink/60">
              Собрали то, о чём спрашивают почти на каждом первом созвоне. Если
              вашего вопроса здесь нет — напишите, ответим лично.
            </p>
            <a
              href="mailto:hello@vibe.venture"
              className="mt-5 inline-flex items-center gap-2 text-[15px] text-ink underline decoration-acid-deep decoration-2 underline-offset-4 transition-opacity hover:opacity-70"
            >
              hello@vibe.venture
            </a>
          </div>

          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {faq.map((item) => (
              <details key={item.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 [&::-webkit-details-marker]:hidden">
                  <span className="text-[16px] font-medium leading-snug text-ink/85 transition-colors group-hover:text-ink">
                    {item.q}
                  </span>
                  <span className="relative mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ink/18 transition-colors group-open:border-ink group-open:bg-ink">
                    <span className="absolute h-px w-2.5 bg-ink transition-colors group-open:bg-paper" />
                    <span className="absolute h-px w-2.5 rotate-90 bg-ink transition-all duration-200 group-open:rotate-0 group-open:bg-paper" />
                  </span>
                </summary>
                <p className="mt-3.5 max-w-2xl pr-10 text-[14.5px] leading-relaxed text-ink/60">
                  {item.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
  }
