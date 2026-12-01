
/* eslint-disable @next/next/no-img-element */

import Link from "next/link";
import { notFound } from "next/navigation";

import {
  getDetailSerial,
  bersihkanHtml,
} from "@/app/lib/tvmaze";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function DetailSerialPage({
  params,
}: Props) {

  const { id } = await params;

  const serial = await getDetailSerial(id);

  if (!serial) {
    notFound();
  }

  return (
    <main className="mx-auto max-w-6xl px-6 py-10">

      <Link
        href="/eksplorasi"
        className="text-sm font-medium text-indigo-400 hover:text-indigo-300"
      >
        ← Kembali ke Eksplorasi
      </Link>

      <section className="mt-6 grid gap-8 rounded-3xl border border-slate-700 bg-slate-900 p-6 md:grid-cols-[280px_1fr]">

        <div>
          {serial.image ? (
            <img
              src={serial.image.original}
              alt={serial.name}
              className="w-full rounded-2xl object-cover"
            />
          ) : (
            <div className="flex aspect-[2/3] items-center justify-center rounded-2xl bg-slate-800 text-slate-400">
              Poster tidak tersedia
            </div>
          )}
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
            Detail Serial
          </p>

          <h1 className="mt-3 text-4xl font-bold text-white">
            {serial.name}
          </h1>

          <p className="mt-4 text-lg font-semibold text-amber-400">
            ★ {serial.rating.average ?? "N/A"} / 10
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {serial.genres.map((genre) => (
              <span
                key={genre}
                className="rounded-full bg-indigo-500/15 px-4 py-2 text-sm text-indigo-300"
              >
                {genre}
              </span>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 gap-5 text-sm">

            <div>
              <p className="text-slate-400">Tanggal Rilis</p>
              <p className="mt-1 text-white">
                {serial.premiered ?? "-"}
              </p>
            </div>

            <div>
              <p className="text-slate-400">Status</p>
              <p className="mt-1 text-white">
                {serial.status}
              </p>
            </div>

            <div>
              <p className="text-slate-400">Bahasa</p>
              <p className="mt-1 text-white">
                {serial.language ?? "-"}
              </p>
            </div>

            <div>
              <p className="text-slate-400">Durasi</p>
              <p className="mt-1 text-white">
                {serial.runtime
                  ? `${serial.runtime} menit`
                  : "-"}
              </p>
            </div>

          </div>

          <h2 className="mt-8 text-xl font-semibold text-white">
            Sinopsis
          </h2>

          <p className="mt-3 leading-relaxed text-slate-300">
            {bersihkanHtml(serial.summary)}
          </p>

          <a
            href={serial.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-block rounded-xl bg-indigo-600 px-5 py-3 font-medium text-white hover:bg-indigo-500"
          >
            Lihat di TVmaze ↗
          </a>

        </div>

      </section>

    </main>
  );
}
