# ARCHITECTURE.md — Arsitektur Sistem Aplikasi NusaAlam

**Proyek:** Aplikasi Pembelajaran IPAS Kelas IV — *Mengenal Sumber Daya Alam dan Pemanfaatannya dalam Kehidupan Sehari-hari*  
**Sumber Kebenaran Konten:** [MODUL_AJAR.md](./MODUL_AJAR.md)  
**Konteks Produk:** [CONTEXT.md](./CONTEXT.md)  
**Repository Target:** `https://github.com/Althentic-dev/JilanRiqkah-M`

---

## 1. Arsitektur Sistem Secara Keseluruhan

Aplikasi **NusaAlam** menggunakan arsitektur **100% Client-Side Static Web Application & Progressive Web App (PWA)** dengan pendekatan **Local-First**. Seluruh logika aplikasi, konten pembelajaran, validasi formulir, kalkulasi skor, dan penyimpanan data berjalan langsung di browser pengguna tanpa ketergantungan pada backend server, cloud database, atau layanan autentikasi eksternal.

```text
+-------------------------------------------------------------------+
|                        USER DEVICE / BROWSER                       |
|                                                                   |
|  +-------------------------------------------------------------+  |
|  |                     React 18 + TypeScript                   |  |
|  |  +-------------------+  +---------------+  +-------------+  |  |
|  |  | Pages & Features  |  | Custom UI Kit |  | Form & Val. |  |  |
|  |  | (Modul, LKPD 1-3, |  | (Radix UI +   |  | (React Hook |  |  |
|  |  |  Flashcard, Kuis, |  |  Tailwind +   |  |  Form + Zod)|  |  |
|  |  |  Refleksi, Guru)  |  |  Aqua&Terra)  |  |             |  |  |
|  |  +---------+---------+  +-------+-------+  +------+------+  |  |
|  |            |                    |                 |         |  |
|  |            +--------------------+-----------------+         |  |
|  |                                 |                           |  |
|  |                    +------------v------------+              |  |
|  |                    |  Application State &    |              |  |
|  |                    |  Domain Services Layer  |              |  |
|  |                    +------------+------------+              |  |
|  |                                 |                           |  |
|  |         +-----------------------+-----------------------+   |  |
|  |         |                                               |   |  |
|  |  +------v-------+                              +--------v-+ |  |
|  |  |  Dexie.js    |                              |localStorage|  |
|  |  | (IndexedDB)  |                              |(Preferensi)|  |
|  |  +------+-------+                              +----------+ |  |
|  |         |                                                   |  |
|  |  +------v-------+                                           |  |
|  |  | JSON Backup  |  (Manual Export / Import File .json)      |  |
|  |  +--------------+                                           |  |
|  +-------------------------------------------------------------+  |
|                                                                   |
|  +-------------------------------------------------------------+  |
|  |          Service Worker (Workbox / vite-plugin-pwa)         |  |
|  |     Precache App Shell, Assets, & Offline Fallback          |  |
|  +-------------------------------------------------------------+  |
+-------------------------------------------------------------------+
                                  ^
                                  | HTTPS Static Delivery (Initial Load & Updates)
                                  v
+-------------------------------------------------------------------+
|                  GitHub Pages (Static Hosting)                     |
|         Built via GitHub Actions from `main` branch               |
+-------------------------------------------------------------------+
```

### Prinsip Arsitektur Utama
1. **Zero Backend Dependency**: Tidak ada pemanggilan API eksternal saat runtime. Aplikasi tetap berfungsi penuh setelah di-cache oleh Service Worker meskipun perangkat dalam kondisi *offline*.
2. **Static Content as Typed Data**: Seluruh materi dari [MODUL_AJAR.md](./MODUL_AJAR.md) (Tujuan Pembelajaran, Bahan Ajar, Soal Evaluasi, Kunci Jawaban, Rubrik, Glosarium, Daftar Pustaka) dikemas menjadi modul data TypeScript yang *immutable* dan *type-safe* di sisi frontend.
3. **Local Persistence**: Seluruh progres belajar siswa, jawaban LKPD 1–3, gambar kliping lokal, skor evaluasi sumatif, dan catatan refleksi disimpan di **IndexedDB** melalui **Dexie.js**.
4. **Hash-Based Routing**: Menggunakan `HashRouter` dari React Router agar seluruh rute SPA aman saat di-host di sub-path GitHub Pages (`/JilanRiqkah-M/`) tanpa masalah 404 saat *refresh*.

