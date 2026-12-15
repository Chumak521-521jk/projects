export function Approach() {
  return (
    <section id="approach" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">
              01 — Подход
            </p>
            <h2 className="mt-4 text-balance-tight text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
              Маленький чек, много внимания
            </h2>
          </div>

          <div className="space-y-6 text-[16.5px] leading-[1.7] text-ink/70">
            <p>
              Обычный фонд на нашей стадии смотрит сотни заявок и выбирает
              одну. Мы так не работаем. За год берём не больше восьми команд и
              знаем каждую из них по именам — не по отчёту менеджера портфеля, а
              по еженедельному разговору о продукте, метриках и найме.
            </p>
            <p>
              Наш чек небольшой, и это осознанно. Нам не нужно, чтобы вы
              выросли в десять раз за год. Нужно, чтобы вы дошли от прототипа
              до повторяемых продаж и поняли, в какой рынок вы на самом деле
              попали. Грант — это топливо для этого перехода, а не оценка вашей
              идеи.
            </p>
            <p>
              Поэтому мы не строим инвестиционный комитет из двенадцати человек
              и не тянем решение месяцами. Заявку читает партнёр, который потом
              и будет с вами работать. Отвечаем быстро, говорим прямо, отказ
              объясняем так же подробно, как согласие.
            </p>

            <figure className="mt-8 border-l-2 border-acid-deep pl-5">
              <blockquote className="text-[17px] leading-relaxed text-ink/80">
                «На ранней стадии деньги почти всегда не главная проблема.
                Главная — что именно строить на следующей неделе и кому это
                продавать. Мы стараемся быть полезны во втором, а первое просто
                не мешать».
              </blockquote>
              <figcaption className="mt-3 text-[13px] text-ink/45">
                Мария Соловьёва, партнёр
              </figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
