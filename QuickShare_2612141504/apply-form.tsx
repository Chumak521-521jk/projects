"use client";

import { FormEvent, useState } from "react";

const inputClass =
  "mt-2 w-full rounded-xl border border-ink/15 bg-white/70 px-4 py-3 text-[15px] outline-none transition-colors focus:border-ink/50";

export function ApplyForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">(
    "idle",
  );

  const [message, setMessage] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());
    setStatus("sending");
    try {
      const res = await fetch("/api/requests", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => null);
      if (!res.ok) {
        setMessage(json?.message ?? "");
        setStatus("error");
        return;
      }
      setMessage(json?.message ?? "");
      form.reset();
      setStatus("done");
    } catch {
      setMessage("");
      setStatus("error");
    }
  }

  return (
    <section id="apply" className="scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-ink/40">
          Оформление заявки
        </p>
        <h2 className="mt-4 text-[clamp(1.9rem,3.6vw,2.7rem)] font-semibold leading-[1.06] tracking-[-0.02em]">
          Подать заявку
        </h2>

        <form onSubmit={onSubmit} className="mt-10 grid gap-5">
          <label className="block text-[13px] text-ink/60">
            Имя
            <input name="name" type="text" required className={inputClass} />
          </label>
          <label className="block text-[13px] text-ink/60">
            Email
            <input name="email" type="email" required className={inputClass} />
          </label>
          <label className="block text-[13px] text-ink/60">
            Номер телефона
            <input name="phone" type="tel" required className={inputClass} />
          </label>
          <label className="block text-[13px] text-ink/60">
            Дата рождения
            <input
              name="birthDate"
              type="date"
              required
              className={inputClass}
            />
          </label>
          <div className="block text-[13px] text-ink/60">
            <label htmlFor="gender">Пол</label>
            <select
              id="gender"
              name="gender"
              required
              defaultValue=""
              aria-required="true"
              className={inputClass}
            >
              <option value="" disabled>
                Выберите пол
              </option>
              <option value="male">Мужской</option>
              <option value="female">Женский</option>
            </select>
          </div>
          <label className="block text-[13px] text-ink/60">
            Город проживания
            <input name="city" type="text" required className={inputClass} />
          </label>
          <label className="block text-[13px] text-ink/60">
            Описание задачи, которую должна реализовать компания
            <textarea
              name="description"
              rows={5}
              required
              className={inputClass}
            />
          </label>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-fit rounded-full bg-ink px-6 py-3.5 text-[15px] font-medium text-paper transition-all hover:bg-ink-soft disabled:opacity-60"
          >
            {status === "sending" ? "Отправка..." : "Подать заявку"}
          </button>

          {status === "done" && (
            <p className="text-[14px] text-ink/70">{message || "Заявка отправлена."}</p>
          )}
          {status === "error" && (
            <p className="text-[14px] text-red-600">
              {message || "Не удалось отправить заявку. Попробуйте ещё раз."}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
