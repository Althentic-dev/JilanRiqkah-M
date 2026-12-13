# Dukungan

Butuh bantuan menggunakan atau mengembangkan NusaAlam? Mulai dari sini.

## Dokumentasi

- **README:** [README.md](./README.md) — ringkasan fitur, tech stack, dan cara menjalankan.
- **Dokumen teknis:** folder [`docs/`](./docs/) berisi modul ajar, konteks, arsitektur, PRD, desain, spesifikasi, dan alur kerja.
- **Aplikasi live:** https://althentic-dev.github.io/JilanRiqkah-M/
- **Panduan internal aplikasi:** buka halaman **Mode Guru** di aplikasi untuk skenario mengajar, kunci jawaban, dan rubrik.

## Cara Mendapatkan Bantuan

1. **Cari dulu** di issue yang sudah ada: https://github.com/Althentic-dev/JilanRiqkah-M/issues
2. Jika belum ada, buka issue baru dan pilih kategori yang sesuai:
   - **Bug** — sertakan langkah reproduksi, browser/perangkat, versi aplikasi (halaman Pengaturan), dan screenshot bila ada.
   - **Fitur/ide** — jelaskan masalah yang ingin diselesaikan, bukan hanya solusinya.
   - **Pertanyaan penggunaan** — jelaskan halaman dan langkah yang sudah dicoba.
3. Untuk pertanyaan pengembangan, sertakan output `npm run lint`, `npm run typecheck`, atau log error lengkap.

## Masalah Umum

| Gejala | Solusi |
| :--- | :--- |
| Progres tidak tersimpan | Pastikan bukan mode incognito/private yang memblokir IndexedDB, dan jangan hapus data situs. |
| Aplikasi tidak bisa offline | Buka sekali sampai selesai dimuat, tunggu service worker aktif (halaman Pengaturan), lalu muat ulang. |
| Data hilang setelah ganti perangkat | Data bersifat lokal. Ekspor JSON di halaman **Pengaturan** lalu impor di perangkat baru. |
| Impor JSON gagal | Gunakan file hasil ekspor aplikasi ini (berisi `appId: nusaalam-jilanriqkah-m`), bukan file lain. |
| Gambar LKPD gagal diunggah | Gunakan JPG/PNG/WebP maksimal 2 MB. |

## Keamanan

Untuk melaporkan kerentanan, **jangan** buka issue publik. Ikuti [SECURITY.md](./SECURITY.md).

## Berkontribusi

Panduan lengkap ada di [CONTRIBUTING.md](./CONTRIBUTING.md). Semua interaksi mengikuti [CODE_OF_CONDUCT.md](./CODE_OF_CONDUCT.md).

## Lisensi

Proyek ini berlisensi **All Rights Reserved** — lihat [LICENSE](./LICENSE).
