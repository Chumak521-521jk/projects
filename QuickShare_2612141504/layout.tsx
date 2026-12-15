import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vibe Venture — ранние ИИ-команды, первый чек и первые пилоты",
  description:
    "Небольшой венчурный фонд для ИИ-стартапов на ранней стадии: микрогрант, продуктовая обратная связь, упаковка питча и первые пилотные интро.",
  openGraph: {
    title: "Vibe Venture",
    description:
      "Микрогранты, продуктовая обратная связь и пилотные интро для ИИ-команд на ранней стадии.",
    type: "website",
    locale: "ru_RU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
