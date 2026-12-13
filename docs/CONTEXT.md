# CONTEXT.md — Konteks Aplikasi Pembelajaran IPAS Kelas IV

**Nama Aplikasi (Usulan Produk):** **NusaAlam** — *Petualangan Sumber Daya Alam & Pelestariannya*  
**Sumber Kebenaran Materi:** [MODUL_AJAR.md](./MODUL_AJAR.md)  
**Repository Target:** `https://github.com/Althentic-dev/JilanRiqkah-M`

---

## 1. Latar Belakang Aplikasi

Pembelajaran Ilmu Pengetahuan Alam dan Sosial (IPAS) pada **Fase B Kelas IV Sekolah Dasar** menuntut peserta didik tidak hanya menghafal definisi, tetapi mampu mengamati lingkungan sekitar, mengelompokkan sumber daya alam (SDA) berdasarkan asal dan sifat ketersediaannya, menganalisis pemanfaatannya dalam kehidupan sehari-hari, serta merumuskan tindakan nyata pelestarian alam.

Dalam modul ajar konvensional ([MODUL_AJAR.md](./MODUL_AJAR.md)), kegiatan pembelajaran dirancang menggunakan model **Discovery Learning** selama 2 pertemuan (4 × 35 menit) dengan dukungan *Flashcards Kartu Benda Alam*, poster persebaran SDA, bahan ajar, LKPD 1–3, studi kasus *Desa Asri*, *Gallery Walk*, serta evaluasi sumatif tertulis. Pada praktiknya di kelas maupun saat belajar mandiri di rumah, guru dan siswa sering menghadapi kendala berikut:

1. **Keterbatasan media visual interaktif**: Kartu gambar benda alam, poster, dan lembar kliping cetak sulit diperbanyak, mudah rusak, dan tidak memberikan umpan balik langsung saat siswa berlatih mengelompokkan SDA.
2. **Aktivitas LKPD yang masih statis**: Pengisian tabel klasifikasi, pencatatan observasi lingkungan sekolah, pencocokan SDA–hasil pemanfaatan, dan penyusunan *Action Plan* belum terdokumentasi secara terstruktur dengan progres yang mudah dipantau siswa maupun guru.
3. **Akses bahan ajar dan refleksi di luar jam tatap muka**: Siswa membutuhkan pendamping belajar digital yang ringan, dapat diakses secara **offline** (PWA) melalui ponsel/tablet/desktop setelah dibuka pertama kali, serta menyimpan seluruh hasil belajar secara lokal tanpa memerlukan akun atau koneksi internet terus-menerus.

Berdasarkan kebutuhan tersebut, aplikasi web interaktif ini dibangun untuk mentransformasikan seluruh isi **Modul Ajar IPAS Kelas IV (Jilan Riqkah)** menjadi pengalaman belajar digital berbasis **Discovery Learning** yang terstruktur, responsif, dan 100% bekerja secara lokal (*local-first*).

---

## 2. Tujuan Aplikasi

### A. Tujuan Umum
Menyediakan aplikasi web pembelajaran IPAS Fase B Kelas IV berbasis *Static Web App + PWA* yang dapat di-deploy melalui GitHub Pages, sehingga seluruh materi, aktivitas LKPD, kuis evaluasi sumatif, kunci jawaban, rubrik penilaian, dan refleksi dalam [MODUL_AJAR.md](./MODUL_AJAR.md) dapat digunakan secara interaktif dan *offline-capable*.

### B. Tujuan Khusus (Selaras dengan Tujuan Pembelajaran Modul)
1. **Memfasilitasi Identifikasi & Klasifikasi SDA (TP 1 & TP 2)**: Membantu siswa mengidentifikasi SDA Hayati (Biotik) dan Non-Hayati (Abiotik), serta membedakan SDA Dapat Diperbarui dan Tidak Dapat Diperbarui melalui kartu eksplorasi interaktif (*Flashcards*) dan tabel latihan LKPD 1.
2. **Mendorong Analisis Pemanfaatan SDA (TP 3)**: Membantu siswa menghubungkan berbagai SDA dengan pemanfaatannya pada empat bidang kebutuhan manusia (*Pangan, Sandang, Papan, dan Energi & Transportasi*) melalui bahan ajar terstruktur dan aktivitas penjodohan interaktif pada LKPD 2.
3. **Menumbuhkan Kesadaran Pelestarian Alam (TP 4)**: Melatih bernalar kritis dan kepedulian lingkungan melalui analisis studi kasus *Kerusakan Hutan dan Krisis Air Bersih di Desa Asri*, penyusunan *Action Plan* hemat SDA di sekolah, serta pemahaman 5 langkah pelestarian (*Reboisasi, Menghemat Energi & Air, Prinsip 3R, Sistem Tebang Pilih, Pengolahan Limbah*).
4. **Mendukung Asesmen Lengkap & Tindak Lanjut**: Menyediakan Evaluasi Sumatif interaktif (10 Pilihan Ganda dengan penilaian otomatis + 2 Uraian dengan panduan rubrik), pengayaan **LKPD 3 Kliping Visual Peta SDA**, refleksi siswa & guru, serta Mode Guru untuk melihat kunci jawaban dan rubrik penilaian (Sikap & Kinerja *Gallery Walk*).

