# WORKFLOW.md — Alur Pengguna, Data, Pengembangan & Deployment

**Sumber Kebenaran Konten:** [MODUL_AJAR.md](./MODUL_AJAR.md)  
**Dokumen Terkait:** [ARCHITECTURE.md](./ARCHITECTURE.md) | [PRD.md](./PRD.md) | [SPEC.md](./SPEC.md)

---

## 1. User Flow (Alur Pengguna)

### A. Alur Peserta Didik (Mengikuti Discovery Learning 2 Pertemuan)

```text
[Buka Aplikasi NusaAlam]
        |
        v
[Beranda: Cek Profil Kelompok/Siswa & Progres]
        |
        +---> (Pertemuan 1: Jenis & Sifat SDA)
        |       1. Baca Bahan Ajar Bagian 1 & 2 (/materi)
        |       2. Eksplorasi Flashcards Kartu Benda Alam
        |       3. Kerjakan LKPD 1 (/lkpd):
        |          - Kegiatan A (Tabel 5 Benda Alam + Cek Jawaban)
        |          - Kegiatan B (Observasi 3 Benda Sekolah)
        |          - Kegiatan C (2 Pertanyaan Reflektif)
        |
        +---> (Pertemuan 2: Pemanfaatan & Pelestarian SDA)
        |       1. Baca Bahan Ajar Bagian 3 & 4 (/materi)
        |       2. Kerjakan LKPD 2 (/lkpd):
        |          - Baca Studi Kasus "Desa Asri"
        |          - Kegiatan A (Analisis Kasus)
        |          - Kegiatan B (Pasangkan SDA & Hasil + Cek)
        |          - Kegiatan C (Action Plan 3 Langkah)
        |       3. Kerjakan Evaluasi Sumatif (/evaluasi):
        |          - 10 Soal Pilihan Ganda + 2 Soal Uraian
        |          - Lihat Skor PG & Nilai Akhir
        |       4. Isi Refleksi Peserta Didik (/refleksi)
        |
        +---> (Pengayaan / Mandiri)
                - Kerjakan LKPD 3 Kliping Visual SDA (/lkpd)
                - Cari istilah di Glosarium (/glosarium)
                - Ekspor Backup JSON (/pengaturan)
```

### B. Alur Guru / Pendidik
1. Aktifkan **Mode Guru** melalui tombol toggle di header atau halaman `/pengaturan` (dengan dialog konfirmasi).
2. Buka halaman `/guru` untuk mengakses:
   - **Skenario Pembelajaran** Pertemuan 1 & 2 (lengkap dengan alokasi waktu 70 menit per pertemuan).
   - **Kunci Jawaban & Pedoman Penskoran** Evaluasi Sumatif serta Kunci LKPD 1 & 2.
   - **Rubrik Penilaian** (Kliping LKPD 3, Sikap Profil Pelajar Pancasila, Kinerja Presentasi & *Gallery Walk*).
3. Gunakan `/evaluasi` atau `/refleksi` untuk menilai uraian siswa (input skor Uraian 1 & 2 maks `20`) dan mencatat **Refleksi Guru** (3 poin).

---

## 2. Application Workflow

1. **Inisialisasi Aplikasi (`App.tsx`)**:
   - Memuat CSS Tokens (`Aqua & Terra`).
   - Membuka koneksi `NusaAlamDB` (Dexie.js). Jika belum ada profil, otomatis membuat 1 profil default (`Siswa Kelas IV`).
   - Membaca `nusaalam_view_mode` dari `localStorage`.
   - Mendaftarkan Service Worker PWA (`vite-plugin-pwa`) dan listener `online`/`offline`.
2. **Navigasi & Sinkronisasi Reaktif**:
   - Setiap perubahan pada tabel Dexie (`learningProgress`, `lkpd1Submissions`, `lkpd2Submissions`, `clippingWorks`, `evaluationAttempts`, `reflections`) otomatis memicu pembaruan UI melalui `useLiveQuery` di Beranda dan halaman terkait.

---

## 3. Data Flow (Aliran Data Lokal)

