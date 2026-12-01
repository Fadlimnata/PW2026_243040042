
"use client";

import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import Link from "next/link";
import type { Watchlist } from "@/app/lib/watchlistStore";

const API = "/api/watchlist";

const formAwal = {
  judul: "",
  genre: "",
  tahun: "",
  rating: "",
  selesai: false,
};

type ResponsAPI = {
  total?: number;
  pesan?: string;
  data?: Watchlist | Watchlist[];
};

async function panggilAPI(
  url: string,
  options?: RequestInit
): Promise<ResponsAPI> {
  const response = await fetch(url, {
    ...options,
    cache: "no-store",
  });

  const hasil: ResponsAPI = await response.json();

  if (!response.ok) {
    throw new Error(
      hasil.pesan || `Permintaan gagal (${response.status}).`
    );
  }

  return hasil;
}

const inputStyle =
  "mt-2 w-full rounded-xl border border-slate-700 bg-slate-950 px-4 py-3 text-white outline-none transition focus:border-indigo-500";

export default function WatchlistClient() {
  const [daftar, setDaftar] = useState<Watchlist[]>([]);
  const [form, setForm] = useState(formAwal);
  const [editId, setEditId] = useState<number | null>(null);

  const [cari, setCari] = useState("");
  const [filterGenre, setFilterGenre] = useState("semua");
  const [filterStatus, setFilterStatus] = useState("semua");

  const [loading, setLoading] = useState(true);
  const [proses, setProses] = useState(false);
  const [pesan, setPesan] = useState("");
  const [error, setError] = useState("");

  // READ: memuat data dari API sendiri.
  useEffect(() => {
    let aktif = true;

    panggilAPI(API)
      .then((hasil) => {
        if (aktif) {
          setDaftar(
            Array.isArray(hasil.data) ? hasil.data : []
          );
        }
      })
      .catch((e: unknown) => {
        if (aktif) {
          setError(
            e instanceof Error
              ? e.message
              : "Gagal memuat watchlist."
          );
        }
      })
      .finally(() => {
        if (aktif) setLoading(false);
      });

    return () => {
      aktif = false;
    };
  }, []);

  async function muatUlang() {
    const hasil = await panggilAPI(API);

    if (!Array.isArray(hasil.data)) {
      throw new Error("Format data API tidak sesuai.");
    }

    setDaftar(hasil.data);
  }

  function bersihkanForm() {
    setForm(formAwal);
    setEditId(null);
  }

  // CREATE dan UPDATE.
  async function simpanData(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setPesan("");
    setError("");
    setProses(true);

    try {
      if (
        !form.judul.trim() ||
        !form.genre.trim() ||
        form.tahun.trim() === "" ||
        form.rating.trim() === ""
      ) {
        throw new Error("Seluruh data wajib diisi.");
      }

      const payload = {
        judul: form.judul.trim(),
        genre: form.genre.trim(),
        tahun: Number(form.tahun),
        rating: Number(form.rating),
        selesai: form.selesai,
      };

      const hasil = await panggilAPI(
        editId === null ? API : `${API}/${editId}`,
        {
          method: editId === null ? "POST" : "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload),
        }
      );

      await muatUlang();

      setPesan(
        hasil.pesan || "Data berhasil disimpan."
      );

      bersihkanForm();
    } catch (e: unknown) {
      setError(
        e instanceof Error
          ? e.message
          : "Gagal menyimpan data."
      );
    } finally {
      setProses(false);
    }
  }

  // GET detail berdasarkan ID untuk mengisi form edit.
  async function mulaiEdit(id: number) {
    setPesan("");
    setError("");
    setProses(true);

    try {
      const hasil = await panggilAPI(`${API}/${id}`);

      if (!hasil.data || Array.isArray(hasil.data)) {
        throw new Error("Data serial tidak ditemukan.");
      }

      const item = hasil.data;

      setEditId(item.id);

      setForm({
        judul: item.judul,
        genre: item.genre,
        tahun: String(item.tahun),
        rating: String(item.rating),
        selesai: item.selesai,
      });

      window.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    } catch (e: unknown) {
      setError(
        e instanceof Error
          ? e.message
          : "Gagal mengambil data."
      );
    } finally {
      setProses(false);
    }
  }

  // DELETE: menghapus data dari API.
  async function hapusData(item: Watchlist) {
    const konfirmasi = window.confirm(
      `Hapus "${item.judul}" dari watchlist?`
    );

    if (!konfirmasi) return;

    setPesan("");
    setError("");
    setProses(true);

    try {
      const hasil = await panggilAPI(
        `${API}/${item.id}`,
        { method: "DELETE" }
      );

      await muatUlang();

      if (editId === item.id) {
        bersihkanForm();
      }

      setPesan(
        hasil.pesan || "Watchlist berhasil dihapus."
      );
    } catch (e: unknown) {
      setError(
        e instanceof Error
          ? e.message
          : "Gagal menghapus data."
      );
    } finally {
      setProses(false);
    }
  }

  // PATCH: mengubah status tontonan.
  async function ubahStatus(item: Watchlist) {
    setPesan("");
    setError("");
    setProses(true);

    try {
      const hasil = await panggilAPI(
        `${API}/${item.id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            selesai: !item.selesai,
          }),
        }
      );

      await muatUlang();

      if (editId === item.id) {
        setForm((lama) => ({
          ...lama,
          selesai: !item.selesai,
        }));
      }

      setPesan(
        hasil.pesan || "Status berhasil diperbarui."
      );
    } catch (e: unknown) {
      setError(
        e instanceof Error
          ? e.message
          : "Gagal mengubah status."
      );
    } finally {
      setProses(false);
    }
  }

  async function refreshData() {
    setError("");
    setPesan("");
    setProses(true);

    try {
      await muatUlang();
      setPesan("Data berhasil dimuat ulang.");
    } catch (e: unknown) {
      setError(
        e instanceof Error
          ? e.message
          : "Gagal memuat ulang data."
      );
    } finally {
      setProses(false);
    }
  }

  const total = daftar.length;

  const totalSelesai = daftar.filter(
    (item) => item.selesai
  ).length;

  const totalBelum = total - totalSelesai;

  const semuaGenre = [
    ...new Set(daftar.map((item) => item.genre)),
  ];

  const hasilFilter = daftar.filter((item) => {
    const cocokJudul = item.judul
      .toLowerCase()
      .includes(cari.trim().toLowerCase());

    const cocokGenre =
      filterGenre === "semua" ||
      item.genre === filterGenre;

    const cocokStatus =
      filterStatus === "semua" ||
      (filterStatus === "selesai" && item.selesai) ||
      (filterStatus === "belum" && !item.selesai);

    return cocokJudul && cocokGenre && cocokStatus;
  });

  return (
    <main className="mx-auto max-w-7xl px-6 py-10">

      {/* HERO SECTION */}
      <section className="rounded-3xl border border-indigo-500/25 bg-gradient-to-br from-indigo-950 to-slate-900 p-8 md:p-10">

        <p className="text-sm font-semibold uppercase tracking-widest text-indigo-400">
          CineTrack · Personal Watchlist
        </p>

        <h1 className="mt-4 text-4xl font-bold text-white md:text-5xl">
          Your next favorite story.
        </h1>

        <p className="mt-4 max-w-2xl leading-relaxed text-slate-300">
          Kelola daftar tontonan, pantau serial yang sudah
          selesai, dan jelajahi berbagai serial menarik
          dalam satu aplikasi.
        </p>

        <Link
          href="/eksplorasi"
          className="mt-6 inline-block rounded-xl bg-indigo-600 px-6 py-3 font-medium text-white transition hover:bg-indigo-500"
        >
          Eksplorasi Serial →
        </Link>

      </section>

      {/* RINGKASAN WATCHLIST */}
      <section className="my-8 grid gap-4 sm:grid-cols-3">

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">
            Total Watchlist
          </p>
          <p className="mt-3 text-4xl font-bold text-indigo-400">
            {loading ? "—" : total}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Seluruh daftar serial
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">
            Belum Ditonton
          </p>
          <p className="mt-3 text-4xl font-bold text-amber-400">
            {loading ? "—" : totalBelum}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Menunggu untuk ditonton
          </p>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6">
          <p className="text-sm text-slate-400">
            Selesai Ditonton
          </p>
          <p className="mt-3 text-4xl font-bold text-emerald-400">
            {loading ? "—" : totalSelesai}
          </p>
          <p className="mt-2 text-xs text-slate-500">
            Serial yang telah selesai
          </p>
        </div>

      </section>

      {/* PESAN SUKSES DAN ERROR */}
      <div aria-live="polite">

        {pesan && (
          <div
            role="status"
            className="mb-6 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 text-emerald-300"
          >
            ✓ {pesan}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-red-300"
          >
            {error}
          </div>
        )}

      </div>

      {/* FORM TAMBAH DAN EDIT */}
      <section className="rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8">

        <h2 className="text-2xl font-bold text-white">
          {editId === null
            ? "Tambah Watchlist"
            : "Edit Watchlist"}
        </h2>

        <p className="mt-2 text-sm text-slate-400">
          Lengkapi informasi serial yang ingin disimpan.
        </p>

        <form onSubmit={simpanData} className="mt-6">

          <fieldset disabled={proses || loading}>

            <div className="grid gap-5 md:grid-cols-2">

              <label className="text-sm font-medium text-slate-300">
                Judul Serial
                <input
                  type="text"
                  required
                  maxLength={120}
                  placeholder="Contoh: The Last of Us"
                  className={inputStyle}
                  value={form.judul}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      judul: e.target.value,
                    })
                  }
                />
              </label>

              <label className="text-sm font-medium text-slate-300">
                Genre
                <input
                  type="text"
                  required
                  maxLength={60}
                  placeholder="Contoh: Drama"
                  className={inputStyle}
                  value={form.genre}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      genre: e.target.value,
                    })
                  }
                />
              </label>

              <label className="text-sm font-medium text-slate-300">
                Tahun Rilis
                <input
                  type="number"
                  required
                  min={1900}
                  max={new Date().getFullYear()}
                  step={1}
                  placeholder="2023"
                  className={inputStyle}
                  value={form.tahun}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      tahun: e.target.value,
                    })
                  }
                />
              </label>

              <label className="text-sm font-medium text-slate-300">
                Rating (0–10)
                <input
                  type="number"
                  required
                  min={0}
                  max={10}
                  step={0.1}
                  placeholder="8.8"
                  className={inputStyle}
                  value={form.rating}
                  onChange={(e) =>
                    setForm({
                      ...form,
                      rating: e.target.value,
                    })
                  }
                />
              </label>

            </div>

            <label className="mt-6 flex items-center gap-3 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={form.selesai}
                className="h-5 w-5 accent-indigo-600"
                onChange={(e) =>
                  setForm({
                    ...form,
                    selesai: e.target.checked,
                  })
                }
              />
              Sudah selesai ditonton
            </label>

            <div className="mt-6 flex flex-wrap gap-3">

              <button
                type="submit"
                disabled={proses || loading}
                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-500"
              >
                {proses
                  ? "Memproses..."
                  : editId === null
                    ? "+ Tambah Watchlist"
                    : "Simpan Perubahan"}
              </button>

              <button
                type="button"
                disabled={proses}
                onClick={bersihkanForm}
                className="rounded-xl border border-slate-700 px-6 py-3 font-medium text-slate-300 hover:bg-slate-800"
              >
                {editId === null
                  ? "Bersihkan"
                  : "Batal Edit"}
              </button>

            </div>

          </fieldset>

        </form>

      </section>

      {/* DAFTAR WATCHLIST */}
      <section className="mt-8 rounded-3xl border border-slate-800 bg-slate-900 p-6 md:p-8">

        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="text-2xl font-bold text-white">
              Daftar Tontonan Saya
            </h2>

            <p className="mt-2 text-sm text-slate-400">
              Menampilkan {hasilFilter.length} dari {total} serial.
            </p>
          </div>

          <button
            type="button"
            onClick={refreshData}
            disabled={proses || loading}
            className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800"
          >
            ↻ Muat Ulang
          </button>

        </div>

        {/* PENCARIAN DAN FILTER */}
        <div className="my-6 grid gap-3 md:grid-cols-[2fr_1fr_1fr]">

          <input
            type="search"
            aria-label="Cari judul serial"
            placeholder="Cari judul serial..."
            value={cari}
            onChange={(e) => setCari(e.target.value)}
            className={inputStyle}
          />

          <select
            aria-label="Filter genre"
            value={filterGenre}
            onChange={(e) =>
              setFilterGenre(e.target.value)
            }
            className={inputStyle}
          >
            <option value="semua">Semua Genre</option>

            {semuaGenre.map((genre) => (
              <option key={genre} value={genre}>
                {genre}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter status"
            value={filterStatus}
            onChange={(e) =>
              setFilterStatus(e.target.value)
            }
            className={inputStyle}
          >
            <option value="semua">Semua Status</option>
            <option value="belum">Belum Ditonton</option>
            <option value="selesai">Selesai</option>
          </select>

        </div>

        {loading ? (
          <p role="status" className="py-12 text-center text-slate-400">
            Memuat watchlist...
          </p>
        ) : hasilFilter.length === 0 ? (
          <div className="rounded-xl border border-dashed border-slate-700 py-12 text-center">
            <p className="font-semibold text-white">
              Tidak ada serial ditemukan
            </p>

            <p className="mt-2 text-sm text-slate-400">
              Tambahkan serial atau ubah kata kunci pencarian.
            </p>
          </div>
        ) : (
          <div className="space-y-3">

            {hasilFilter.map((item) => (

              <article
                key={item.id}
                className="flex flex-col gap-4 rounded-2xl border border-slate-700 bg-slate-950 p-5 transition hover:border-indigo-500/50 lg:flex-row lg:items-center"
              >

                <div className="flex flex-1 items-center gap-4">

                  <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-xl font-bold text-indigo-400">
                    {item.judul.slice(0, 2).toUpperCase()}
                  </div>

                  <div className="min-w-0">

                    <h3 className="text-lg font-semibold text-white">
                      {item.judul}
                    </h3>

                    <p className="mt-1 text-sm text-slate-400">
                      {item.genre} · {item.tahun}
                    </p>

                    <span
                      className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                        item.selesai
                          ? "bg-emerald-500/15 text-emerald-400"
                          : "bg-amber-500/15 text-amber-400"
                      }`}
                    >
                      {item.selesai
                        ? "Selesai"
                        : "Belum ditonton"}
                    </span>

                  </div>

                </div>

                <div className="text-lg font-bold text-amber-400">
                  ★ {item.rating.toFixed(1)}
                </div>

                <div className="flex flex-wrap gap-2">

                  <button
                    type="button"
                    disabled={proses}
                    onClick={() => ubahStatus(item)}
                    className="rounded-lg border border-emerald-500/30 px-3 py-2 text-xs font-medium text-emerald-400 hover:bg-emerald-500/10"
                  >
                    {item.selesai
                      ? "Batalkan Selesai"
                      : "Tandai Selesai"}
                  </button>

                  <button
                    type="button"
                    disabled={proses}
                    onClick={() => mulaiEdit(item.id)}
                    className="rounded-lg border border-indigo-500/30 px-4 py-2 text-sm font-medium text-indigo-400 hover:bg-indigo-500/10"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    disabled={proses}
                    onClick={() => hapusData(item)}
                    className="rounded-lg border border-red-500/30 px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-500/10"
                  >
                    Hapus
                  </button>

                </div>

              </article>

            ))}

          </div>
        )}

      </section>

      <p className="mt-8 text-center text-xs text-slate-500">
        Data watchlist tersimpan sementara di memori server
        melalui Route Handler /api/watchlist.
      </p>

    </main>
  );
}