---

## 3. Target Pengguna

### A. Pengguna Utama: Peserta Didik (Siswa SD Kelas IV / Fase B)
- **Profil**: Siswa reguler/tipikal berusia sekitar 9–10 tahun (dalam kelas berjumlah 28–32 siswa, sering belajar dalam kelompok kecil 4–5 siswa maupun secara mandiri di rumah).
- **Kebutuhan**:
  - Antarmuka visual yang cerah, ramah anak, bersih, dengan navigasi sederhana dan tombol/area sentuh minimal `44px`.
  - Penjelasan bahasa Indonesia yang persis mengikuti modul ajar tanpa istilah teknis yang membingungkan.
  - Umpan balik instan pada latihan klasifikasi, *flashcards*, pencocokan, dan kuis pilihan ganda.
  - Tidak perlu registrasi/login atau password untuk mulai belajar; progres tersimpan otomatis di perangkat.

### B. Pengguna Pendukung: Guru / Pendidik IPAS SD
- **Profil**: Guru kelas IV SD yang memfasilitasi pembelajaran tatap muka (*Discovery Learning*) selama 2 pertemuan maupun memberikan tugas pengayaan/remedial di rumah.
- **Kebutuhan**:
  - Akses cepat ke Informasi Umum Modul, Capaian Pembelajaran, Skenario Pertemuan 1 & 2, serta Pertanyaan Pemantik untuk memandu diskusi kelas.
  - Akses ke **Mode Guru** (terlindung konfirmasi sederhana atau toggle peran lokal, bukan sistem auth server) untuk melihat **Kunci Jawaban Evaluasi Sumatif**, **Kunci LKPD 1 & 2**, **Pedoman Penskoran**, **Rubrik Penilaian Karya Kliping (LKPD 3)**, **Rubrik Sikap Profil Pelajar Pancasila**, dan **Rubrik Kinerja Presentasi & Gallery Walk**.
  - Kemampuan mengekspor dan mengimpor data progres belajar dalam format JSON untuk keperluan dokumentasi portofolio lokal.

---

## 4. Konteks Pembelajaran

- **Kurikulum & Fase**: Kurikulum Merdeka — Fase B, Kelas IV SD, Semester 1 (Ganjil), Tahun Ajaran 2026/2027.
- **Mata Pelajaran & Topik**: IPAS (*Ilmu Pengetahuan Alam dan Sosial*) — *Mengenal Sumber Daya Alam dan Pemanfaatannya dalam Kehidupan Sehari-hari*.
- **Alokasi Waktu Modul**: 2 Pertemuan × 2 JP (4 × 35 Menit = 140 Menit):
  - **Pertemuan 1 (70 Menit)**: *Jenis dan Sifat Sumber Daya Alam* (Pendahuluan, Stimulasi, *Problem Statement*, *Data Collection*, *Data Processing* via LKPD 1, *Verification*, *Generalization*, Penutup).
  - **Pertemuan 2 (70 Menit)**: *Pemanfaatan & Pelestarian SDA* (Pendahuluan, Stimulasi perbandingan hutan asri vs hutan gundul, *Problem Statement*, *Data Collection* Bahan Ajar, *Data Processing* LKPD 2 studi kasus & pemanfaatan, *Verification* *Gallery Walk*, *Generalization*, Evaluasi Sumatif 10 PG + 2 Uraian, Penutup & Refleksi).
- **Nilai Profil Pelajar Pancasila yang Diintegrasikan**:
  1. *Beriman & Berakhlak Mulia* (bersyukur atas SDA dan peduli pelestarian).
  2. *Gotong Royong* (kerja sama kelompok memetakan pemanfaatan SDA).
  3. *Bernalar Kritis* (klasifikasi ketersediaan SDA & analisis dampak eksploitasi).
  4. *Kreatif* (gagasan/karya *Action Plan* dan kliping visual pelestarian SDA).