```text
[Form / Interaksi UI]
        |
        v
[React Hook Form + Validasi Zod] ---> (Jika gagal: tampilkan pesan error field)
        | (Valid)
        v
[Domain / Scoring Utils] (mis. hitung skor PG 10x8, cek kunci LKPD 1A/2B)
        |
        v
[Dexie.js Repository] ---> [IndexedDB Browser (NusaAlamDB)]
                                   |
        +--------------------------+--------------------------+
        |                                                     |
        v                                                     v
[useLiveQuery -> Update UI & Progress]          [Backup Service: Ekspor/Impor JSON]
```

- **Gambar Kliping (LKPD 3)**: File gambar yang dipilih pengguna divalidasi tipe/ukurannya (`<= 2 MB`), dikonversi/dikompresi di browser menjadi DataURL, lalu disimpan langsung di IndexedDB (`clippingWorks`) tanpa pernah dikirim ke server mana pun.

---

## 4. Development Workflow & Git Guidelines

### A. Setup & Perintah Pengembangan Lokal
1. Install dependencies: `npm install`
2. Jalankan dev server: `npm run dev`
3. Jalankan linting & typecheck: `npm run lint` dan `npm run typecheck`
4. Jalankan unit & component tests: `npm run test`
5. Jalankan E2E tests: `npm run test:e2e`
6. Jalankan production build & preview PWA: `npm run build` lalu `npm run preview`

### B. Aturan Git & Pull Request (Wajib Dipatuhi)
- Bekerja langsung di root proyek (jangan menggunakan separate worktree).
- Gunakan subjek commit imperatif yang ringkas (opsional dengan scope), contoh: `feat(lkpd): add interactive lkpd 1 and 2 forms`.
- Commit **per batch logis** (kelompokkan kode, test, dan dokumentasi terkait; target 2–5 commit per PR). **Jangan commit file demi file.**
- Setiap commit yang dibuat oleh OpenCode harus diakhiri trailer berikut setelah satu baris kosong:

```text
Co-authored-by: OpenCode <noreply@opencode.ai>
```

- Buat issue terfokus untuk setiap PR dan tautkan di deskripsi PR.
- Setelah membuka PR: review kode, centang seluruh item review hingga selesai, lalu merge PR ke `main`.
- Setelah setiap **5 PR** berhasil di-merge ke `main`, buat **release tag** versi proyek (misal `v0.1.0`, `v0.2.0`).
- **Larangan keras**: Jangan pernah `force push`, jangan menghapus perubahan user yang sudah ada, jangan bypass *branch protection*, dan jangan mengklaim PR/merge/deploy berhasil tanpa verifikasi nyata.

---

## 5. Testing & Deployment Workflow

### A. Quality Gate Sebelum Commit / PR / Deploy
Seluruh langkah berikut harus lolos tanpa error:
1. `npm run lint` (ESLint)
2. `npm run typecheck` (`tsc --noEmit`)
3. `npm run test` (Vitest + React Testing Library)
4. `npm run test:e2e` (Playwright pada viewport Desktop, Tablet, Mobile)
5. `npm run build` (Vite build + generate `manifest.webmanifest` & `sw.js`)

### B. Pipeline Deployment ke GitHub Pages
1. Push / Merge PR ke branch `main` di repository `https://github.com/Althentic-dev/JilanRiqkah-M`.
2. Workflow `.github/workflows/deploy.yml` berjalan otomatis:
   - Checkout repo -> Setup Node.js LTS -> `npm ci`
   - Jalankan `npm run lint`, `npm run typecheck`, `npm run test`
   - Jalankan `npm run build` (dengan `base: '/JilanRiqkah-M/'`)
   - Upload artifact folder `dist/` (`actions/upload-pages-artifact`)
   - Deploy ke GitHub Pages (`actions/deploy-pages`)
3. Verifikasi hasil live di `https://althentic-dev.github.io/JilanRiqkah-M/`, pastikan:
   - Seluruh rute `HashRouter` dapat diakses.
   - `manifest.webmanifest` dan Service Worker aktif.
   - Aplikasi tetap dapat dibuka dan digunakan saat jaringan dimatikan (*offline*).
