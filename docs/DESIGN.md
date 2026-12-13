# DESIGN.md — Design System "Aqua & Terra" (NusaAlam)

**Identitas Visual:** **Aqua & Terra** (*Cerulean Ocean Blue + Warm Terracotta*)  
**Referensi Kualitas Struktur UI:** Tata letak modern berbasis kartu bersih, *pill badges*, *hero summary card*, *quick-action tiles*, grafik progres ringkas, dan *mobile bottom navigation* dengan aksi utama di tengah — diadaptasi sepenuhnya ke palet **Aqua & Terra** (berbeda total dari tema hijau *warm cream / forest green* Project 1).

---

## 1. Prinsip Desain & Karakteristik Visual

1. **Cerah, Terbuka, & Ramah Anak SD Kelas IV**: Latar belakang *Cool Alabaster / Mist* (`#F8FAFC`) dengan kartu putih bersih (`#FFFFFF`) memberikan keterbacaan maksimal untuk siswa usia 9–10 tahun tanpa melelahkan mata.
2. **Kontras Jelas untuk Klasifikasi SDA**: Penggunaan warna semantik yang tegas membedakan kategori *Hayati vs Non-Hayati* serta *Dapat Diperbarui vs Tidak Dapat Diperbarui* tanpa menggunakan hijau sebagai warna primer aplikasi.
3. **Hierarki Kartu & Touch-First**: Setiap blok konten dikemas dalam kartu ber-radius lembut (`16px–24px`), jarak lega, dan seluruh elemen interaktif memiliki *touch target* minimal **44×44 px**.
4. **Zero Default Browser Controls**: Seluruh dropdown, dialog, tab, accordion, checkbox, tooltip, dan toast dibangun sebagai komponen *custom* menggunakan **Radix UI + Tailwind CSS + Lucide React**.

---

## 2. Color Palette & Design Tokens (`src/styles/tokens.css`)

### A. Palet Warna Utama ("Aqua & Terra")

| Peran Warna | Nama Token | Hex | Kegunaan |
| :--- | :--- | :--- | :--- |
| **Primary** | `--color-primary-600` | `#0284C7` | Tombol aksi utama, tautan aktif, indikator progres utama (Cerulean Blue) |
| **Primary Hover** | `--color-primary-700` | `#0369A1` | State hover/pressed tombol primer |
| **Primary Deep (Hero)** | `--color-primary-900` | `#0C4A6E` | Latar kartu Hero Dashboard & Mode Guru header |
| **Primary Soft** | `--color-primary-50` | `#F0F9FF` | Latar highlight kartu informasi & *active nav pill* |
| **Secondary / Accent** | `--color-accent-600` | `#EA580C` | Aksen utama *Warm Terracotta*, tombol CTA sekunder, *center action* |
| **Accent Warm** | `--color-accent-500` | `#F59E0B` | Lencana pencapaian (*Gold Amber*), bintang skor, highlight *Action Plan* |
| **Accent Soft** | `--color-accent-50` | `#FFF7ED` | Latar kartu Studi Kasus *Desa Asri* & peringatan penting |

### B. Warna Permukaan & Teks (Neutrals)

| Peran | Nama Token | Hex | Kegunaan |
| :--- | :--- | :--- | :--- |
| **App Background** | `--color-bg-canvas` | `#F8FAFC` | Latar belakang utama halaman |
| **Card Surface** | `--color-bg-surface` | `#FFFFFF` | Latar kartu, modal, drawer, dan input |
| **Subtle Surface** | `--color-bg-subtle` | `#F1F5F9` | Latar header tabel, skeleton loader, input disabled |
| **Border Default** | `--color-border-default` | `#E2E8F0` | Garis tepi kartu, divider, border form |
| **Border Strong** | `--color-border-strong` | `#CBD5E1` | Border input aktif/hover |
| **Text Primary** | `--color-text-primary` | `#0F172A` | Judul & isi teks utama (kontras > 14:1 di atas putih) |
| **Text Secondary** | `--color-text-secondary` | `#475569` | Subjudul, deskripsi, label bantu (kontras > 7:1) |
| **Text Muted** | `--color-text-muted` | `#64748B` | Caption, metadata waktu, placeholder |

### C. Warna Semantik & Kategori SDA

