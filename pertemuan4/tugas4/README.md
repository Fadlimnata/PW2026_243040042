
# CineTrack - Katalog dan Watchlist Serial TV

## Identitas Mahasiswa

- Nama: Fadli Muhammad R.
- NRP: 243040042
- Mata Kuliah: Praktikum Pemrograman Web
- Pertemuan: 4
- Tugas: Tugas Terstruktur 4

## Deskripsi Aplikasi

CineTrack merupakan aplikasi berbasis web untuk mengelola
daftar tontonan serial TV dan mengeksplorasi berbagai
serial melalui API publik TVmaze.

Aplikasi dikembangkan menggunakan Next.js 16 dengan
App Router, Server Component, Client Component,
Route Handlers, TypeScript, dan Tailwind CSS.

## Fitur Aplikasi

- Menampilkan katalog serial dari API publik TVmaze.
- Menampilkan halaman detail serial berdasarkan ID.
- Loading UI, Error UI, dan halaman Not Found.
- Menampilkan daftar watchlist.
- Menambah, mengubah, dan menghapus watchlist.
- Mengubah status tontonan.
- Pencarian berdasarkan judul.
- Filter genre dan status tontonan.
- Ringkasan jumlah serial dan status tontonan.
- Validasi input dan penanganan kesalahan API.
- Antarmuka responsif.

## Teknologi

- Next.js 16
- React
- TypeScript
- Tailwind CSS
- PostCSS
- TVmaze API
- Postman
- Node.js dan npm

## Cara Menjalankan Aplikasi

Pastikan Node.js dan npm sudah terinstal.

Buka terminal pada folder tugas4, kemudian jalankan:

    npm install

Untuk menjalankan mode development:

    npm run dev -- --port 3001

Buka browser melalui:

    http://localhost:3001

Untuk menjalankan mode production:

    npm run build
    npm run start -- --port 3001

## Halaman Aplikasi

| Halaman | URL |
|---|---|
| Watchlist | / |
| Eksplorasi Serial | /eksplorasi |
| Detail Serial | /eksplorasi/[id] |

## API Publik

Aplikasi menggunakan API publik TVmaze.

- Daftar serial:
  https://api.tvmaze.com/shows?page=0
- Detail serial:
  https://api.tvmaze.com/shows/[id]

Pengambilan data dilakukan melalui Server Component
menggunakan async/await.

## REST API Watchlist

| Method | Endpoint | Keterangan |
|---|---|---|
| GET | /api/watchlist | Menampilkan seluruh data |
| GET | /api/watchlist?cari=dark | Mencari data |
| GET | /api/watchlist/[id] | Menampilkan detail |
| POST | /api/watchlist | Menambah data |
| PATCH | /api/watchlist/[id] | Mengubah data |
| DELETE | /api/watchlist/[id] | Menghapus data |

## HTTP Status Code

- 200 OK: Permintaan berhasil.
- 201 Created: Data berhasil ditambahkan.
- 400 Bad Request: Input atau format data tidak valid.
- 404 Not Found: Data berdasarkan ID tidak ditemukan.

## Pengujian

Pengujian dilakukan menggunakan browser dan Postman
untuk memeriksa seluruh operasi CRUD, validasi input,
penanganan ID tidak ditemukan, dan integrasi frontend.

Collection Postman tersedia pada file:

CineTrack_API_Tugas4.postman_collection.json

Saat menjalankan ulang Collection, sesuaikan ID pada
request PATCH dan DELETE dengan ID hasil POST terbaru.

Pemeriksaan kualitas kode:

    npx tsc --noEmit
    npx eslint app
    npm run build

## Penyimpanan Data

Data watchlist disimpan sementara pada memori server.
Data dapat kembali ke kondisi awal ketika server
dihentikan atau dimulai ulang.

## Sumber Data

TVmaze API:
https://www.tvmaze.com/api

## Kesimpulan

CineTrack menerapkan konsumsi API publik melalui
Server Component serta operasi CRUD melalui Route
Handlers yang terintegrasi dengan Client Component.
Aplikasi dilengkapi validasi input, penanganan error,
dan pengujian endpoint menggunakan Postman.
