
export type Watchlist = {
  id: number;
  judul: string;
  genre: string;
  tahun: number;
  rating: number;
  selesai: boolean;
};

const dataAwal: Watchlist[] = [
  {
    id: 1,
    judul: "Breaking Bad",
    genre: "Drama",
    tahun: 2008,
    rating: 9.5,
    selesai: true,
  },
  {
    id: 2,
    judul: "Dark",
    genre: "Mystery",
    tahun: 2017,
    rating: 8.7,
    selesai: false,
  },
  {
    id: 3,
    judul: "Stranger Things",
    genre: "Science Fiction",
    tahun: 2016,
    rating: 8.7,
    selesai: false,
  },
];

const globalStore = globalThis as typeof globalThis & {
  cineTrackStore?: Watchlist[];
  cineTrackNextId?: number;
};

if (!globalStore.cineTrackStore) {
  globalStore.cineTrackStore = dataAwal.map(
    (item) => ({ ...item })
  );
}

if (globalStore.cineTrackNextId === undefined) {
  globalStore.cineTrackNextId =
    Math.max(
      0,
      ...globalStore.cineTrackStore.map((item) => item.id)
    ) + 1;
}

export function getSemuaWatchlist(): Watchlist[] {
  return globalStore.cineTrackStore!;
}

export function setSemuaWatchlist(
  daftarBaru: Watchlist[]
): void {
  globalStore.cineTrackStore = daftarBaru;
}

export function buatIdBaru(): number {
  const id = globalStore.cineTrackNextId!;
  globalStore.cineTrackNextId = id + 1;
  return id;
}
