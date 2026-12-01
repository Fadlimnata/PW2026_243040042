
import { NextResponse } from "next/server";

import {
  getSemuaWatchlist,
  setSemuaWatchlist,
  buatIdBaru,
  type Watchlist,
} from "@/app/lib/watchlistStore";

import {
  validasiWatchlist,
} from "@/app/lib/validasiWatchlist";

export const dynamic = "force-dynamic";

// GET /api/watchlist
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const cari = (
    searchParams.get("cari") || ""
  ).trim().toLowerCase();

  const genre = (
    searchParams.get("genre") || ""
  ).trim().toLowerCase();

  let hasil = getSemuaWatchlist();

  if (cari) {
    hasil = hasil.filter((item) =>
      item.judul.toLowerCase().includes(cari)
    );
  }

  if (genre && genre !== "semua") {
    hasil = hasil.filter(
      (item) => item.genre.toLowerCase() === genre
    );
  }

  return NextResponse.json(
    {
      total: hasil.length,
      data: hasil,
    },
    { status: 200 }
  );
}

// POST /api/watchlist
export async function POST(request: Request) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON tidak valid." },
      { status: 400 }
    );
  }

  const error = validasiWatchlist(body);

  if (error) {
    return NextResponse.json(
      { pesan: error },
      { status: 400 }
    );
  }

  const data = body as Omit<Watchlist, "id">;

  const itemBaru: Watchlist = {
    id: buatIdBaru(),
    judul: data.judul.trim(),
    genre: data.genre.trim(),
    tahun: data.tahun,
    rating: data.rating,
    selesai: data.selesai ?? false,
  };

  setSemuaWatchlist([
    ...getSemuaWatchlist(),
    itemBaru,
  ]);

  return NextResponse.json(
    {
      pesan: "Watchlist berhasil ditambahkan.",
      data: itemBaru,
    },
    { status: 201 }
  );
}