---

## 2. Tech Stack

| Lapisan | Teknologi | Peran & Alasan Pemilihan |
| :--- | :--- | :--- |
| **Core Framework** | **React 18+ & TypeScript** | Komponen modular, *strict type-checking* untuk mencegah bug struktur data modul/kuis. |
| **Build Tool** | **Vite** | *Dev server* cepat, *tree-shaking* optimal, dukungan penuh `base` path GitHub Pages dan plugin PWA. |
| **Styling & Tokens** | **Tailwind CSS + CSS Variables** | Utilitas responsif cepat dipadukan dengan CSS Custom Properties (`--color-*`, `--space-*`, `--radius-*`) untuk tema **Aqua & Terra**. |
| **Routing** | **React Router (`HashRouter`)** | Navigasi antar halaman (`/#/`, `/#/materi`, `/#/lkpd`, dll.) yang kompatibel penuh dengan static hosting GitHub Pages. |
| **Headless UI** | **Radix UI Primitives** | Aksesibilitas keyboard, ARIA attributes, dan fokus otomatis untuk komponen custom (Dialog, Select, Tabs, Accordion, Tooltip, Popover, Toast). |
| **Icons** | **Lucide React** | Ikon vektor konsisten untuk seluruh navigasi, kategori SDA, status progres, dan aksi pengguna. |
| **Forms & Validation** | **React Hook Form + Zod** | Validasi input LKPD, identifikasi kelompok/siswa, refleksi, dan skema impor JSON backup. |
| **Local Database** | **Dexie.js (IndexedDB)** | Wrapper terstruktur di atas IndexedDB untuk penyimpanan relasional lokal, query reaktif (`useLiveQuery`), dan penyimpanan gambar kliping lokal. |
| **Preferences** | **Web `localStorage`** | Hanya untuk preferensi sederhana: mode tampilan (`student` / `teacher`), identitas sesi aktif, dan status banner/onboarding. |
| **PWA & Offline** | **vite-plugin-pwa + Workbox** | Generate `manifest.webmanifest`, registrasi Service Worker, dan precaching aset statis untuk mode offline. |
| **Testing** | **Vitest, React Testing Library, Playwright** | Unit test logika penskoran & validasi, component test interaksi UI/LKPD, dan E2E test alur belajar & offline/responsive. |
| **CI/CD & Hosting** | **GitHub Actions + GitHub Pages** | Otomatisasi lint, typecheck, test, build, dan deploy statis ke `https://althentic-dev.github.io/JilanRiqkah-M/`. |

---

## 3. Struktur Frontend

Organisasi direktori frontend dirancang secara *feature-oriented* dan modular agar mudah dipelihara:

