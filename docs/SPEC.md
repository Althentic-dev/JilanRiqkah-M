# SPEC.md — Spesifikasi Teknis Aplikasi NusaAlam

**Sumber Kebenaran Konten:** [MODUL_AJAR.md](./MODUL_AJAR.md)  
**Dokumen Terkait:** [ARCHITECTURE.md](./ARCHITECTURE.md) | [PRD.md](./PRD.md) | [DESIGN.md](./DESIGN.md)

---

## 1. Spesifikasi Rute Aplikasi (`HashRouter`)

| Path | Halaman / Fitur | Akses |
| :--- | :--- | :--- |
| `/` | Beranda (*Discovery Dashboard*, Progres, Tujuan Pembelajaran, Pertemuan 1 & 2) | Siswa & Guru |
| `/materi` | Bahan Ajar (Lampiran A) + *Flashcards* Kartu Benda Alam Interaktif | Siswa & Guru |
| `/lkpd` | LKPD Interaktif (Tabs: LKPD 1, LKPD 2, LKPD 3 Pengayaan) | Siswa & Guru |
| `/evaluasi` | Tes Evaluasi Sumatif (10 Pilihan Ganda + 2 Uraian) & Riwayat Nilai | Siswa & Guru |
| `/refleksi` | Refleksi Peserta Didik (dan Refleksi Guru saat Mode Guru aktif) | Siswa & Guru |
| `/glosarium` | Glosarium (8 istilah) & Daftar Pustaka (3 referensi) | Siswa & Guru |
| `/guru` | Mode Guru (Skenario Pertemuan 1–2, Kunci Jawaban, Pedoman Skor, Rubrik) | Mode Guru |
| `/pengaturan` | Profil Lokal, Mode Siswa/Guru, Ekspor/Impor JSON, Reset Data, Info Offline | Siswa & Guru |

---

## 2. Struktur Data Konten Statis (`src/data/`)

Seluruh konten dari [MODUL_AJAR.md](./MODUL_AJAR.md) didefinisikan sebagai tipe TypeScript *strict*:

```ts
export type SdaOrigin = 'hayati' | 'non-hayati';
export type SdaRenewability = 'dapat-diperbarui' | 'tidak-dapat-diperbarui';

export interface FlashcardItem {
  id: string;
  name: string;
  origin: SdaOrigin;
  renewability: SdaRenewability;
  usageCategory: 'Pangan' | 'Sandang' | 'Papan' | 'Energi & Transportasi';
  usageExample: string;
  description: string;
}

export interface Lkpd1ItemA {
  id: string;
  no: number;
  name: string; // Pohon Kayu Jati, Minyak Bumi / Bensin, Air Sungai & Hujan, Sapi Ternak, Batu Bara
  expectedOrigin: SdaOrigin;
  expectedRenewability: SdaRenewability;
}

export interface Lkpd2PairItem {
  id: string; // '1' | '2' | '3'
  leftLabel: string;
  expectedRightId: 'a' | 'b' | 'c';
}

export interface McqQuestion {
  id: number; // 1..10
  question: string;
  options: Record<'A' | 'B' | 'C' | 'D', string>;
  correctOption: 'A' | 'B' | 'C' | 'D';
}

export interface EssayQuestion {
  id: number; // 1..2
  question: string;
  expectedAnswer: string;
  scoringBreakdown: string;
  maxScore: number; // 10
}
```

---

## 3. Skema Database Lokal (Dexie.js / IndexedDB)

Nama database: `NusaAlamDB`, versi awal: `1`.

```ts
// src/db/database.ts
import Dexie, { type Table } from 'dexie';

export interface ProfileRecord {
  id?: number;
  studentName: string;
  absentNumber: string;
  groupName: string;
  className: string; // default: 'IV'
  members: [string, string, string, string];
  updatedAt: string; // ISO string
}

export interface LearningProgressRecord {
  id: string; // e.g. 'materi-1', 'materi-2', 'materi-3', 'materi-4', 'flashcards'
  completed: boolean;
  masteredCardIds: string[];
  updatedAt: string;
}

export interface Lkpd1SubmissionRecord {
  id: 'lkpd-1';
  groupName: string;
  classDate: string;
  members: [string, string, string, string];
  activityA: Record<string, { origin?: SdaOrigin; renewability?: SdaRenewability }>;
  activityB: Array<{ no: number; item: string; source: string; nature: string }>; // baris 1 default modul
  activityC: { q1: string; q2: string };
  checkedScoreA?: number; // 0..5
  updatedAt: string;
}

export interface Lkpd2SubmissionRecord {
  id: 'lkpd-2';
  groupName: string;
  classDate: string;
  activityA: { q1: string; q2: string };
  activityB: Record<string, 'a' | 'b' | 'c' | ''>; // key: '1'|'2'|'3'
  activityC: [string, string, string]; // 3 langkah action plan
  checkedScoreB?: number; // 0..3
  updatedAt: string;
}

export interface ClippingWorkRecord {
  id: 'lkpd-3';
  studentName: string;
  classDate: string;
  hayatiImageDataUrl: string; // Base64 DataURL terkompresi lokal
  hayatiDescription: string;
  nonHayatiImageDataUrl: string;
  nonHayatiDescription: string;
  selfRubricCategoryScore?: number; // 1..4
  selfRubricNeatnessScore?: number; // 1..4
  updatedAt: string;
}

export interface EvaluationAttemptRecord {
  id?: number;
  studentName: string;
  absentNumber: string;
  dateLabel: string;
  mcqAnswers: Record<number, 'A' | 'B' | 'C' | 'D'>; // 1..10
  essayAnswers: Record<number, string>; // 1..2
  mcqScore: number; // 0..80
  essayScores: { q1: number; q2: number }; // masing-masing 0..10
  totalScore: number; // 0..100
  isEssayGraded: boolean;
  submittedAt: string;
}

export interface ReflectionRecord {
  id: 'student' | 'teacher';
  answers: [string, string, string];
  updatedAt: string;
}
```

