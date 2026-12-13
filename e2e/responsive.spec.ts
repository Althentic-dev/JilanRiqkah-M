import { expect, test } from '@playwright/test'

const viewports = [
  { name: 'Mobile', width: 375, height: 812 },
  { name: 'Tablet', width: 768, height: 1024 },
  { name: 'Desktop', width: 1280, height: 800 },
]

const routes = [
  { path: '/', label: 'Landing' },
  { path: '/belajar', label: 'Dashboard' },
  { path: '/materi', label: 'Materi' },
  { path: '/materi/pengantar', label: 'Materi Pengantar' },
  { path: '/modul', label: 'Modul Ajar' },
  { path: '/aktivitas/pertemuan-1', label: 'Aktivitas' },
  { path: '/media', label: 'Media Digital' },
  { path: '/media/kuis', label: 'Kuis Media' },
  { path: '/media/bintang', label: 'Koleksi Bintang' },
  { path: '/media/sertifikat', label: 'Sertifikat' },
  { path: '/evaluasi', label: 'Evaluasi' },
  { path: '/hasil', label: 'Hasil' },
  { path: '/refleksi', label: 'Refleksi' },
  { path: '/glosarium', label: 'Glosarium' },
  { path: '/guru', label: 'Mode Guru' },
  { path: '/pengaturan', label: 'Pengaturan' },
]

for (const viewport of viewports) {
  test.describe(`${viewport.name} ${viewport.width}x${viewport.height}`, () => {
    test.use({ viewport: { width: viewport.width, height: viewport.height } })

    for (const route of routes) {
      test(`halaman ${route.label} tidak memiliki horizontal overflow`, async ({ page }) => {
        await page.goto(`/JilanRiqkah-M/#${route.path}`)
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
        await page.waitForTimeout(400)

        const metrics = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }))
        expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.clientWidth + 1)

        const smallTargets = await page.evaluate(() => {
          const selectors = 'button, a, [role="radio"], [role="tab"], [role="option"]'
          return Array.from(document.querySelectorAll<HTMLElement>(selectors))
            .filter((element) => {
              if (element.classList.contains('sr-only')) return false
              const style = window.getComputedStyle(element)
              if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false
              const rect = element.getBoundingClientRect()
              return rect.width > 0 && rect.height > 0 && (rect.height < 44 || rect.width < 44)
            })
            .map((element) => {
              const rect = element.getBoundingClientRect()
              return `${element.tagName} "${(element.textContent ?? element.getAttribute('aria-label') ?? '').trim().slice(0, 32)}" ${Math.round(rect.width)}x${Math.round(rect.height)}`
            })
            .slice(0, 12)
        })
        expect(smallTargets).toEqual([])
      })
    }
  })
}
