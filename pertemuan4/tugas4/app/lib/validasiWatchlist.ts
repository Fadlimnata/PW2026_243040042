
const fieldDiizinkan = [
  "judul",
  "genre",
  "tahun",
  "rating",
  "selesai",
];

export function validasiWatchlist(
  body: unknown,
  sebagian = false
): string | null {
  if (
    typeof body !== "object" ||
    body === null ||
    Array.isArray(body)
  ) {
    return "Body harus berupa objek JSON.";
  }

  const data = body as Record<string, unknown>;

  if (Object.keys(data).length === 0) {
    return "Data tidak boleh kosong.";
  }

  if (
    Object.keys(data).some(
      (key) => !fieldDiizinkan.includes(key)
    )
  ) {
    return "Terdapat field yang tidak diizinkan.";
  }

  if (!sebagian || "judul" in data) {
    if (
      typeof data.judul !== "string" ||
      !data.judul.trim() ||
      data.judul.trim().length > 120
    ) {
      return "Judul wajib diisi, maksimal 120 karakter.";
    }
  }

  if (!sebagian || "genre" in data) {
    if (
      typeof data.genre !== "string" ||
      !data.genre.trim() ||
      data.genre.trim().length > 60
    ) {
      return "Genre wajib diisi, maksimal 60 karakter.";
    }
  }

  if (!sebagian || "tahun" in data) {
    if (
      typeof data.tahun !== "number" ||
      !Number.isInteger(data.tahun) ||
      data.tahun < 1900 ||
      data.tahun > new Date().getFullYear()
    ) {
      return "Tahun rilis tidak valid.";
    }
  }

  if (!sebagian || "rating" in data) {
    if (
      typeof data.rating !== "number" ||
      !Number.isFinite(data.rating) ||
      data.rating < 0 ||
      data.rating > 10
    ) {
      return "Rating harus berupa angka antara 0 dan 10.";
    }
  }

  if (
    "selesai" in data &&
    typeof data.selesai !== "boolean"
  ) {
    return "Status selesai harus berupa boolean.";
  }

  return null;
}