### Definisi Index Dexie.js
```ts
this.version(1).stores({
  profiles: '++id, updatedAt',
  learningProgress: 'id, completed',
  lkpd1Submissions: 'id, updatedAt',
  lkpd2Submissions: 'id, updatedAt',
  clippingWorks: 'id, updatedAt',
  evaluationAttempts: '++id, submittedAt, totalScore',
  reflections: 'id, updatedAt',
});
```

### Kunci `localStorage` (Hanya Preferensi Sederhana)
- `nusaalam_view_mode`: `'student' | 'teacher'` (default: `'student'`).
- `nusaalam_active_profile_id`: string angka (default: `'1'`).

---

## 4. Spesifikasi Komponen Utama

1. **`FlashcardDeck` (`src/features/learn/FlashcardDeck.tsx`)**:
   - Menampilkan 1 kartu aktif dengan tombol *Balik Kartu* (`Space` / `Enter` / klik) untuk melihat klasifikasi Hayati/Non-Hayati, Dapat/Tidak Dapat Diperbarui, dan contoh pemanfaatannya.
   - Tombol *"Tandai Paham"* dan *"Pelajari Lagi"* yang memperbarui `learningProgress.masteredCardIds` di Dexie.
2. **`Lkpd1Form` (`src/features/lkpd/Lkpd1Form.tsx`)**:
   - **Kegiatan A**: Pada Desktop tampil sebagai tabel 5 baris; pada Mobile (`< 768px`) tampil sebagai 5 kartu tumpuk dengan tombol pilihan eksklusif (`Hayati` vs `Non-Hayati` dan `Dapat Diperbarui` vs `Tidak Dapat Diperbarui`). Tombol *"Periksa Klasifikasi"* membandingkan dengan kunci resmi modul.
   - **Kegiatan B**: Baris 1 terisi tetap/editable default (*Meja dan Kursi Belajar | Batang pohon kayu jati / mahoni | SDA Dapat Diperbarui*); Baris 2 & 3 diisi siswa.
   - **Kegiatan C**: 2 textarea dengan auto-save atau tombol *"Simpan LKPD 1"*.
3. **`Lkpd2Form` (`src/features/lkpd/Lkpd2Form.tsx`)**:
   - Menampilkan kartu Studi Kasus *Desa Asri*.
   - **Kegiatan B**: Menggunakan **Custom Select** (`Radix Select`) untuk memasangkan tiap item kiri (`1, 2, 3`) ke pilihan kanan (`a, b, c`) agar 100% aksesibel di keyboard dan layar sentuh.
4. **`Lkpd3Clipping` (`src/features/lkpd/Lkpd3Clipping.tsx`)**:
   - Input file menerima `image/png, image/jpeg, image/webp` dengan validasi ukuran maksimal **2 MB** (atau kompresi canvas ke max lebar `1024px` JPEG 0.8 agar ramah kuota IndexedDB).
   - Menampilkan preview gambar dalam modal saat diklik serta tombol hapus gambar.
5. **`SummativeQuiz` (`src/features/evaluation/SummativeQuiz.tsx`)**:
   - Menampilkan navigasi nomor soal (1–10 PG + 2 Uraian), radio card `>= 44px` untuk opsi A–D, konfirmasi dialog sebelum submit, dan tampilan hasil lengkap.

---

## 5. Business Logic (`src/utils/scoring.ts`)

### A. Penskoran Evaluasi Sumatif (Sesuai Lampiran D Modul)
- **Skor Pilihan Ganda**:
  - Jumlah soal: `10`
  - Bobot per soal benar: `8`
  - `mcqScore = correctCount * 8` (rentang `0..80`)
