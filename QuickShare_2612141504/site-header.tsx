"use client";

import { useEffect, useState } from "react";
import { navLinks } from "@/lib/content";

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-ink/10 bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5 sm:h-18 sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[15px] font-semibold tracking-tight"
        >
          <span className="grid h-7 w-7 place-items-center rounded-[7px] bg-ink text-[13px] font-bold text-acid transition-transform duration-300 group-hover:-rotate-6">
            V
          </span>
          <span className="hidden sm:inline">Vibe Venture</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex">
          {navLinks.slice(0, 6).map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-[13.5px] text-ink/65 transition-colors hover:bg-ink/5 hover:text-ink"
            >
              {link.label}
            </a>
          ))}
          <a
            href="/about"
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-full px-3 py-2 text-[13.5px] font-medium text-ink transition-colors hover:bg-ink/5"
          >
            О нас
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#apply"
            className="hidden rounded-full bg-ink px-4 py-2.5 text-[13.5px] font-medium text-paper transition-all hover:bg-ink-soft hover:shadow-[0_6px_20px_-8px_rgba(11,12,14,0.6)] sm:inline-block"
          >
            Подать заявку
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label="Меню"
            className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 lg:hidden"
          >
            <span className="relative block h-3 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-ink transition-all ${
                  open ? "top-1.5 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-px w-4 bg-ink transition-opacity ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-ink transition-all ${
                  open ? "top-1.5 -rotate-45" : "top-3"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {open && (
        <div className="border-t border-ink/10 bg-paper lg:hidden">
          <nav className="mx-auto grid max-w-6xl gap-1 px-5 py-4 sm:px-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-[15px] text-ink/75 transition-colors hover:bg-ink/5 hover:text-ink"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/about"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpen(false)}
              className="rounded-xl px-3 py-3 text-[15px] font-medium text-ink transition-colors hover:bg-ink/5"
            >
              О нас
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
