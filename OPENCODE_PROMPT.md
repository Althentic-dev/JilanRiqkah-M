# OPENCODE_PROMPT.md — Master Implementation Prompt (NusaAlam / Project 2)

Anda bertugas sebagai **Senior Fullstack Frontend Engineer, UI/UX Engineer, dan QA Engineer** untuk membangun aplikasi web pembelajaran interaktif **NusaAlam** (*Mengenal Sumber Daya Alam dan Pemanfaatannya dalam Kehidupan Sehari-hari — IPAS Fase B Kelas IV*) hingga siap produksi dan ter-deploy di GitHub Pages (`https://github.com/Althentic-dev/JilanRiqkah-M`).

---

## 1. ATURAN WAJIB SEBELUM CODING

1. **Periksa Repository Terlebih Dahulu**:
   - Cek struktur direktori root, `git status`, `git branch`, dan file yang sudah ada di repository.
   - Bekerja langsung di root proyek (jangan membuat worktree terpisah).
2. **Baca Seluruh Dokumentasi Secara Utuh**:
   Sebelum menulis kode aplikasi, baca dan pahami seluruh file berikut secara berurutan:
   - `docs/MODUL_AJAR.md` (**Single Source of Truth** seluruh konten pembelajaran)
   - `docs/CONTEXT.md`
   - `docs/ARCHITECTURE.md`
   - `docs/PRD.md`
   - `docs/DESIGN.md`
   - `docs/SPEC.md`
   - `docs/WORKFLOW.md`
3. **Integritas Konten 100%**:
   - Jangan menghilangkan, meringkas sembarangan, atau mengarang materi pembelajaran, soal, pilihan jawaban, kunci jawaban, rubrik penilaian, glosarium, maupun daftar pustaka dari `docs/MODUL_AJAR.md`.

---

## 2. SPESIFIKASI TEKNIS & ARSITEKTUR YANG HARUS DIIMPLEMENTASIKAN

### A. Tech Stack
- **React + TypeScript + Vite** (`base: '/JilanRiqkah-M/'` untuk production build GitHub Pages)
- **Tailwind CSS + CSS Variables** (`src/styles/tokens.css` sesuai `docs/DESIGN.md`)
- **React Router (`HashRouter`)**
- **Radix UI Primitives** untuk seluruh komponen UI interaktif
- **Lucide React** untuk seluruh ikon
- **React Hook Form + Zod** untuk manajemen form & validasi
- **Dexie.js (IndexedDB)** untuk 100% penyimpanan lokal (`NusaAlamDB`) + `localStorage` hanya untuk preferensi ringan (`nusaalam_view_mode`, `nusaalam_active_profile_id`)
- **PWA** dengan `vite-plugin-pwa` dan Workbox (`manifest.webmanifest`, service worker, offline precaching)
- **Testing**: Vitest + React Testing Library + Playwright

### B. Identitas Visual ("Aqua & Terra")
- **WAJIB** menerapkan palet **Aqua & Terra** (*Cerulean Ocean Blue* `#0284C7` / `#0C4A6E` + *Warm Terracotta* `#EA580C` / `#F59E0B` + latar `#F8FAFC` / `#FFFFFF`) sesuai `docs/DESIGN.md`.
- **DILARANG** menggunakan tema hijau Project 1 atau kontrol default browser (`alert`, `confirm`, `prompt`, `<select>` native tanpa kustomisasi).
- Implementasikan ke-13 komponen UI custom di `src/components/ui/`: `Button`, `Card`, `Select`, `Dialog`, `Drawer`, `Popover`, `Tooltip`, `Navigation` (`MainLayout`), `FormField`, `ProgressBar`, `Badge`, `Tabs` & `Accordion`, dan `Toast`.

### C. Database Lokal & Fitur Lengkap
Implementasikan seluruh fitur sesuai `docs/PRD.md` dan `docs/SPEC.md` (bukan sekadar mockup):
1. **Beranda (`/`)**: Identitas profil lokal, *Hero Summary Card*, ringkasan progres 6 milestone, Tujuan Pembelajaran (TP 1–4), Pemahaman Bermakna, Pertanyaan Pemantik 1 & 2, Profil Pelajar Pancasila, dan alur Pertemuan 1 & 2.
2. **Materi & Flashcards (`/materi`)**: Seluruh Lampiran A + Flashcards interaktif bolak-balik (*flip*) dengan penanda paham dan filter kategori (*Hayati/Non-Hayati*, *Dapat/Tidak Dapat Diperbarui*).
3. **LKPD Interaktif (`/lkpd`)**:
   - **LKPD 1**: Kegiatan A (klasifikasi 5 benda alam + cek jawaban), Kegiatan B (observasi 3 benda sekolah dengan baris 1 default modul), Kegiatan C (2 pertanyaan reflektif).
   - **LKPD 2**: Studi Kasus *Desa Asri*, Kegiatan A (2 pertanyaan analisis), Kegiatan B (penjodohan 3 pasangan menggunakan Custom Select + cek jawaban), Kegiatan C (*Action Plan* 3 langkah).
   - **LKPD 3 (Pengayaan)**: Upload gambar lokal *SDA Hayati* & *SDA Non-Hayati* (validasi `<= 2 MB` / kompresi lokal, tersimpan di IndexedDB), deskripsi pemanfaatan, serta Rubrik Karya Kliping.
