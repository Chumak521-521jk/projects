import { proofs } from "@/lib/content";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-28 sm:pt-36">
      <div className="pointer-events-none absolute inset-0 grid-hairline mask-fade-b opacity-70" />
      <div className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full bg-acid/25 blur-[120px]" />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-wrap items-center gap-3 text-[12px] uppercase tracking-[0.18em] text-ink/45">
          <span className="inline-flex items-center gap-2 rounded-full border border-ink/12 bg-white/60 px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-acid-deep" />
            Набор открыт
          </span>
          <span>Фонд для ИИ-команд на ранней стадии</span>
        </div>

        <h1 className="mt-8 max-w-4xl text-balance-tight text-[clamp(2.4rem,6vw,4.6rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
          Даём первый чек командам, которые{" "}
          <span className="relative inline-block">
            <span className="relative z-10">уже строят</span>
            <span className="absolute inset-x-0 bottom-[0.12em] z-0 h-[0.32em] bg-acid" />
          </span>{" "}
          ИИ-продукт, а не рассказывают о нём.
        </h1>

        <div className="mt-10 grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="max-w-xl text-[17px] leading-relaxed text-ink/70 sm:text-[18px]">
              Vibe Venture — маленький фонд из шести человек. Мы не управляем
              большим портфелем и не ищем единорогов на бумаге. Нам интересны
              команды из двух-пяти человек, у которых есть понятная проблема,
              работающий прототип и желание довести его до первых платящих
              клиентов.
            </p>
            <p className="mt-5 max-w-xl text-[15.5px] leading-relaxed text-ink/55">
              Мы даём деньги на квартал, разбираем продукт как его будущие
              пользователи, помогаем собрать питч и открываем двери к первым
              пилотам. Всё остальное — работа команды.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#apply"
                className="group inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-paper transition-all hover:bg-ink-soft hover:shadow-[0_14px_34px_-16px_rgba(11,12,14,0.75)]"
              >
                Рассказать о проекте
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </a>
              <a
                href="#offer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/18 px-6 py-3.5 text-[15px] text-ink/80 transition-colors hover:border-ink/35 hover:text-ink"
              >
                Что именно вы даёте
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-ink/12 bg-white/70 p-6 backdrop-blur-sm sm:p-7">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">
              Один из наших типичных кейсов
            </p>
            <p className="mt-4 text-[15.5px] leading-relaxed text-ink/75">
              Команда из Новосибирска делала агента для разбора входящих
              договоров. Двое инженеров, четыре месяца работы по вечерам,
              демо, которое падало на каждом третьем PDF.
            </p>
            <p className="mt-3 text-[15.5px] leading-relaxed text-ink/75">
              Через месяц после гранта у них было три пилота в юридических
              фирмах, переписанный пайплайн и первый счёт на 90 тысяч рублей.
            </p>
            <dl className="mt-6 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-ink/10 pt-5">
              <div>
                <dt className="text-[12px] uppercase tracking-wide text-ink/40">
                  Грант
                </dt>
                <dd className="mt-1 text-[15px] font-medium">€25 000</dd>
              </div>
              <div>
                <dt className="text-[12px] uppercase tracking-wide text-ink/40">
                  До пилота
                </dt>
                <dd className="mt-1 text-[15px] font-medium">6 недель</dd>
              </div>
            </dl>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-ink/12 py-9 sm:grid-cols-4">
          {proofs.map((item) => (
            <div key={item.label}>
              <dt className="text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-tight">
                {item.value}
              </dt>
              <dd className="mt-1.5 max-w-[16rem] text-[13px] leading-snug text-ink/50">
                {item.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
