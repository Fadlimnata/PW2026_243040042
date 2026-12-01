
export type Serial = {
  id: number;
  url: string;
  name: string;
  genres: string[];
  language: string | null;
  status: string;
  premiered: string | null;
  ended: string | null;
  runtime: number | null;
  rating: {
    average: number | null;
  };
  image: {
    medium: string;
    original: string;
  } | null;
  summary: string | null;
};

const BASE_URL = "https://api.tvmaze.com";

export async function getDaftarSerial(): Promise<Serial[]> {
  const response = await fetch(
    `${BASE_URL}/shows?page=0`,
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error("Gagal mengambil daftar serial.");
  }

  const data: Serial[] = await response.json();

  return data.slice(0, 24);
}

export async function getDetailSerial(
  id: string
): Promise<Serial | null> {
  if (!/^[1-9]\d*$/.test(id)) {
    return null;
  }

  const response = await fetch(
    `${BASE_URL}/shows/${id}`,
    { cache: "no-store" }
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Gagal mengambil detail serial.");
  }

  return response.json();
}

export function bersihkanHtml(
  teks: string | null
): string {
  return teks
    ? teks.replace(/<[^>]*>/g, "")
    : "Sinopsis belum tersedia.";
}
