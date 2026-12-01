
import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center px-6">

      <section className="max-w-lg text-center">

        <p className="text-8xl font-bold text-indigo-400">
          404
        </p>

        <h1 className="mt-5 text-3xl font-bold text-white">
          Serial Tidak Ditemukan
        </h1>

        <p className="mt-4 text-slate-400">
          ID serial yang diminta tidak tersedia
          pada database TVmaze.
        </p>

        <Link
          href="/eksplorasi"
          className="mt-8 inline-block rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white hover:bg-indigo-500"
        >
          Kembali ke Eksplorasi
        </Link>

      </section>

    </main>
  );
}
