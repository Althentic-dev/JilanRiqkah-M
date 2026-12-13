# Contributing ke NusaAlam

Terima kasih sudah tertarik berkontribusi! NusaAlam adalah aplikasi pembelajaran IPAS Kelas IV yang menyimpan seluruh data secara lokal di perangkat pengguna. Kontribusi kode, perbaikan aksesibilitas, laporan bug, dan perbaikan dokumentasi sangat kami hargai.

## Sebelum Memulai

1. Baca [README.md](./README.md) dan dokumen di `docs/`:
   - [docs/MODUL_AJAR.md](./docs/MODUL_AJAR.md) — **sumber kebenaran seluruh konten pembelajaran**.
   - [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) — arsitektur dan tech stack.
   - [docs/PRD.md](./docs/PRD.md) dan [docs/SPEC.md](./docs/SPEC.md) — kebutuhan produk dan spesifikasi teknis.
   - [docs/DESIGN.md](./docs/DESIGN.md) — design system **Aqua & Terra**.
   - [docs/WORKFLOW.md](./docs/WORKFLOW.md) — alur kerja pengembangan dan Git.
2. Cari issue yang sudah ada sebelum membuka issue baru.
3. Untuk perubahan besar, buka issue diskusi terlebih dahulu agar arah implementasi disepakati.

## Aturan Konten Pembelajaran

- **Jangan mengubah `docs/MODUL_AJAR.md`.** Dokumen tersebut adalah single source of truth dari modul ajar asli.
- Materi, soal, pilihan jawaban, kunci, rubrik, glosarium, dan daftar pustaka tidak boleh ditambah, dikurangi, atau diubah maknanya.
- Seluruh konten aplikasi berasal dari `src/data/*.ts`; jangan menulis teks pembelajaran langsung di komponen UI.
- Perubahan UX (navigasi, umpan balik, aksesibilitas) diperbolehkan selama tidak mengubah materi.

## Setup Pengembangan

Prasyarat: Node.js 20+ dan npm 10+.

```bash
npm ci
npm run dev
```

Aplikasi berjalan di `http://localhost:5173/JilanRiqkah-M/`.

## Perintah Penting

| Perintah | Kegunaan |
| :--- | :--- |
| `npm run dev` | Dev server Vite |
| `npm run lint` | ESLint seluruh proyek |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test` | Unit + component test (Vitest + RTL) |
| `npm run test:e2e` | E2E Playwright terhadap preview produksi |
| `npm run build` | Build produksi + PWA |
| `npm run preview` | Preview hasil build |
| `npm run icons` | Generate ikon PWA dari `public/icon.svg` |

Sebelum membuka PR, **seluruh** perintah berikut wajib lulus tanpa error:

```bash
npm run lint
npm run typecheck
npm run test
npm run test:e2e
npm run build
```

## Standar Kode

- **TypeScript strict**; hindari `any` baru dan pastikan tipe domain berasal dari `src/data` atau `src/db`.
- Gunakan komponen dari `src/components/ui/` (Radix UI + Tailwind). **Dilarang** memakai `alert()`, `confirm()`, `prompt()`, atau `<select>` native.
- Gunakan token warna Aqua & Terra dari `src/styles/tokens.css`; jangan menambahkan tema hijau atau warna acak.
- Semua elemen interaktif minimal **44×44 px**, memiliki label ARIA, dan dapat dioperasikan dengan keyboard (`focus-visible`).
- Tangani state **loading, empty, error, success, dan offline**.
- Jangan menambahkan backend, API cloud, atau layanan auth. Penyimpanan tetap lokal (IndexedDB/Dexie + `localStorage` untuk preferensi).
- Tulis test untuk logika baru (penskoran, validasi, skema backup) dan interaksi UI penting.

## Alur Git & Pull Request

1. Fork/branch dari `main` dengan nama deskriptif, misalnya `feat/improve-flashcard-filter`.
2. Commit dalam batch logis (2–5 commit per PR), bukan file per file. Gunakan subjek imperatif, misalnya:
   ```
   feat(lkpd): add per-item feedback for classification
   ```
3. Setiap commit yang dibuat melalui OpenCode diakhiri trailer:
   ```text

   Co-authored-by: OpenCode <noreply@opencode.ai>
   ```
4. Buat issue terfokus untuk setiap PR dan tautkan (mis. `Closes #12`) di deskripsi PR.
5. Isi checklist review PR dan pastikan seluruh item tercentang sebelum merge.
6. **Jangan pernah** force push, menghapus perubahan pengguna lain, atau melewati branch protection.
7. Release tag dibuat setiap 5 PR yang di-merge ke `main`.

## Definition of Done

- [ ] Seluruh quality gate lulus.
- [ ] Konten pembelajaran tetap utuh dan sesuai `docs/MODUL_AJAR.md`.
- [ ] Tidak ada horizontal overflow pada 375×812, 768×1024, dan 1280×800.
- [ ] Touch target ≥44px dan navigasi keyboard berfungsi.
- [ ] Tidak ada data yang dikirim ke server; backup tetap JSON lokal.
- [ ] Dokumentasi diperbarui jika perilaku aplikasi berubah.
