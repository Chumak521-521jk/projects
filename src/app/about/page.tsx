import type { Metadata } from "next";
import { fitFor, notFitFor, proofs } from "@/lib/content";
import { BackLink } from "@/components/back-link";

export const metadata: Metadata = {
  title: "О нас — Vibe Venture",
  description:
    "Vibe Venture — небольшой венчурный фонд для ИИ-стартапов на ранней стадии: чем занимаемся, кому подходим и как работаем.",
};

const sections = [
  {
    title: "Кто мы",
    text: "Vibe Venture — небольшой венчурный фонд, который поддерживает начальные IT-стартапы, работающие с прикладным ИИ: агенты, обработка документов, инструменты для разработчиков, инфраструктура и узкие модели.",
  },
  {
    title: "Чем занимаемся",
    text: "Даём микрогрант на первый квартал работы, разбираем продукт как пользователи, помогаем упаковать историю для инвесторов и знакомим с компаниями, готовыми запустить платный пилот.",
  },
  {
    title: "Как мы работаем",
    text: "Вы оставляете короткую заявку, партнёр читает её лично, затем проходит созвон на 40 минут. Решение и перевод средств — до 14 дней. После этого — еженедельный ритм работы, пока команда не дойдёт до следующего шага. Мы не забираем контроль и не входим в совет директоров.",
  },
  {
    title: "Условия и требования",
    text: "Сумма гранта — €15–40K через конвертируемый инструмент (SAFE или займ). Нужна команда от двух человек и работающий прототип или MVP. География не ограничена, работаем на русском и английском языках.",
  },
];

export default function AboutPage() {
  return (
    <>
      <header id="top" className="border-b border-ink/10 bg-paper">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:px-8">
          <span className="text-[15px] font-semibold tracking-tight">Vibe Venture</span>
          <BackLink
            href="/#approach"
            className="rounded-full bg-ink px-4 py-2.5 text-[13.5px] font-medium text-paper transition-all hover:bg-ink-soft"
          >
            На главную
          </BackLink>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">О нас</p>
        <h1 className="mt-4 max-w-3xl text-[clamp(2rem,4vw,3.2rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
          Фонд для ранних ИИ-команд: первый чек и первые пилоты
        </h1>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {proofs.map((p) => (
            <div key={p.value} className="rounded-2xl border border-ink/12 bg-white/60 p-6">
              <p className="text-[26px] font-semibold tracking-tight">{p.value}</p>
              <p className="mt-2 text-[14px] leading-relaxed text-ink/60">{p.label}</p>
            </div>
          ))}
        </div>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {sections.map((s) => (
            <section key={s.title}>
              <h2 className="text-[20px] font-semibold">{s.title}</h2>
              <p className="mt-3 text-[16px] leading-relaxed text-ink/65">{s.text}</p>
            </section>
          ))}
        </div>

        <div className="mt-14 grid gap-6 lg:grid-cols-2">
          <div className="rounded-2xl border border-ink/12 bg-white/60 p-7">
            <h2 className="text-[17px] font-medium">Кому подходим</h2>
            <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-ink/70">
              {fitFor.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-ink/10 bg-paper-dim/60 p-7">
            <h2 className="text-[17px] font-medium text-ink/80">Кому не подходим</h2>
            <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-ink/55">
              {notFitFor.map((item) => (
                <li key={item}>— {item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 border-t border-ink/10 pt-8">
          <a
            href="#top"
            className="group inline-flex items-center gap-2 text-[13.5px] font-medium text-ink/60 transition-colors hover:text-ink"
          >
            <span className="transition-transform duration-300 group-hover:-translate-y-0.5">
              ↑
            </span>
            Наверх
          </a>
        </div>
      </main>
    </>
  );
}