| Kategori / Status | Nama Token | Hex (Text / Accent) | Hex (Soft BG) |
| :--- | :--- | :--- | :--- |
| **SDA Hayati (Biotik)** | `--color-sda-hayati` | `#0D9488` (Deep Teal) | `#F0FDFA` |
| **SDA Non-Hayati (Abiotik)** | `--color-sda-nonhayati` | `#4F46E5` (Indigo) | `#EEF2FF` |
| **Dapat Diperbarui** | `--color-sda-renewable` | `#0284C7` (Cerulean) | `#E0F2FE` |
| **Tidak Dapat Diperbarui** | `--color-sda-nonrenewable` | `#C2410C` (Burnt Terracotta) | `#FFEDD5` |
| **Success** | `--color-success` | `#059669` | `#ECFDF5` |
| **Warning** | `--color-warning` | `#D97706` | `#FEF3C7` |
| **Danger / Error** | `--color-danger` | `#DC2626` | `#FEF2F2` |

### D. CSS Variables Lengkap (`tokens.css`)

```css
:root {
  /* Brand Colors - Aqua & Terra */
  --color-primary-50: #f0f9ff;
  --color-primary-100: #e0f2fe;
  --color-primary-500: #0ea5e9;
  --color-primary-600: #0284c7;
  --color-primary-700: #0369a1;
  --color-primary-900: #0c4a6e;

  --color-accent-50: #fff7ed;
  --color-accent-100: #ffedd5;
  --color-accent-500: #f59e0b;
  --color-accent-600: #ea580c;
  --color-accent-700: #c2410c;

  /* Neutrals */
  --color-bg-canvas: #f8fafc;
  --color-bg-surface: #ffffff;
  --color-bg-subtle: #f1f5f9;
  --color-border-default: #e2e8f0;
  --color-border-strong: #cbd5e1;
  --color-text-primary: #0f172a;
  --color-text-secondary: #475569;
  --color-text-muted: #64748b;

  /* SDA Category Tokens */
  --color-sda-hayati: #0d9488;
  --color-sda-hayati-bg: #f0fdfa;
  --color-sda-nonhayati: #4f46e5;
  --color-sda-nonhayati-bg: #eef2ff;
  --color-sda-renewable: #0284c7;
  --color-sda-renewable-bg: #e0f2fe;
  --color-sda-nonrenewable: #c2410c;
  --color-sda-nonrenewable-bg: #ffedd5;

  /* Semantic Status */
  --color-success: #059669;
  --color-success-bg: #ecfdf5;
  --color-warning: #d97706;
  --color-warning-bg: #fef3c7;
  --color-danger: #dc2626;
  --color-danger-bg: #fef2f2;

  /* Typography */
  --font-display: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  --font-sans: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;

  /* Spacing Scale */
  --space-1: 0.25rem;  /* 4px */
  --space-2: 0.5rem;   /* 8px */
  --space-3: 0.75rem;  /* 12px */
  --space-4: 1rem;     /* 16px */
  --space-5: 1.25rem;  /* 20px */
  --space-6: 1.5rem;   /* 24px */
  --space-8: 2rem;     /* 32px */

  /* Radii */
  --radius-sm: 0.5rem;   /* 8px */
  --radius-md: 0.75rem;  /* 12px */
  --radius-lg: 1rem;     /* 16px */
  --radius-xl: 1.5rem;   /* 24px */
  --radius-pill: 9999px;

  /* Shadows */
  --shadow-card: 0 2px 10px -2px rgba(15, 23, 42, 0.06), 0 1px 3px rgba(15, 23, 42, 0.04);
  --shadow-elevated: 0 10px 25px -5px rgba(12, 74, 110, 0.12), 0 4px 10px -3px rgba(15, 23, 42, 0.06);
  --focus-ring: 0 0 0 3px rgba(2, 132, 199, 0.35);
}
```

---

## 3. Tipografi & Spacing

### A. Skala Tipografi
Menggunakan **Plus Jakarta Sans** (bundel lokal atau fallback `system-ui` yang bersih untuk offline) dengan *line-height* lega agar nyaman dibaca anak SD:

