import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Каталог модулей",
  description: "Каталог учебных модулей",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ru">
      <body className="flex min-h-screen flex-col">
        <header className="border-b border-slate-200 bg-white">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
            <span className="text-xl font-bold">Каталог модулей</span>
            <nav className="flex gap-6 text-sm font-medium">
              <Link href="/" className="hover:text-indigo-600">
                Главная
              </Link>
              <Link href="/about" className="hover:text-indigo-600">
                О проекте
              </Link>
            </nav>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-8">
          {children}
        </main>

        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto max-w-6xl px-4 py-4 text-center text-sm text-slate-600">
            Лоскутов Иван Юрьевич · группа 03-24 ИСИП ОФ 11
          </div>
        </footer>
      </body>
    </html>
  );
}