```text
src/
├── app/
│   ├── App.tsx                  # Root app, providers (Router, Toast, Theme/Mode)
│   ├── routes.tsx               # Definisi seluruh rute HashRouter
│   └── layouts/
│       ├── MainLayout.tsx       # Shell utama: Header, Sidebar (Desktop/Tablet), BottomNav (Mobile)
│       └── TeacherBanner.tsx    # Indikator aktif Mode Guru & navigasi cepat rubrik
├── assets/                      # Ikon PWA, ilustrasi SVG lokal (peta/spesimen SDA)
├── components/
│   ├── ui/                      # Custom UI System berbasis Radix UI + Tailwind (Aqua & Terra)
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Badge.tsx
│   │   ├── Dialog.tsx
│   │   ├── Drawer.tsx
│   │   ├── Select.tsx
│   │   ├── Tabs.tsx
│   │   ├── Accordion.tsx
│   │   ├── Tooltip.tsx
│   │   ├── Popover.tsx
│   │   ├── ProgressBar.tsx
│   │   ├── FormField.tsx
│   │   └── Toast.tsx
│   └── common/                  # Komponen lintas fitur (OfflineBanner, EmptyState, ConfirmModal)
├── data/                        # Konten statis terstruktur langsung dari MODUL_AJAR.md
│   ├── moduleInfo.ts            # Bagian I & II (Identitas, CP, TP, Skenario Pertemuan 1 & 2)
│   ├── learningMaterials.ts     # Lampiran A (Pengertian, Klasifikasi, Pemanfaatan, Pelestarian)
│   ├── flashcardsData.ts        # Kartu Benda Alam SDA untuk eksplorasi & klasifikasi
│   ├── lkpdTemplates.ts         # Lampiran B (Struktur soal LKPD 1, 2, 3)
│   ├── evaluationQuestions.ts   # Lampiran C & D (10 PG, 2 Uraian, Kunci, Pedoman Skor)
│   ├── rubricsData.ts           # Lampiran D (Rubrik Kliping, Sikap, Presentasi/Gallery Walk)
│   └── glossaryAndRefs.ts       # Lampiran E & F (8 istilah glosarium, 3 daftar pustaka)
├── db/
│   ├── database.ts              # Inisialisasi Dexie.js & skema tabel IndexedDB
│   ├── repositories/            # Akses data per domain (progress, lkpd, evaluation, reflection, clipping)
│   └── backupService.ts         # Ekspor & impor JSON tervalidasi Zod
├── features/
│   ├── home/                    # Beranda, ringkasan progres, alur Pertemuan 1 & 2, Profil Pelajar
│   ├── learn/                   # Bahan Ajar interaktif, Flashcards SDA, Matriks 4 Kuadran
│   ├── lkpd/                    # LKPD 1 (Klasifikasi & Observasi), LKPD 2 (Desa Asri & Jodohkan), LKPD 3 (Kliping)
│   ├── evaluation/              # Tes Evaluasi Sumatif (10 PG + 2 Uraian), hasil & pembahasan
│   ├── reflection/              # Refleksi Peserta Didik & Refleksi Guru
│   ├── teacher/                 # Mode Guru: Skenario Mengajar, Kunci Jawaban, Rubrik Penilaian
│   ├── glossary/                # Glosarium searchable & Daftar Pustaka
│   └── settings/                # Manajemen Profil Lokal, Backup/Restore JSON, Reset Data, Status Offline
├── hooks/                       # Custom hooks (useOnlineStatus, useAppMode, useProgressSummary)
├── styles/
│   ├── tokens.css               # CSS Variables palet Aqua & Terra, tipografi, spacing, shadow
│   └── index.css                # Tailwind directives & base accessibility styles
└── utils/
    ├── scoring.ts               # Kalkulasi skor Evaluasi Sumatif & cek ketepatan LKPD
    └── formatters.ts            # Format tanggal lokal, sanitasi teks
```

---

## 4. Arsitektur Database Lokal

### A. Keputusan Penyimpanan
Mengikuti aturan proyek: **100% Local Database**. Tidak ada Supabase, Firebase, atau API cloud.

1. **IndexedDB (via Dexie.js)** menyimpan seluruh data inti pembelajaran:
   - **`profiles`**: Data identitas belajar lokal (nama siswa/kelompok, kelas, daftar anggota kelompok 1–4, mode aktif).
   - **`learningProgress`**: Status penyelesaian per sub-materi, pertemuan 1 & 2, dan kartu *flashcards* yang sudah dipelajari.
   - **`lkpdSubmissions`**: Jawaban tersimpan untuk LKPD 1 (Kegiatan A, B, C), LKPD 2 (Studi Kasus A, Pairing B, Action Plan C), dan skor latihan otomatis/catatan.
   - **`clippingWorks`**: Data karya pengayaan LKPD 3 (judul, kategori Hayati/Non-Hayati, gambar tersimpan sebagai `Blob`/DataURL terkompresi lokal, deskripsi pemanfaatan, serta penilaian diri/guru berdasarkan rubrik).
   - **`evaluationAttempts`**: Riwayat pengerjaan Evaluasi Sumatif (jawaban PG 1–10, jawaban Uraian 1–2, skor PG otomatis `0–80`, skor Uraian `0–20`, total nilai `0–100`, timestamp).
   - **`reflections`**: Catatan Refleksi Peserta Didik (3 poin refleksi) dan Refleksi Guru (3 poin refleksi).

2. **`localStorage`** hanya menyimpan preferensi UI ringan:
   - `nusaalam_active_profile_id`: ID profil lokal yang sedang aktif.
   - `nusaalam_view_mode`: `'student' | 'teacher'`.
   - `nusaalam_active_meeting_tab`: tab pertemuan terakhir yang dibuka.