- **Skor Uraian**:
  - Soal 1: `0..10` (Pengertian hayati `3`, non-hayati `3`, 2 contoh hayati `2`, 2 contoh non-hayati `2`).
  - Soal 2: `0..10` (3 tindakan pelestarian tepat, masing-masing `~3.33`, total maks `10`).
  - `essayTotal = Math.min(20, Math.round((q1 + q2) * 100) / 100)`
- **Nilai Akhir**:
  - `totalScore = Math.min(100, mcqScore + essayTotal)`

### B. Validasi Ketepatan LKPD 1 Kegiatan A & LKPD 2 Kegiatan B
- **LKPD 1 Kegiatan A** (Kunci Resmi):
  1. `Pohon Kayu Jati` -> `hayati` & `dapat-diperbarui`
  2. `Minyak Bumi / Bensin` -> `non-hayati` & `tidak-dapat-diperbarui`
  3. `Air Sungai & Hujan` -> `non-hayati` & `dapat-diperbarui`
  4. `Sapi Ternak` -> `hayati` & `dapat-diperbarui`
  5. `Batu Bara` -> `non-hayati` & `tidak-dapat-diperbarui`
- **LKPD 2 Kegiatan B** (Kunci Resmi):
  - `1` (Tanaman Kapas & Bulu Domba) -> `b` (Kain katun, pakaian, dan jaket hangat)
  - `2` (Minyak Bumi Fosil) -> `a` (Bahan bakar bensin & solar kendaraan)
  - `3` (Pohon Kayu & Tanah Liat) -> `c` (Pintu rumah, batu bata, dan genteng)

### C. Kalkulasi Progres Keseluruhan (Dashboard)
Persentase progres total (`0%–100%`) dihitung dari 6 milestone setara:
1. Bahan Ajar selesai dibaca (`4/4` bagian materi)
2. Flashcards dieksplorasi (`>= 5` kartu dipahami)
3. LKPD 1 tersimpan
4. LKPD 2 tersimpan
5. Evaluasi Sumatif minimal 1 percobaan selesai
6. Refleksi Peserta Didik tersimpan

*(LKPD 3 Pengayaan dihitung sebagai lencana bonus "Pengayaan Selesai" tanpa menghalangi progres utama 100%.)*

---

## 6. Validasi (Zod Schemas)

- **`profileSchema`**: `studentName` min 1 karakter maks 80 karakter; `className` non-empty; `members` array tepat 4 string.
- **`lkpd1Schema` & `lkpd2Schema`**: Memastikan field teks tidak melebihi batas wajar (maks 1000 karakter) dan nilai enum pilihan valid (`'hayati' | 'non-hayati'`, `'a' | 'b' | 'c'`).
- **`evaluationSubmitSchema`**: Memastikan seluruh 10 nomor PG terisi (`'A' | 'B' | 'C' | 'D'`) atau memberi peringatan soal mana yang belum dijawab sebelum konfirmasi submit.
- **`backupJsonSchema`**:
  ```ts
  export const backupJsonSchema = z.object({
    appId: z.literal('nusaalam-jilanriqkah-m'),
    schemaVersion: z.number().int().min(1),
    exportedAt: z.string(),
    data: z.object({
      profiles: z.array(z.any()),
      learningProgress: z.array(z.any()),
      lkpd1Submissions: z.array(z.any()),
      lkpd2Submissions: z.array(z.any()),
      clippingWorks: z.array(z.any()),
      evaluationAttempts: z.array(z.any()),
      reflections: z.array(z.any()),
    }),
  });
  ```

---

## 7. Kebutuhan Testing

| Jenis Test | Tools | Cakupan Wajib |
| :--- | :--- | :--- |
| **Unit Test** | **Vitest** | 1. Kalkulasi skor Evaluasi Sumatif (`0`, `80`, `100`, pembulatan uraian).<br>2. Validasi kunci LKPD 1 Kegiatan A & LKPD 2 Kegiatan B.<br>3. Validasi `backupJsonSchema` (data valid vs korup/salah `appId`).<br>4. Kalkulasi progres dashboard. |
| **Component & Integration Test** | **Vitest + React Testing Library** | 1. Render dan interaksi *Flashcards* (balik kartu, tandai paham).<br>2. Pengisian & pengecekan jawaban LKPD 1 & LKPD 2.<br>3. Pengerjaan & submit Evaluasi Sumatif lalu verifikasi tersimpan di Dexie (mock/fake-indexeddb).<br>4. Pencarian Glosarium & toggle Mode Guru. |
| **End-to-End (E2E) Test** | **Playwright** | 1. Alur lengkap siswa: Beranda -> Materi -> LKPD 1 -> Evaluasi -> Refleksi -> Ekspor JSON.<br>2. Verifikasi persistensi setelah reload halaman.<br>3. Verifikasi responsivitas pada viewport Mobile (`375×812`), Tablet (`768×1024`), dan Desktop (`1280×800`) dengan pengecekan `scrollWidth <= innerWidth`.<br>4. Verifikasi Service Worker / mode offline dasar pada build produksi (`vite preview`). |
