
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { getDaftarSerial } from "@/app/lib/tvmaze";

export default async function EksplorasiPage() {
  const daftar = await getDaftarSerial();

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">

      <section className="mb-10 rounded-3xl border border-indigo-500/20 bg-gradient-to-br from-indigo-950 to-slate-900 p-8">
        <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-indigo-400">
          CineTrack · Discover
        </p>

        <h1 className="text-4xl font-bold text-white">
          Eksplorasi Serial TV
        </h1>

        <p className="mt-3 text-slate-300">
          Temukan serial menarik dari berbagai genre.
          Data diperoleh langsung dari API publik TVmaze.
        </p>

        <p className="mt-4 text-sm text-indigo-300">
          {daftar.length} serial tersedia
        </p>
      </section>

      <div className="grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">

        {daftar.map((serial) => (
          <Link
            key={serial.id}
            href={`/eksplorasi/${serial.id}`}
            className="group overflow-hidden rounded-2xl border border-slate-700 bg-slate-900 transition hover:-translate-y-1 hover:border-indigo-400"
          >
            {serial.image ? (
              <img
                src={serial.image.medium}
                alt={serial.name}
                loading="lazy"
                className="aspect-[2/3] w-full object-cover"
              />
            ) : (
              <div className="flex aspect-[2/3] items-center justify-center bg-slate-800 text-slate-400">
                Poster tidak tersedia
              </div>
            )}

            <div className="p-4">
              <p className="text-xs text-amber-400">
                ★ {serial.rating.average ?? "N/A"}
              </p>

              <h2 className="mt-2 font-semibold text-white group-hover:text-indigo-300">
                {serial.name}
              </h2>

              <p className="mt-2 text-xs text-slate-400">
                {serial.premiered?.slice(0, 4) ?? "-"}
                {" · "}
                {serial.genres.slice(0, 2).join(", ")}
              </p>

              <p className="mt-4 text-sm font-medium text-indigo-400">
                Lihat detail →
              </p>
            </div>
          </Link>
        ))}

      </div>

      <p className="mt-10 text-center text-sm text-slate-400">
        Sumber data:{" "}
        <a
          href="https://www.tvmaze.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-400 underline"
        >
          TVmaze
        </a>
      </p>

    </main>
  );
}
