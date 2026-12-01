
import { NextResponse } from "next/server";

import {
  getSemuaWatchlist,
  setSemuaWatchlist,
  type Watchlist,
} from "@/app/lib/watchlistStore";

import {
  validasiWatchlist,
} from "@/app/lib/validasiWatchlist";

export const dynamic = "force-dynamic";

type Context = {
  params: Promise<{ id: string }>;
};

function tidakDitemukan(id: string) {
  return NextResponse.json(
    {
      pesan: `Watchlist dengan ID ${id} tidak ditemukan.`,
    },
    { status: 404 }
  );
}

// GET /api/watchlist/[id]
export async function GET(
  _request: Request,
  { params }: Context
) {
  const { id } = await params;

  const item = getSemuaWatchlist().find(
    (data) => data.id === Number(id)
  );

  if (!item) {
    return tidakDitemukan(id);
  }

  return NextResponse.json(
    { data: item },
    { status: 200 }
  );
}

// PATCH /api/watchlist/[id]
export async function PATCH(
  request: Request,
  { params }: Context
) {
  const { id } = await params;

  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { pesan: "Format JSON tidak valid." },
      { status: 400 }
    );
  }

  const daftar = getSemuaWatchlist();

  const item = daftar.find(
    (data) => data.id === Number(id)
  );

  if (!item) {
    return tidakDitemukan(id);
  }

  const error = validasiWatchlist(body, true);

  if (error) {
    return NextResponse.json(
      { pesan: error },
      { status: 400 }
    );
  }

  const perubahan = body as Partial<
    Omit<Watchlist, "id">
  >;

  const itemBaru: Watchlist = {
    ...item,
    ...perubahan,
    judul: perubahan.judul?.trim() ?? item.judul,
    genre: perubahan.genre?.trim() ?? item.genre,
  };

  setSemuaWatchlist(
    daftar.map((data) =>
      data.id === Number(id) ? itemBaru : data
    )
  );

  return NextResponse.json(
    {
      pesan: "Watchlist berhasil diperbarui.",
      data: itemBaru,
    },
    { status: 200 }
  );
}

// DELETE /api/watchlist/[id]
export async function DELETE(
  _request: Request,
  { params }: Context
) {
  const { id } = await params;

  const daftar = getSemuaWatchlist();

  const ada = daftar.some(
    (data) => data.id === Number(id)
  );

  if (!ada) {
    return tidakDitemukan(id);
  }

  setSemuaWatchlist(
    daftar.filter(
      (data) => data.id !== Number(id)
    )
  );

  return NextResponse.json(
    {
      pesan: `Watchlist dengan ID ${id} berhasil dihapus.`,
    },
    { status: 200 }
  );
}
