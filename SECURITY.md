# Security Policy

## Versi yang Didukung

| Versi | Didukung |
| :--- | :---: |
| 1.x | ✅ |
| < 1.0 | ❌ |

## Melaporkan Kerentanan

**Jangan** membuka issue publik untuk masalah keamanan. Gunakan salah satu jalur privat berikut:

1. **GitHub Private Vulnerability Reporting** (disarankan):
   https://github.com/Althentic-dev/JilanRiqkah-M/security/advisories/new
2. Atau hubungi pemilik repository melalui profil GitHub: https://github.com/Althentic-dev

Sertakan sebanyak mungkin informasi berikut:

- Deskripsi kerentanan dan dampaknya.
- Langkah reproduksi (browser, perangkat, dan rute aplikasi).
- Bukti konsep (screenshot atau kode) jika ada.
- Versi aplikasi (terlihat di halaman **Pengaturan**) dan commit terkait.

Kami akan berusaha mengonfirmasi laporan dalam **5 hari kerja**, menilai dampaknya, lalu menginformasikan rencana perbaikan. Proyek ini bersifat edukatif dan tidak menyediakan program bug bounty.

## Cakupan

NusaAlam adalah aplikasi statis *local-first* tanpa backend, autentikasi, atau cloud database. Kerentanan yang relevan antara lain:

- Cross-site scripting (XSS) melalui input teks atau file backup JSON.
- Eksekusi kode tak terduga dari impor JSON atau unggahan gambar.
- Kebocoran data lokal antar pengguna perangkat yang sama.
- Manipulasi service worker/PWA yang menyebabkan konten berbahaya disajikan.
- Kesalahan validasi file pada LKPD 3 (tipe/ukuran gambar).

Di luar cakupan:

- Kerentanan pada dependensi pihak ketiga (laporkan ke proyek upstream).
- Akses fisik ke perangkat pengguna yang tidak terkunci.
- Rekayasa sosial, phishing, atau serangan terhadap akun GitHub.
- Data yang sengaja diekspor pengguna lalu dibagikan.

## Privasi Data

Aplikasi tidak mengirim data belajar ke server mana pun. Profil, jawaban LKPD, nilai evaluasi, refleksi, dan gambar kliping disimpan di IndexedDB perangkat pengguna; `localStorage` hanya menyimpan preferensi ringan. Backup JSON dibuat atas permintaan pengguna.