| Level | Ukuran | Weight | Line Height | Penggunaan |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Hero** | `1.75rem` – `2rem` (`28–32px`) | `700` | `1.2` | Skor nilai akhir, angka progres utama di Hero Card |
| **H1 (Page Title)** | `1.5rem` (`24px`) | `700` | `1.25` | Judul halaman (*Bahan Ajar*, *LKPD*, *Evaluasi*) |
| **H2 (Section)** | `1.25rem` (`20px`) | `600` | `1.3` | Sub-bab materi, judul kartu utama |
| **H3 (Card Title)** | `1.0625rem` (`17px`) | `600` | `1.35` | Judul soal, judul flashcard, nama kegiatan |
| **Body** | `1rem` (`16px`) | `400/500` | `1.6` | Teks bacaan bahan ajar, soal, studi kasus *Desa Asri* |
| **Caption / Label** | `0.875rem` (`14px`) | `500` | `1.4` | Label form, petunjuk singkat, metadata tabel |
| **Badge / Micro** | `0.75rem` (`12px`) | `600` | `1.2` | Pill badge kategori SDA (*Hayati*, *Dapat Diperbarui*) |

### B. Aturan Spacing & Layout
- Padding container halaman: `16px` (Mobile), `24px` (Tablet), `32px` (Desktop max-width `1200px`).
- Jarak antar kartu (*grid gap*): `16px` (Mobile) hingga `20px` (Desktop).
- Tinggi minimal seluruh elemen klik/sentuh: **`min-h-[44px]`**.

---

## 4. Spesifikasi 13 Komponen UI Custom (`src/components/ui/`)

Seluruh komponen di bawah ini dibangun dengan **Radix UI** + **Tailwind CSS** + **Lucide React**:

1. **Custom Button (`Button.tsx`)**
   - Varian: `primary` (`#0284C7`), `accent` (`#EA580C`), `secondary` (`#F0F9FF` teks `#0369A1`), `outline`, `ghost`, `danger`.
   - Ukuran: `md` (`min-h-[44px] px-4`), `lg` (`min-h-[48px] px-6`), `icon` (`w-11 h-11`).
   - Mendukung state `isLoading` (spinner Lucide `Loader2`) dan `focus-visible:ring`.

2. **Custom Card (`Card.tsx`)**
   - Varian: `default` (putih, border `#E2E8F0`, radius `16px`), `hero` (gradien `#0C4A6E` ke `#0284C7`, radius `24px`, teks putih), `highlight` (`#FFF7ED` border `#FED7AA` untuk Studi Kasus *Desa Asri* & Pesan Bijak).

3. **Custom Dropdown & Select (`Select.tsx`)**
   - Berbasis `@radix-ui/react-select` (bukan `<select>` native).
   - Trigger `min-h-[44px]`, ikon `ChevronDown`, popover berbayang `--shadow-elevated`, item opsi `min-h-[44px]` dengan ikon centang `Check` untuk item terpilih. Digunakan pada LKPD 2 Kegiatan B (pairing) dan filter Glosarium/Mode.

4. **Custom Modal & Dialog (`Dialog.tsx`)**
   - Berbasis `@radix-ui/react-dialog` dengan backdrop blur ringan, tombol tutup `44×44px` (`X`), *focus trap*, dan tutup dengan `Escape`. Digunakan untuk konfirmasi Reset Data, konfirmasi pindah ke Mode Guru, dan preview gambar Kliping LKPD 3.

5. **Custom Drawer & Popover (`Drawer.tsx`, `Popover.tsx`)**
   - `Drawer`: Slide-over panel dari bawah (Mobile) atau kanan (Desktop/Tablet) untuk melihat *Detail Kunci / Pembahasan* atau *Menu Sekunder* di mobile.
   - `Popover`: Berbasis `@radix-ui/react-popover` untuk informasi singkat *Pedoman Skor* atau *Petunjuk Pengisian*.

6. **Custom Tooltip (`Tooltip.tsx`)**
   - Berbasis `@radix-ui/react-tooltip` dengan kontras gelap (`#0F172A` teks putih) untuk menjelaskan istilah singkat atau ikon aksi.

7. **Custom Navigation (`MainLayout.tsx`)**
   - **Desktop/Tablet (`>= 768px`)**: Sidebar kiri tetap (`240px` pada desktop, *collapsible* `72px/240px` pada tablet) + Top Header dengan nama profil aktif, indikator Online/Offline, dan switch Mode Siswa/Guru.
   - **PWA Mobile (`< 768px`)**: Top Header ringkas + **Fixed Bottom Navigation Bar** (terinspirasi referensi Finora: 4 item ikon+label seperti *Beranda, Materi, LKPD, Evaluasi* + tombol aksi tengah menonjol berwarna *Terracotta* untuk akses cepat *Flashcards / Eksplorasi* atau menu lainnya via *Drawer*), lengkap dengan `pb-[env(safe-area-inset-bottom)]`.

