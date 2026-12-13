# AGENTS.md

Panduan ringkas untuk sesi OpenCode di repo NusaAlam (aplikasi pembelajaran IPAS Kelas IV, PWA local-first).

## Sumber kebenaran
- `docs/MODUL_AJAR.md` adalah single source of truth konten. Jangan mengubahnya, dan jangan menambah, mengurangi, atau mengarang materi, soal, kunci, rubrik, glosarium, maupun pustaka.
- Teks pembelajaran hanya boleh berasal dari `src/data/*.ts`; jangan hardcode di komponen.
- `docs/` adalah dokumen referensi. Jangan mengubahnya tanpa diminta.
- Aturan kontribusi lengkap ada di `CONTRIBUTING.md`.

## Perintah
- `npm run dev` -> `http://localhost:5173/JilanRiqkah-M/` (base path wajib, bukan `/`).
- Quality gate berurutan: `npm run lint` -> `npm run typecheck` -> `npm run test` -> `npm run test:e2e` -> `npm run build`.
- Satu test: `npx vitest run tests/unit/scoring.test.ts`; satu E2E: `npx playwright test e2e/offline.spec.ts`.
- `npm run icons` setelah mengubah `public/icon.svg`. PNG ikon adalah hasil generate, jangan diedit manual.

## Arsitektur
- 100% client-side: tanpa backend, API, auth, atau cloud. Data inti di IndexedDB `NusaAlamDB` (Dexie) lewat `src/db/`; `localStorage` hanya untuk preferensi ringan (`nusaalam_view_mode`, `nusaalam_active_profile_id`, konstanta di `src/utils/constants.ts`).
- Routing memakai `HashRouter` (`src/app/routes.tsx`) karena harus aman di GitHub Pages sub-path `/JilanRiqkah-M/`. Jangan menggantinya dengan BrowserRouter.
- Konten terketik di `src/data/`; record + skema Dexie di `src/db/database.ts`; repository di `src/db/repositories/`; validasi Zod di `src/db/schemas.ts`; ekspor/impor JSON di `src/db/backupService.ts`.
- UI kit custom di `src/components/ui/` (Radix UI + Tailwind + Lucide). Token warna di `src/styles/tokens.css`; tema hanya Aqua & Terra, jangan menambah tema hijau.

## Jebakan yang sudah terbukti
- Warna token berupa `var(--color-*)`, sehingga modifier opacity Tailwind seperti `bg-surface/95` atau `border-success/30` tidak bekerja. Pakai token solid atau arbitrary value `rgba(...)`.
- Jangan tampilkan kontrol native: `alert/confirm/prompt`, `<select>`, `<dialog>`, `<details>`, `<progress>`, atau spinner `input[type=number]`. Gunakan `src/components/ui/`; input angka memakai `NumberStepper`. Scrollbar sudah custom global di `src/styles/index.css`.
- Semua elemen interaktif minimal 44x44 px dan harus lolos `e2e/responsive.spec.ts` pada 375x812, 768x1024, dan 1280x800 tanpa horizontal overflow.
- Hindari em-dash pada file baru; ganti dengan titik dua, koma, atau titik. `docs/` masih memuat em-dash dan tidak boleh diubah.
- Versi aplikasi ada di dua tempat: `package.json` dan `APP_VERSION` di `src/utils/constants.ts` (tampil di Pengaturan). Sinkronkan keduanya.

## Testing
- Setup Vitest: jsdom + `tests/setup.ts` (polyfill Radix: matchMedia, ResizeObserver, scrollIntoView, pointer capture) + `fake-indexeddb/auto`.
- Reset state antar test dengan `resetTestDatabase()` dari `tests/helpers/db.ts`; bungkus komponen yang memakai toast dengan `ToastProvider`.
- E2E berjalan terhadap build produksi via `vite preview` di port 4173 dengan baseURL `/JilanRiqkah-M/`. Navigasi: `page.goto('/JilanRiqkah-M/#/media/kuis')`.
- `test:e2e` me-reuse server yang sudah berjalan di port 4173; hentikan preview lama jika ingin menguji build terbaru.
- Di Playwright, radio/checkbox native bersifat `sr-only`: klik label/teks yang terlihat, bukan `getByRole('radio')`.
- Teks toast muncul dua kali (judul terlihat + region aria-live): gunakan `.first()` agar tidak kena strict mode violation.
- CI (`.github/workflows/ci.yml`) menjalankan lint, typecheck, test, build, dan E2E pada pull request; `.github/workflows/deploy.yml` men-deploy dari `main`.

## Git & rilis
- Subjek commit imperatif (conventional), 2-5 commit per PR, dan setiap commit diakhiri trailer `Co-authored-by: OpenCode <noreply@opencode.ai>`.
- Setiap PR punya issue tertaut dan checklist review yang dicentang sebelum merge. Jangan pernah force push.
- Tag rilis dibuat setiap 5 PR yang merge ke `main`.
- Push/merge ke `main` otomatis men-deploy lewat GitHub Actions ke GitHub Pages; jangan mengandalkan branch `gh-pages` manual.
