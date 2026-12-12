import { fitFor, notFitFor } from "@/lib/content";

export function Fit() {
  return (
    <section id="fit" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">
            03 — Кому подходит
          </p>
          <h2 className="mt-4 text-balance-tight text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
            Мы честно говорим «нет» — это экономит месяцы
          </h2>
          <p className="mt-5 text-[16px] leading-relaxed text-ink/60">
            За три года мы отказали примерно в девяноста процентах заявок. Не
            потому что проекты плохие, а потому что мы не будем полезны. Ниже —
            граница, по которой проще всего понять, стоит ли тратить время друг
            на друга.
          </p>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-ink/12 bg-white/60 p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full bg-acid text-[14px] text-ink">
                ✓
              </span>
              <h3 className="text-[17px] font-medium">Берём, если</h3>
            </div>
            <ul className="mt-6 space-y-4">
              {fitFor.map((item) => (
                <li
                  key={item}
                  className="flex gap-3.5 text-[15px] leading-relaxed text-ink/70"
                >
                  <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/30" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-ink/10 bg-paper-dim/60 p-7 sm:p-9">
            <div className="flex items-center gap-3">
              <span className="grid h-8 w-8 place-items-center rounded-full border border-ink/20 text-[14px] text-ink/50">
                ✕
              </span>
              <h3 className="text-[17px] font-medium text-ink/80">Не берём</h3>
            </div>
            <ul className="mt-6 space-y-4">
              {notFitFor.map((item) => (
                <li
                  key={item}
                  className="flex gap-3.5 text-[15px] leading-relaxed text-ink/55"
                >
                  <span className="mt-[0.55em] h-1.5 w-1.5 shrink-0 rounded-full bg-ink/20" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