8. **Custom Form Fields (`FormField.tsx`)**
   - Wrapper konsisten untuk `Input`, `Textarea`, `Checkbox`, dan `RadioCard` (dipakai pada opsi A/B/C/D Evaluasi Sumatif dan pilihan tabel LKPD 1) dengan label jelas, pesan error merah (`#DC2626`) terhubung `aria-describedby`, serta area klik minimal `44px`.

9. **Custom Progress Indicators (`ProgressBar.tsx`)**
   - Linear progress bar (radius pill, animasi halus) dan circular/ring progress untuk menunjukkan persentase penyelesaian modul dan skor Evaluasi Sumatif.

10. **Custom Badges (`Badge.tsx`)**
    - Pill badge (`rounded-full`) dengan varian khusus SDA: `hayati`, `non-hayati`, `renewable`, `non-renewable`, `success`, `warning`, `neutral`.

11. **Custom Tabs & Accordion (`Tabs.tsx`, `Accordion.tsx`)**
    - `Tabs` (`@radix-ui/react-tabs`): Untuk berpindah antar LKPD 1 / 2 / 3, Pertemuan 1 / 2, dan sub-halaman Mode Guru.
    - `Accordion` (`@radix-ui/react-accordion`): Untuk daftar Pertanyaan Pemantik, Skenario Langkah Discovery Learning, dan detail Rubrik Penilaian agar halaman tetap rapi dan tidak penuh teks sekaligus.

12. **Custom Toast Notifications (`Toast.tsx`)**
    - Berbasis `@radix-ui/react-toast` di pojok kanan atas (Desktop) / atas tengah (Mobile) untuk notifikasi *"Jawaban LKPD tersimpan"*, *"Ekspor JSON berhasil"*, dan *"Impor gagal: format tidak sesuai"*.

13. **Custom Icons (`Lucide React`)**
    - Pemetaan ikon konsisten: `Droplets` (Air/Aqua), `Mountain` (Bumi/Terra), `Leaf` (Hayati), `Gem` (Non-Hayati/Tambang), `RefreshCw` (Dapat Diperbarui), `Hourglass` (Tidak Dapat Diperbarui), `BookOpen` (Materi), `ClipboardCheck` (LKPD), `Award` (Evaluasi), `GraduationCap` (Mode Guru), `WifiOff` (Offline).

---

## 5. Penanganan UI States & Aksesibilitas

- **Loading State**: Skeleton shimmer halus (`#F1F5F9`) saat membaca data awal dari IndexedDB atau memproses unggahan gambar LKPD 3.
- **Empty State**: Ilustrasi ikon Lucide + pesan ramah + tombol aksi CTA (misalnya: *"Belum ada kliping visual. Unggah gambar SDA Hayati dan Non-Hayati pertamamu!"*).
- **Error State**: Kartu pesan error ber-border `#FCA5A5` dengan instruksi pemulihan yang jelas (misalnya saat file gambar > 2 MB atau JSON backup tidak valid).
- **Success State**: Toast hijau `#059669` + badge *"Selesai"* pada kartu materi/LKPD.
- **Offline State**: Pill badge di header bertuliskan *"Offline"* berwarna amber lembut tanpa menghalangi interaksi.
- **Keyboard & Focus**: Seluruh elemen interaktif dapat diakses dengan `Tab`, memiliki `focus-visible` ring biru (`--focus-ring`), dan kontras teks memenuhi WCAG AA.

---

## 6. Desain Responsif (Desktop, Tablet, PWA Mobile)

| Breakpoint | Lebar Layar | Tata Letak Navigasi | Grid Konten |
| :--- | :--- | :--- | :--- |
| **PWA Mobile** | `360px – 767px` | Top Bar ringkas + Bottom Nav Bar (`safe-area-inset-bottom`) | 1 kolom penuh; *Quick Actions* 4 ikon sejajar; tabel LKPD 1/2 diubah menjadi *stacked cards* agar **nol horizontal overflow** |
| **Tablet** | `768px – 1023px` | Sidebar kiri ringkas / Drawer + Top Bar | 2 kolom untuk kartu materi, flashcards, dan kliping LKPD 3 |
| **Desktop** | `>= 1024px` | Sidebar kiri permanen (`240px`) + Top Bar + konten `max-w-5xl` | 2–3 kolom grid, tabel LKPD tampil penuh sejajar, panel sisi untuk ringkasan skor |
