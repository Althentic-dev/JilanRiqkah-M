# PRD.md — Product Requirements Document (NusaAlam)

**Nama Produk:** NusaAlam — *Petualangan Sumber Daya Alam & Pelestariannya*  
**Sumber Kebenaran Konten:** [MODUL_AJAR.md](./MODUL_AJAR.md)  
**Konteks & Arsitektur:** [CONTEXT.md](./CONTEXT.md) | [ARCHITECTURE.md](./ARCHITECTURE.md)

---

## 1. Ringkasan Produk

**NusaAlam** adalah aplikasi web pembelajaran IPAS interaktif untuk peserta didik **Fase B Kelas IV SD** yang mentransformasikan seluruh **Modul Ajar Kurikulum Merdeka: Mengenal Sumber Daya Alam dan Pemanfaatannya dalam Kehidupan Sehari-hari** menjadi pengalaman belajar digital berbasis **Discovery Learning**, lengkap dengan Bahan Ajar, *Flashcards*, LKPD 1–3, Evaluasi Sumatif (10 Pilihan Ganda + 2 Uraian), Refleksi, Glosarium, Mode Guru (Kunci Jawaban & Rubrik), serta dukungan penuh **Offline PWA** dan penyimpanan lokal **IndexedDB**.

---

## 2. Daftar Fitur Aplikasi

1. **Beranda & Peta Perjalanan Belajar (*Discovery Dashboard*)**
   - Identitas profil belajar lokal (Nama Siswa / Kelompok, Kelas IV, Daftar Anggota 1–4).
   - Ringkasan progres keseluruhan (Materi dipelajari, LKPD 1–3, Evaluasi Sumatif, Refleksi).
   - Navigasi alur **Pertemuan 1 (Jenis & Sifat SDA)** dan **Pertemuan 2 (Pemanfaatan & Pelestarian SDA)** beserta **Pemahaman Bermakna**, **Pertanyaan Pemantik 1 & 2**, dan **Tujuan Pembelajaran (TP 1–4)**.
   - Kartu **Profil Pelajar Pancasila** (4 dimensi) dan **Pesan Bijak Kelestarian Alam**.

2. **Eksplorasi Materi & Flashcards SDA (`/materi`)**
   - **Bahan Ajar Terstruktur (Lampiran A)**:
     1. Pengertian Sumber Daya Alam (SDA).
     2. Pengelompokan Berdasarkan Asal: **SDA Hayati (Biotik)** vs **SDA Non-Hayati (Abiotik)**.
     3. Pengelompokan Berdasarkan Sifat Ketersediaan: **Dapat Diperbarui** vs **Tidak Dapat Diperbarui**.
     4. Pemanfaatan SDA dalam 4 Bidang Kebutuhan: **Pangan**, **Sandang**, **Papan**, dan **Energi & Transportasi**.
     5. **5 Upaya Pelestarian SDA**: Reboisasi, Menghemat Energi & Air, Prinsip 3R (*Reduce, Reuse, Recycle*), Sistem Tebang Pilih, dan Pengolahan Limbah.
   - **Flashcards Kartu Benda Alam Interaktif**:
     - Kartu bolak-balik (*flip card*) berisi benda alam dari modul (pohon jati, padi, sapi, ayam, ikan, kapas, ulat sutra, air bersih, tanah liat/subur, udara, sinar matahari, minyak bumi/bensin, gas alam, batu bara, emas, perak, tembaga, besi) dengan kategori Asal, Sifat Ketersediaan, dan contoh pemanfaatannya.
     - Mode latihan cepat klasifikasi (*Hayati vs Non-Hayati* & *Dapat vs Tidak Dapat Diperbarui*).

