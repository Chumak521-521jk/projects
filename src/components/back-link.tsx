"use client";

import { useRouter } from "next/navigation";
import type { MouseEvent, ReactNode } from "react";

type BackLinkProps = {
  href: string;
  className?: string;
  children: ReactNode;
};

// Возврат туда, откуда пришли (с сохранением прокрутки);
// если истории нет — обычный переход на href.
export function BackLink({ href, className, children }: BackLinkProps) {
  const router = useRouter();

  function onClick(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (window.history.length > 1) {
      event.preventDefault();
      router.back();
    }
  }

  return (
    <a href={href} onClick={onClick} className={className}>
      {children}
    </a>
  );
}
