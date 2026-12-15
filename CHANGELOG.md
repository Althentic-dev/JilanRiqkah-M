# Changelog

Semua perubahan penting pada proyek NusaAlam didokumentasikan di file ini.

Format mengikuti [Keep a Changelog](https://keepachangelog.com/id/1.1.0/) dan proyek ini menggunakan [Semantic Versioning](https://semver.org/lang/id/).

## [Unreleased]

### Added

- Landing page dengan quick menu pill (Beranda, Materi, Petualangan Game, Kuis Tantangan, Koleksi Bintang, Sertifikat, toggle suara), ringkasan bintang/poin, form nama yang langsung memperbarui profil lokal, dan CTA Mulai Petualangan.
- Test komponen dan E2E untuk penyimpanan nama dari landing serta navigasi quick menu.

### Changed

- `SoundToggle` kini mendukung label yang selalu tampil dan dapat diberi gaya tambahan.

## [2.0.0] - 2026-12-14

Rilis besar: struktur aplikasi mengikuti acuan HilwaM, fitur LKPD dihentikan, dan Media Digital ditambahkan.

### Added

- Pengaturan penyimpanan: estimasi pemakaian/kuota, permintaan penyimpanan permanen (`navigator.storage.persist`), dan tombol instal PWA.
- Impor backup dengan pilihan **gabung (merge)** atau **ganti total (replace)**, validasi per record dengan Zod, batas ukuran 5 MB, dan pesan kesalahan detail.
- Workflow **CI** untuk pull request yang menjalankan lint, typecheck, test, build, dan E2E Playwright.
- Alur Evaluasi bertahap: pilihan ganda per soal, uraian, halaman periksa, konfirmasi kirim, dan indikator langkah.
- Autosave attempt evaluasi (status `in_progress`, `submitted`, `graded`) sehingga pengerjaan dapat dilanjutkan setelah halaman ditutup.
- Halaman **Hasil** (`/hasil`) berisi nilai, pembahasan, umpan balik guru, dan riwayat percobaan.
- Tab **Penilaian** di Mode Guru untuk meninjau attempt, menilai uraian dengan kriteria, dan memberi umpan balik.
- Media Digital: hub tantangan, Roda Putar, Detektif SDA, Cocokkan Pasangan, dan Kuis Tantangan dengan sistem bintang, poin, koleksi bintang, lencana pencapaian, sertifikat cetak, serta sound toggle.
- Tabel `gameProgress` (Dexie v3) dan hook progres/result/sound untuk menyimpan bintang terbaik per tantangan.
- Halaman Aktivitas Discovery Learning Pertemuan 1 dan 2 dengan kartu langkah, klasifikasi SDA interaktif, rantai alur pemanfaatan, checklist gallery walk, dan kesimpulan tersembunyi.
- Komponen pembelajaran baru: DiscoveryStepCard, ClassifyCards, FlowChain, dan MeetingPlan.
- Landing page terpisah di `/` dengan hero, sorotan fitur, tujuan pembelajaran, pemahaman bermakna, pertanyaan pemantik, dan tombol instal PWA.
- Halaman `/belajar` berisi journey map per bagian dengan status dan persentase progres.
- Materi dipecah menjadi halaman pengantar, klasifikasi, pemanfaatan, dan pelestarian, plus halaman Modul Ajar (`/modul`) dan hub materi dengan flashcards.
- Komponen UI baru: Breadcrumb, DropdownMenu, StepIndicator, SaveStatus, serta LessonFooter untuk menandai halaman selesai.
- Hook `useInstallPrompt`, `useAutofocusHeading`, dan `useJourney`; rute dimuat secara lazy dengan pemulihan posisi scroll.

### Changed

- Versi aplikasi dan `package.json` dinaikkan ke `2.0.0`.
- Progres Beranda dihitung dari journey item: materi, flashcards, aktivitas, media digital, evaluasi, dan refleksi.

### Removed

- Seluruh fitur LKPD (LKPD 1, LKPD 2, LKPD 3 Pengayaan) beserta rute, form, data, tabel IndexedDB, repository, kunci guru, dan test terkait. Database naik ke versi 2: data LKPD dihapus saat migrasi dan field LKPD pada backup lama diabaikan dengan aman.

## [1.0.1] - 2026-12-13

### Added

- `AGENTS.md` berisi panduan singkat untuk sesi agen berikutnya: perintah, arsitektur, jebakan, testing, dan aturan rilis.

### Changed

- Scrollbar bawaan browser diganti scrollbar custom bertema Aqua & Terra (WebKit dan Firefox).
- Spinner input number bawaan browser diganti komponen `NumberStepper` custom dengan tombol minus/plus 44px.
- Seluruh em-dash pada file proyek di luar `docs/` diganti tanda baca atau kata sambung yang setara.

## [1.0.0] - 2026-12-13

Rilis stabil pertama aplikasi NusaAlam.

### Added

- **Beranda Discovery Dashboard**: profil belajar lokal, hero progres 6 milestone, tujuan pembelajaran TP 1–4, pemahaman bermakna, pertanyaan pemantik, Profil Pelajar Pancasila, alur Pertemuan 1–2, rencana asesmen, dan pesan bijak.
- **Materi & Flashcards**: seluruh bahan ajar Lampiran A, 18 kartu SDA bolak-balik dengan filter kategori, penanda paham, dan tombol pelajari lagi.
- **LKPD Interaktif**:
  - LKPD 1: klasifikasi 5 benda alam dengan cek kunci, observasi 3 benda sekolah, dan 2 pertanyaan refleksi.
  - LKPD 2: studi kasus Desa Asri, 2 pertanyaan analisis, penjodohan SDA–pemanfaatan via Custom Select, dan Action Plan 3 langkah.
  - LKPD 3 (Pengayaan): kliping visual dengan unggah gambar hayati/non-hayati, validasi maks 2 MB, kompresi canvas, deskripsi pemanfaatan, dan rubrik.
- **Evaluasi Sumatif**: 10 soal pilihan ganda + 2 uraian, skor PG otomatis (×8, maks 80), penilaian uraian oleh guru (maks 20), nilai akhir maks 100, riwayat percobaan, kunci, dan pembahasan.
- **Refleksi Peserta Didik & Guru** tersimpan lokal.
- **Glosarium & Daftar Pustaka**: 8 istilah dengan pencarian real-time dan 3 referensi resmi.
- **Mode Guru**: skenario pembelajaran, rencana asesmen, kunci jawaban, pedoman penskoran, dan seluruh rubrik penilaian.
- **Pengaturan**: edit profil lokal, ekspor/impor backup JSON tervalidasi Zod, reset data dua tahap, serta status PWA/offline dan versi aplikasi.
- **PWA offline**: manifest, service worker Workbox, precache app shell, dan ikon PWA.
- Design system **Aqua & Terra** dengan 13 komponen UI custom berbasis Radix UI dan Lucide.
- Dukungan responsif Desktop 1280×800, Tablet 768×1024, dan Mobile 375×812 dengan touch target ≥44px.
- Rangkaian test: unit, component (React Testing Library + fake-indexeddb), dan E2E Playwright.
- Workflow GitHub Actions untuk lint, typecheck, test, build, dan deploy ke GitHub Pages.
- Dokumentasi proyek di `docs/` dan file komunitas: `CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `SECURITY.md`, `SUPPORT.md`, `CHANGELOG.md`, serta `.github/CODEOWNERS`.

### Changed

- Versi aplikasi dan `package.json` dinaikkan ke `1.0.0`.
- Lisensi proyek ditetapkan sebagai **All Rights Reserved**.

### Notes

- Rilis tag `v0.1.0` merupakan rilis awal dan digantikan oleh `v1.0.0`.

## [0.1.0] - 2026-12-13

### Added

- Implementasi awal NusaAlam: 8 rute aplikasi, penyimpanan lokal IndexedDB (Dexie), token desain Aqua & Terra, UI kit custom, dan konfigurasi PWA/GitHub Pages.
- Baseline dokumentasi proyek dari modul ajar IPAS Kelas IV.