3. **LKPD Interaktif (`/lkpd`)**
   - **LKPD 1: Mengidentifikasi & Mengelompokkan Sumber Daya Alam**
     - Identitas Kelompok & Anggota (1–4) + Kelas/Tanggal.
     - **Kegiatan A**: Tabel centang interaktif 5 benda alam (*Pohon Kayu Jati, Minyak Bumi/Bensin, Air Sungai & Hujan, Sapi Ternak, Batu Bara*) ke kolom *Hayati / Non-Hayati* dan *Dapat Diperbarui / Tidak Dapat Diperbarui*, dengan tombol **Periksa Jawaban** dan umpan balik instan.
     - **Kegiatan B**: Tabel Observasi Pemanfaatan SDA di Sekolah (baris 1 sudah terisi contoh *Meja dan Kursi Belajar -> Batang pohon kayu jati/mahoni -> SDA Dapat Diperbarui*, baris 2 & 3 diisi siswa).
     - **Kegiatan C**: 2 Pertanyaan Reflektif Singkat tersimpan otomatis/lokal.
   - **LKPD 2: Pemanfaatan & Pelestarian Sumber Daya Alam**
     - Kotak bacaan **Studi Kasus: Kerusakan Hutan dan Krisis Air Bersih ("Desa Asri")**.
     - **Kegiatan A**: 2 pertanyaan analisis studi kasus.
     - **Kegiatan B**: Aktivitas menjodohkan interaktif (tanpa bergantung pada *drag-and-drop* yang sulit di mobile — menggunakan tap/select pairing yang aksesibel) untuk 3 pasangan SDA (*1. Tanaman Kapas & Bulu Domba, 2. Minyak Bumi Fosil, 3. Pohon Kayu & Tanah Liat*) dengan hasil pemanfaatannya (*a, b, c*) + cek ketepatan.
     - **Kegiatan C**: *Action Plan* Pelestarian Alam di Sekolah (3 langkah sederhana).
   - **LKPD 3 (Pengayaan): Kliping Visual Peta Sumber Daya Alam**
     - Ruang kerja mandiri untuk mengunggah/memilih gambar lokal **SDA Hayati** dan **SDA Non-Hayati** (disimpan di IndexedDB), mengisi **Keterangan / Pemanfaatan**, serta melihat **Rubrik Penilaian Karya Kliping SDA** (*Ketepatan Kategori* & *Kerapian & Keterangan*).

4. **Evaluasi Sumatif (`/evaluasi`)**
   - Identitas peserta (Nama, No. Absen, Hari/Tanggal).
   - **Bagian I (10 Soal Pilihan Ganda A–D)** sesuai persis Lampiran C.
   - **Bagian II (2 Soal Uraian)** sesuai persis Lampiran C.
   - Perhitungan otomatis **Skor Pilihan Ganda** (`jumlah benar × 8`, maks `80`), serta **Penilaian Uraian** (maks `20`: Soal 1 maks `10`, Soal 2 maks `10`) menggunakan rincian skor resmi modul sehingga **Nilai Akhir = PG + Uraian (Maks 100)**.
   - Halaman hasil menampilkan riwayat percobaan dan pembahasan/kunci (jika diizinkan atau setelah selesai).

5. **Refleksi Pembelajaran (`/refleksi`)**
   - **Refleksi Peserta Didik** (3 pertanyaan refleksi dari modul) tersimpan di IndexedDB.
   - **Refleksi Guru / Pendidik** (3 pertanyaan refleksi dari modul, tampil penuh di Mode Guru).

6. **Mode Guru & Panduan Penilaian (`/guru`)**
   - Toggle peran **Siswa / Guru** dengan dialog konfirmasi agar siswa tidak tidak sengaja membuka kunci jawaban saat berlatih.
   - Tab **Skenario Pembelajaran**: Langkah lengkap Pertemuan 1 (70 menit) & Pertemuan 2 (70 menit) beserta alokasi waktu Discovery Learning dan Rencana Asesmen/Tindak Lanjut (Diagnostik, Formatif, Sumatif, Pengayaan, Remedial).
   - Tab **Kunci Jawaban & Pedoman Skor**: Kunci PG 1–10, Kunci & Rincian Skor Uraian 1–2, serta Kunci/Contoh Jawaban LKPD 1 & 2.
   - Tab **Rubrik Penilaian**: Rubrik Karya Kliping (LKPD 3), Rubrik Penilaian Sikap Profil Pelajar Pancasila (3 aspek), dan Rubrik Penilaian Kinerja Presentasi & *Gallery Walk* (3 kriteria).

7. **Glosarium & Daftar Pustaka (`/glosarium`)**
   - Daftar 8 istilah kunci (SDA, SDA Hayati, SDA Non-Hayati, SDA Dapat Diperbarui, SDA Tidak Dapat Diperbarui, Reboisasi, Prinsip 3R, Sistem Tebang Pilih) dengan fitur pencarian/filter cepat.
   - Daftar Pustaka lengkap (3 referensi resmi modul).

8. **Pengaturan, Profil Lokal & Backup JSON (`/pengaturan`)**
   - Edit identitas siswa/kelompok.
   - **Ekspor Data (JSON)** & **Impor Data (JSON)** untuk backup/pemindahan data antarperangkat secara manual.
   - **Reset Progres Lokal** (dengan dialog konfirmasi ganda).
   - Informasi status PWA/Offline & versi aplikasi.

---

## 3. User Stories