### B. Backup & Restore Manual (JSON)
Karena data hanya tersimpan di perangkat pengguna, fitur **Ekspor & Impor JSON** disediakan pada menu Pengaturan/Data:
- **Ekspor**: Membaca seluruh tabel dari Dexie.js, membungkusnya dengan metadata versi skema (`schemaVersion`, `exportedAt`, `appId: 'nusaalam-jilanriqkah-m'`), mengonversi `Blob` gambar kliping menjadi Base64 DataURL agar portabel, lalu mengunduh file `.json`.
- **Impor**: Memvalidasi struktur file `.json` menggunakan skema **Zod** sebelum menulis ulang ke IndexedDB dalam transaksi atomik Dexie, sehingga data korup tidak merusak database lokal yang sudah ada.

---

## 5. Arsitektur PWA & Offline Support

Aplikasi dikonfigurasi menggunakan `vite-plugin-pwa` dengan strategi **Workbox `generateSW`**:

1. **Web App Manifest (`manifest.webmanifest`)**:
   - `name`: `NusaAlam — Modul IPAS Sumber Daya Alam`
   - `short_name`: `NusaAlam`
   - `start_url`: `/JilanRiqkah-M/`
   - `scope`: `/JilanRiqkah-M/`
   - `display`: `standalone`
   - `theme_color`: `#0284C7` (Cerulean Blue — Aqua & Terra)
   - `background_color`: `#F8FAFC`
   - `icons`: 192×192, 512×512 (termasuk *maskable icon*).
2. **Strategi Caching**:
   - **App Shell & Static Assets** (HTML, JS, CSS, font lokal/aset SVG, ikon): *Precache* otomatis saat instalasi Service Worker.
   - **Navigasi & Offline Fallback**: Seluruh rute `HashRouter` bertumpu pada `index.html` yang sudah di-precache, sehingga membuka ulang aplikasi saat offline tetap berjalan lancar.
3. **Deteksi Status Jaringan**:
   - Hook `useOnlineStatus` memantau `navigator.onLine` serta event `online`/`offline` untuk menampilkan indikator non-intrusif di UI (*"Mode Offline — Semua data tetap tersimpan aman di perangkat"*).

---

## 6. Arsitektur Deployment (GitHub Pages)

- **URL Target Produksi**: `https://althentic-dev.github.io/JilanRiqkah-M/`
- **Konfigurasi Vite (`vite.config.ts`)**:
  - `base: '/JilanRiqkah-M/'` (atau dinamis berdasarkan environment GitHub Actions, dengan default `/JilanRiqkah-M/` untuk production build).
- **Pipeline CI/CD (`.github/workflows/deploy.yml`)**:
  1. Trigger pada `push` ke branch `main` (dan manual `workflow_dispatch`).
  2. Install dependencies (`npm ci`).
  3. Jalankan pengecekan kualitas: `npm run lint`, `npm run typecheck`, `npm run test` (Vitest).
  4. Jalankan `npm run build` untuk menghasilkan folder `dist/` beserta `manifest.webmanifest` dan `sw.js`.
  5. Upload artifact `dist/` dan deploy ke GitHub Pages menggunakan `actions/upload-pages-artifact` dan `actions/deploy-pages`.

---

## 7. Integrasi Antarbagian

1. **Alur Konten ke Komponen**:
   `MODUL_AJAR.md` -> `src/data/*.ts` -> Komponen Fitur (`learn`, `lkpd`, `evaluation`, `teacher`, `glossary`) -> Tidak ada teks pembelajaran *hardcoded* acak di dalam komponen UI.
2. **Alur Interaksi Pengguna ke Penyimpanan**:
   `User Input (React Hook Form)` -> `Validasi (Zod)` -> `Domain/Scoring Utils` -> `Dexie Repository` -> `useLiveQuery` memperbarui UI & Progress Bar di Beranda secara reaktif.
3. **Alur Mode Siswa <-> Mode Guru**:
   Toggle peran di header/pengaturan mengubah `nusaalam_view_mode` di `localStorage` dan membuka akses ke tab **Mode Guru** (Kunci Jawaban, Pedoman Penskoran, Skenario Mengajar 2 Pertemuan, Rubrik Sikap & *Gallery Walk*, serta Refleksi Guru) tanpa memisahkan aplikasi menjadi dua build berbeda.
