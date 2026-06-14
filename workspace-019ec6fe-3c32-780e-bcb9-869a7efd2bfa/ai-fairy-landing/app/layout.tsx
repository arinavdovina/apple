import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Яблочко наливное · ИИ для репетиторов",
  description:
    "Интерактивный сказочный курс по внедрению искусственного интеллекта в работу репетитора. Покатай яблочко по блюдечку — открой тайны мастерства.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="bg-night-900">{children}</body>
    </html>
  );
}