### Sebagai Peserta Didik (Siswa Kelas IV)
- **US-01**: Sebagai siswa, saya ingin membuka aplikasi langsung tanpa login agar saya bisa segera belajar di kelas maupun di rumah.
- **US-02**: Sebagai siswa, saya ingin melihat tujuan pembelajaran dan progres saya di beranda agar tahu bagian mana yang sudah dan belum saya selesaikan.
- **US-03**: Sebagai siswa, saya ingin mempelajari materi SDA melalui kartu *flashcards* dan tabel ringkas agar mudah membedakan SDA Hayati/Non-Hayati dan Dapat/Tidak Dapat Diperbarui.
- **US-04**: Sebagai siswa, saya ingin mengisi LKPD 1 dan LKPD 2 secara interaktif serta langsung mengecek jawaban tabel klasifikasi dan menjodohkan agar saya tahu pemahaman saya sudah benar atau perlu diperbaiki.
- **US-05**: Sebagai siswa, saya ingin membuat kliping visual SDA (LKPD 3) dengan mengunggah gambar dari perangkat dan menuliskan pemanfaatannya.
- **US-06**: Sebagai siswa, saya ingin mengerjakan 10 soal pilihan ganda dan 2 soal uraian Evaluasi Sumatif serta melihat nilai akhir saya.
- **US-07**: Sebagai siswa, saya ingin aplikasi tetap bisa digunakan saat tidak ada koneksi internet (*offline*) dan jawaban saya tidak hilang saat browser ditutup.

