
"use client";

import Link from "next/link";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6">

      <section className="w-full max-w-lg rounded-3xl border border-red-500/30 bg-slate-900 p-8 text-center">

        <p className="text-sm font-semibold uppercase tracking-widest text-red-400">
          Terjadi Kesalahan
        </p>

        <h1 className="mt-4 text-3xl font-bold text-white">
          Gagal memuat data serial
        </h1>

        <p className="mt-4 text-slate-400">
          Tidak dapat mengambil data dari API publik.
          Periksa koneksi internet dan coba kembali.
        </p>

        <button
          onClick={() => reset()}
          className="mt-6 rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-500"
        >
          Coba Lagi
        </button>

        <div className="mt-5">
          <Link
            href="/"
            className="text-sm text-indigo-400"
          >
            Kembali ke Watchlist
          </Link>
        </div>

      </section>

    </main>
  );
}
