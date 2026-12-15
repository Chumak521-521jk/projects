import { processSteps } from "@/lib/content";

export function Process() {
  return (
    <section id="process" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">
              04 — Отбор
            </p>
            <h2 className="mt-4 text-balance-tight text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
              Путь от заявки до денег
            </h2>
            <p className="mt-5 max-w-sm text-[15.5px] leading-relaxed text-ink/60">
              Весь процесс занимает около трёх недель. Никаких конкурсов,
              питч-дней и ожидания в несколько месяцев — четыре шага, на каждом
              из которых понятно, что происходит дальше.
            </p>
          </div>

          <ol className="relative">
            <div
              aria-hidden="true"
              className="absolute left-[19px] top-3 bottom-3 w-px bg-ink/12 sm:left-[23px]"
            />
            {processSteps.map((item) => (
              <li key={item.step} className="relative flex gap-5 pb-10 last:pb-0 sm:gap-7">
                <span className="relative z-10 grid h-10 w-10 shrink-0 place-items-center rounded-full border border-ink/15 bg-paper font-mono text-[12px] text-ink/60 sm:h-12 sm:w-12">
                  {item.step}
                </span>
                <div className="pt-1.5">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 className="text-[18px] font-medium tracking-[-0.01em]">
                      {item.title}
                    </h3>
                    <span className="rounded-full bg-ink/6 px-2.5 py-0.5 text-[12px] text-ink/50">
                      {item.time}
                    </span>
                  </div>
                  <p className="mt-2.5 max-w-lg text-[15px] leading-relaxed text-ink/60">
                    {item.text}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