### Sebagai Guru / Pendidik IPAS
- **US-08**: Sebagai guru, saya ingin mengaktifkan **Mode Guru** untuk melihat skenario Discovery Learning Pertemuan 1 & 2 beserta alokasi waktunya saat mengajar.
- **US-09**: Sebagai guru, saya ingin melihat kunci jawaban Evaluasi Sumatif, kunci LKPD 1 & 2, serta rubrik penilaian (Kliping, Sikap, Presentasi/*Gallery Walk*) dalam satu tempat.
- **US-10**: Sebagai guru atau siswa, saya ingin mengekspor dan mengimpor data belajar dalam format `.json` agar hasil kerja siswa dapat dicadangkan.

---

## 4. Functional Requirements (FR)

| ID | Kebutuhan Fungsional | Deskripsi Teknis |
| :--- | :--- | :--- |
| **FR-01** | **Manajemen Profil Lokal** | Aplikasi membuat profil default saat pertama kali dibuka dan memungkinkan pengguna mengubah nama siswa, no. absen, nama kelompok, kelas (`IV`), dan daftar anggota (1–4) yang disimpan di tabel `profiles` IndexedDB. |
| **FR-02** | **Navigasi Discovery Flow** | Beranda menampilkan progres penyelesaian Bahan Ajar, LKPD 1, LKPD 2, LKPD 3, Evaluasi Sumatif, dan Refleksi secara real-time dari IndexedDB. |
| **FR-03** | **Materi & Flashcards** | Seluruh konten Lampiran A ditampilkan utuh. Setiap bab materi memiliki tombol *"Tandai Sudah Dipelajari"*. Flashcards mendukung aksi balik kartu (*flip*), filter kategori, dan tandai paham. |
| **FR-04** | **LKPD 1 Interaktif** | Kegiatan A menyediakan checkbox/radio eksklusif per dimensi (Asal: Hayati/Non-Hayati; Sifat: Dapat/Tidak Dapat Diperbarui) untuk 5 item dan memvalidasi terhadap kunci resmi modul. Kegiatan B menyediakan 3 baris tabel dengan baris 1 terisi default sesuai modul. Kegiatan C menyediakan 2 textarea reflektif. |
| **FR-05** | **LKPD 2 Interaktif** | Menampilkan teks studi kasus *Desa Asri* utuh. Kegiatan A (2 textarea), Kegiatan B (pencocokan 3 pasangan SDA–Hasil Pemanfaatan dengan validasi `1-b, 2-a, 3-c`), Kegiatan C (3 input langkah Action Plan). |
| **FR-06** | **LKPD 3 Kliping Visual** | Mendukung unggah gambar lokal (JPG/PNG/WebP, maks 2 MB terkompresi/dibatasi rapi) untuk slot *SDA Hayati* dan *SDA Non-Hayati*, input deskripsi pemanfaatan, penyimpanan ke IndexedDB, dan preview rubrik. |
| **FR-07** | **Evaluasi Sumatif** | Menampilkan 10 soal PG (A–D) dan 2 soal Uraian. Saat disubmit, sistem menghitung skor PG (`benar × 8`), mengizinkan input skor uraian (`0–10` per soal berdasarkan rincian skor resmi atau disimpan sebagai *menunggu penilaian guru*), dan mencatat riwayat ke `evaluationAttempts`. |
| **FR-08** | **Refleksi Siswa & Guru** | Menyediakan form 3 pertanyaan refleksi siswa dan 3 pertanyaan refleksi guru, tersimpan ke tabel `reflections`. |
| **FR-09** | **Mode Guru** | Toggle mode disimpan di `localStorage`. Saat aktif, rute `/guru` dan panel kunci/rubrik terbuka penuh; saat Mode Siswa aktif, kunci jawaban sumatif tersembunyi sebelum kuis diselesaikan. |
| **FR-10** | **Glosarium & Pustaka** | Menampilkan 8 istilah glosarium dengan input pencarian *real-time* (case-insensitive) dan 3 daftar pustaka. |
| **FR-11** | **Ekspor & Impor JSON** | Ekspor menghasilkan file `nusaalam-backup-YYYY-MM-DD.json`. Impor memvalidasi struktur dengan Zod sebelum menimpa/memulihkan data IndexedDB, dan menampilkan toast sukses/error yang jelas. |

---

## 5. Non-Functional Requirements (NFR)

1. **Offline & PWA**:
   - Aplikasi harus dapat diinstal (*installable PWA*) dan seluruh halaman serta aset inti berjalan 100% offline setelah kunjungan pertama.
   - Menampilkan indikator status offline yang ramah tanpa memblokir penggunaan aplikasi.
2. **Responsivitas & Ergonomi Sentuh**:
   - Mendukung **Desktop** (`>= 1024px`), **Tablet** (`768px – 1023px`), dan **PWA Mobile** (`360px – 767px`) tanpa *horizontal overflow* (`scrollWidth <= innerWidth`).
   - Seluruh elemen interaktif (tombol, tab, item select, checkbox LKPD, opsi kuis) memiliki *touch target* minimal **44×44 px**.
   - Memperhatikan *safe area inset* (`env(safe-area-inset-bottom)`) untuk bottom navigation pada PWA mobile.
3. **Custom UI & Konsistensi Visual**:
   - Menggunakan komponen custom (Button, Card, Select, Dialog, Drawer, Tabs, Accordion, Tooltip, Popover, Toast, ProgressBar, Badge, FormField) berbasis Radix UI + Tailwind + CSS Variables tema **Aqua & Terra**.
   - Dilarang memakai `alert()`, `confirm()`, `prompt()`, atau `<select>` bawaan browser tanpa kustomisasi.
4. **Aksesibilitas (a11y)**:
   - Navigasi keyboard penuh (`Tab`, `Enter`, `Space`, `Escape` pada modal/drawer).
   - *Focus ring* terlihat jelas (`focus-visible`), kontras warna memenuhi standar WCAG AA (`>= 4.5:1` untuk teks normal).
5. **State Completeness**:
   - Setiap fitur menangani *loading state*, *empty state* (mis. belum ada riwayat evaluasi atau kliping), *error state* (mis. file impor JSON tidak valid), *success state* (toast/feedback simpan), dan *offline state*.
6. **Keandalan & Keamanan Lokal**:
   - Sanitasi input teks saat render, validasi ukuran/tipe file gambar pada LKPD 3, dan validasi ketat skema Zod saat impor JSON.

---

## 6. Acceptance Criteria (AC)

- **AC-01 (Kelengkapan Konten)**: Seluruh materi, tujuan pembelajaran, skenario 2 pertemuan, LKPD 1–3, 10 soal PG + 2 uraian, kunci jawaban, rubrik, 8 glosarium, dan 3 daftar pustaka dari [MODUL_AJAR.md](./MODUL_AJAR.md) tampil lengkap dan akurat tanpa ada teks yang hilang atau diubah maknanya.
- **AC-02 (Persistensi Lokal)**: Mengisi LKPD 1, LKPD 2, Evaluasi Sumatif, atau Refleksi lalu me-refresh halaman (atau menutup dan membuka kembali browser saat offline) mempertahankan seluruh data yang telah disimpan.
- **AC-03 (Penskoran Akurat)**: Menjawab 10 soal PG benar menghasilkan skor PG `80`; ditambah skor uraian maks `20` menghasilkan nilai akhir maks `100` sesuai pedoman penskoran modul.
- **AC-04 (Backup & Restore)**: Mengekspor data ke JSON, melakukan reset data lokal, lalu mengimpor kembali file JSON tersebut mengembalikan seluruh progres, jawaban LKPD, nilai evaluasi, dan karya kliping dengan utuh.
- **AC-05 (Responsif & Aksesibel)**: Pada viewport `375×812` (Mobile), `768×1024` (Tablet), dan `1280×800` (Desktop), tidak ada elemen terpotong atau *horizontal scroll*, semua tombol memiliki area sentuh `>= 44px`, dan navigasi keyboard berjalan lancar.
- **AC-06 (Build & Quality Gate)**: `npm run lint`, `npm run typecheck`, `npm run test`, dan `npm run build` berjalan sukses tanpa error, menghasilkan bundle PWA yang siap di-deploy ke GitHub Pages pada path `/JilanRiqkah-M/`.
