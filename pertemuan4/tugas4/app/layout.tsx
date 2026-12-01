
import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "CineTrack - Katalog dan Watchlist Serial",
  description:
    "Aplikasi katalog dan watchlist serial TV menggunakan Next.js 16.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">

        <header className="border-b border-slate-800 bg-slate-950">
          <nav className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-5 px-6 py-5">

            <Link
              href="/"
              className="flex items-center gap-3"
            >
              <span className="rounded-xl bg-indigo-600 px-3 py-2 font-bold text-white">
                CT
              </span>

              <span className="text-2xl font-bold tracking-tight">
                Cine<span className="text-indigo-400">Track.</span>
              </span>
            </Link>

            <div className="flex items-center gap-6 text-sm font-medium">

              <Link
                href="/"
                className="text-slate-300 hover:text-indigo-400"
              >
                Watchlist
              </Link>

              <Link
                href="/eksplorasi"
                className="text-slate-300 hover:text-indigo-400"
              >
                Eksplorasi Serial
              </Link>

            </div>

          </nav>
        </header>

        {children}

        <footer className="mt-12 border-t border-slate-800 px-6 py-8 text-center">

          <p className="font-semibold text-white">
            CineTrack.
          </p>

          <p className="mt-2 text-sm text-slate-400">
            Praktikum Web · Tugas 4 · Next.js 16
          </p>

          <p className="mt-1 text-xs text-slate-500">
            Fadli Muhammad Rahmatinata · 243040042
          </p>

        </footer>

      </body>
    </html>
  );
}