- **Strategi Tindak Lanjut**:
  - **Pengayaan**: Pengerjaan LKPD 3 (Kliping Visual Peta Sumber Daya Alam).
  - **Remedial**: Pengulangan klasifikasi SDA Hayati & Non-Hayati menggunakan kartu visual/spesimen konkret disertai bimbingan konsep dasar.

---

## 5. Ruang Lingkup (Scope)

### A. Termasuk dalam Ruang Lingkup (In-Scope)
1. **Seluruh Konten [MODUL_AJAR.md](./MODUL_AJAR.md)**:
   - Informasi Umum, CP, Kompetensi Awal, Profil Pelajar Pancasila, Sarana/Prasarana, Tujuan Pembelajaran, Pemahaman Bermakna, Pertanyaan Pemantik, dan Skenario Pertemuan 1 & 2.
   - Bahan Ajar lengkap (Pengertian, Pengelompokan Asal & Sifat, Pemanfaatan 4 Bidang, 5 Upaya Pelestarian + Pesan Bijak).
   - **Flashcards Kartu Benda Alam** interaktif (berdasarkan daftar SDA di modul: pohon kayu jati, padi, sapi, ikan, tanaman kapas, ulat sutra, air bersih/sungai/hujan, tanah subur/tanah liat, udara segar, sinar matahari, minyak bumi/bensin, gas alam, batu bara, emas, perak, tembaga, besi).
   - **LKPD 1 Interaktif** (Kegiatan A checklist klasifikasi 5 benda alam, Kegiatan B tabel observasi 3 benda sekolah dengan baris 1 terisi sebagai contoh sesuai modul, Kegiatan C 2 pertanyaan reflektif).
   - **LKPD 2 Interaktif** (Studi kasus *Desa Asri* + Kegiatan A 2 pertanyaan analisis, Kegiatan B menjodohkan 3 pasangan SDA–hasil pemanfaatan, Kegiatan C *Action Plan* 3 langkah hemat SDA).
   - **LKPD 3 Pengayaan Interaktif** (Kliping Visual SDA Hayati & Non-Hayati: unggah/pilih gambar lokal yang disimpan di IndexedDB + deskripsi pemanfaatan + preview rubrik penilaian).
   - **Evaluasi Sumatif** (10 soal Pilihan Ganda + 2 soal Uraian, perhitungan skor otomatis untuk PG `10 × 8 = 80` dan input/self-check rubrik Uraian maks `20` untuk total maks `100`).
   - **Refleksi Siswa & Refleksi Guru** (formulir tersimpan lokal).
   - **Glosarium (8 istilah)** dengan pencarian cepat & **Daftar Pustaka (3 referensi)**.
   - **Mode Guru / Panduan Penilaian**: Kunci jawaban, pedoman penskoran, serta Rubrik Sikap dan Rubrik Presentasi/*Gallery Walk*.
2. **Arsitektur & Infrastruktur Lokal**:
   - 100% *client-side* dengan IndexedDB (Dexie.js) untuk seluruh data progres, jawaban LKPD, hasil evaluasi, kliping gambar (Blob/DataURL lokal), dan refleksi; `localStorage` hanya untuk preferensi ringan (misalnya mode tampilan siswa/guru, nama kelompok aktif).
   - Fitur **Backup & Restore** manual via Ekspor & Impor file JSON.
   - Dukungan **PWA** (installable, manifest, service worker, offline caching) dan deployment statis ke **GitHub Pages** (`https://github.com/Althentic-dev/JilanRiqkah-M`).

### B. Di Luar Ruang Lingkup (Out-of-Scope)
- Backend server, REST/GraphQL API eksternal, maupun cloud database (Supabase, Firebase, dll.).
- Autentikasi cloud, manajemen akun multi-sekolah, atau sinkronisasi data lintas perangkat secara real-time.
- Penambahan materi, soal, atau istilah baru di luar yang tercantum pada [MODUL_AJAR.md](./MODUL_AJAR.md) (kecuali elemen UX/navigasi pendukung yang memfasilitasi materi tersebut).
- Penilaian otomatis berbasis AI untuk jawaban uraian (penilaian uraian menggunakan kunci jawaban/rincian skor resmi dari modul oleh guru atau *self-assessment* siswa).