4. **Evaluasi Sumatif (`/evaluasi`)**: 10 soal Pilihan Ganda (`skor = benar * 8`, maks `80`) + 2 soal Uraian (maks `20`), total nilai akhir maks `100`, riwayat percobaan di Dexie.js, dan pembahasan.
5. **Refleksi (`/refleksi`)**: Refleksi Peserta Didik (3 poin) dan Refleksi Guru (3 poin saat Mode Guru aktif).
6. **Glosarium & Daftar Pustaka (`/glosarium`)**: 8 istilah dengan pencarian *real-time* + 3 referensi daftar pustaka.
7. **Mode Guru (`/guru`)**: Toggle peran Siswa/Guru dengan dialog konfirmasi; menampilkan Skenario Pembelajaran Pertemuan 1 & 2, Rencana Asesmen & Tindak Lanjut, Kunci Jawaban & Pedoman Penskoran, serta seluruh Rubrik Penilaian (Kliping, Sikap, Presentasi/*Gallery Walk*).
8. **Pengaturan & Backup (`/pengaturan`)**: Edit profil lokal, **Ekspor JSON**, **Impor JSON** (tervalidasi `backupJsonSchema` Zod), Reset Data Lokal, dan indikator status PWA/Offline.

---

## 3. RESPONSIVITAS, AKSESIBILITAS & UI STATES

- Uji dan pastikan tampilan optimal di **Desktop** (`1280×800`), **Tablet** (`768×1024`), dan **PWA Mobile** (`375×812`).
- Pastikan **tidak ada horizontal overflow** (`scrollWidth <= innerWidth`) di semua ukuran layar.
- Seluruh elemen interaktif wajib memiliki *touch target* minimal **44×44 px**.
- Bottom navigation mobile wajib menggunakan `safe-area-inset-bottom`.
- Implementasikan *Loading, Empty, Error, Success,* dan *Offline* states secara lengkap, serta navigasi keyboard & `focus-visible`.

---

## 4. QUALITY ASSURANCE, TESTING & DEPLOYMENT

Jalankan dan pastikan seluruh perintah berikut **lulus tanpa error**:
1. `npm run lint`
2. `npm run typecheck`
3. `npm run test` (Unit test penskoran, validasi LKPD, skema backup JSON + Component/Integration test dengan `fake-indexeddb`)
4. `npm run test:e2e` (Playwright: alur belajar lengkap, persistensi reload, viewport Desktop/Tablet/Mobile tanpa horizontal overflow, dan verifikasi offline preview)
5. `npm run build` (Pastikan `dist/manifest.webmanifest` dan `dist/sw.js` terbentuk dengan base path `/JilanRiqkah-M/`)

Siapkan workflow GitHub Actions di `.github/workflows/deploy.yml` untuk build & deploy otomatis ke GitHub Pages saat push ke `main`.

---

## 5. ATURAN GIT & PULL REQUEST

- Gunakan subjek commit imperatif yang ringkas (mis. `feat(lkpd): implement interactive lkpd 1-3 forms`).
- Commit per batch logis (2–5 commit per PR); **jangan commit file per file**.
- Setiap commit wajib diakhiri trailer berikut setelah satu baris kosong:

```text
Co-authored-by: OpenCode <noreply@opencode.ai>
```

- Buat issue terfokus untuk setiap PR, tautkan issue di PR, review seluruh item hingga selesai sebelum merge, dan buat release tag setiap 5 PR yang berhasil di-merge ke `main`.
- Jangan pernah *force push*, menghapus perubahan user, atau mengklaim keberhasilan tanpa verifikasi nyata.

---

## 6. LAPORAN AKHIR YANG WAJIB DISERAHKAN

Setelah seluruh implementasi, testing, dan build selesai, berikan laporan akhir yang mencakup:
1. Ringkasan struktur direktori proyek yang dibuat.
2. Daftar fitur & file dokumentasi yang telah diimplementasikan.
3. Output aktual hasil `lint`, `typecheck`, `test` (Vitest/RTL), `test:e2e` (Playwright), dan `build`.
4. Instruksi deployment ke GitHub Pages (`https://github.com/Althentic-dev/JilanRiqkah-M`).
