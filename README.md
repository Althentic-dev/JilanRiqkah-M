# NusaAlam — Aplikasi Pembelajaran IPAS Kelas IV (Sumber Daya Alam)

Aplikasi web pembelajaran interaktif (*Static Web App + PWA*) untuk mata pelajaran **IPAS Fase B Kelas IV SD** dengan topik **"Mengenal Sumber Daya Alam dan Pemanfaatannya dalam Kehidupan Sehari-hari"** berbasis model **Discovery Learning** (Kurikulum Merdeka).

- **Penyusun Modul Asli:** Jilan Riqkah (NPM: 248620610083 — PGSD)
- **Identitas Visual:** **Aqua & Terra** (*Cerulean Ocean Blue + Warm Terracotta*)
- **Penyimpanan Data:** 100% Lokal di browser menggunakan **IndexedDB (Dexie.js)** + Ekspor/Impor JSON manual
- **Repository:** `https://github.com/Althentic-dev/JilanRiqkah-M`

---

## Fitur Utama

- **Beranda & Discovery Dashboard**: Progres belajar 6 milestone, Tujuan Pembelajaran (TP 1–4), Pemahaman Bermakna, Pertanyaan Pemantik, Profil Pelajar Pancasila, serta alur Pertemuan 1 & 2.
- **Materi & Flashcards SDA**: Bahan ajar lengkap (Pengertian, Klasifikasi Hayati vs Non-Hayati & Dapat vs Tidak Dapat Diperbarui, Pemanfaatan 4 Bidang Kebutuhan, dan 5 Upaya Pelestarian) disertai kartu *flashcards* interaktif.
- **LKPD Interaktif (LKPD 1, 2, dan 3 Pengayaan)**:
  - **LKPD 1**: Tabel klasifikasi 5 benda alam, observasi benda di sekolah, dan pertanyaan reflektif.
  - **LKPD 2**: Analisis Studi Kasus *"Desa Asri"*, penjodohan SDA dengan hasil pemanfaatan, dan *Action Plan* hemat SDA.
  - **LKPD 3 (Pengayaan)**: Ruang karya Kliping Visual SDA (Hayati & Non-Hayati) dengan penyimpanan gambar lokal dan rubrik penilaian.
- **Evaluasi Sumatif**: 10 soal Pilihan Ganda (penilaian otomatis `× 8 = 80`) + 2 soal Uraian (maks `20`) dengan Nilai Akhir maksimal `100`.
- **Mode Guru**: Skenario pembelajaran 2 pertemuan, Kunci Jawaban Evaluasi Sumatif & LKPD 1–2, Pedoman Penskoran, serta Rubrik Sikap, Kliping, dan Presentasi/*Gallery Walk*.
- **Glosarium, Daftar Pustaka, Refleksi, & Offline PWA**: Dapat diinstal dan digunakan secara penuh tanpa koneksi internet.

---

## Dokumentasi Proyek

Seluruh dokumen spesifikasi dan sumber kebenaran materi tersimpan di folder `docs/` dan root proyek:

| Dokumen | Deskripsi |
| :--- | :--- |
| [docs/MODUL_AJAR.md](./docs/MODUL_AJAR.md) | **Single Source of Truth** hasil konversi lengkap dari [modul ajar jilan.pdf](./docs/modul%20ajar%20jilan.pdf) |
| [docs/CONTEXT.md](./docs/CONTEXT.md) | Latar belakang, tujuan, target pengguna, konteks pembelajaran, dan ruang lingkup |
| [docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md) | Arsitektur sistem *local-first*, tech stack, struktur frontend, Dexie.js, PWA, dan deployment |
| [docs/PRD.md](./docs/PRD.md) | *Product Requirements Document*, fitur, *user stories*, FR/NFR, dan *acceptance criteria* |
| [docs/DESIGN.md](./docs/DESIGN.md) | Design system **Aqua & Terra**, CSS tokens, tipografi, 13 komponen custom, dan responsivitas |
| [docs/SPEC.md](./docs/SPEC.md) | Spesifikasi rute, tipe data, skema IndexedDB, *business logic* penskoran, Zod, dan testing |
| [docs/WORKFLOW.md](./docs/WORKFLOW.md) | *User flow*, *data flow*, *development & Git guidelines*, serta pipeline CI/CD |
| [OPENCODE_PROMPT.md](./OPENCODE_PROMPT.md) | Master prompt implementasi fullstack untuk OpenCode |

---

## Tech Stack

- **Frontend:** React, TypeScript, Vite, Tailwind CSS, CSS Variables
- **Routing & UI:** React Router (`HashRouter`), Radix UI Primitives, Lucide React
- **Form & Validasi:** React Hook Form, Zod
- **Database Lokal:** Dexie.js (IndexedDB) + `localStorage` (preferensi ringan)
- **PWA:** `vite-plugin-pwa` + Workbox
- **Testing & CI/CD:** Vitest, React Testing Library, Playwright, GitHub Actions (GitHub Pages)

---

## Cara Menjalankan Aplikasi

> Catatan: Perintah di bawah ini berlaku setelah kode aplikasi diimplementasikan di repository ini (mis. melalui OpenCode menggunakan `OPENCODE_PROMPT.md`).

### 1. Instalasi & Pengembangan Lokal
```bash
npm install
npm run dev
```
Aplikasi akan berjalan di `http://localhost:5173/JilanRiqkah-M/`.

### 2. Quality Check & Testing
```bash
npm run lint        # Pengecekan ESLint
npm run typecheck   # Pengecekan TypeScript
npm run test        # Unit & component tests (Vitest + RTL)
npm run test:e2e    # End-to-End tests (Playwright)
```

### 3. Production Build & Preview PWA
```bash
npm run build
npm run preview
```

### 4. Deployment ke GitHub Pages
Push atau merge perubahan ke branch `main`. Workflow GitHub Actions (`.github/workflows/deploy.yml`) akan otomatis menjalankan *lint*, *typecheck*, *test*, *build* dengan base path `/JilanRiqkah-M/`, dan men-deploy hasil build ke GitHub Pages.
