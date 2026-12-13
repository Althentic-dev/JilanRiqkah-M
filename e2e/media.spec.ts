import { expect, test } from '@playwright/test'

test('kuis media dapat diselesaikan dan bintang tersimpan', async ({ page }) => {
  await page.goto('/JilanRiqkah-M/#/media/kuis')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  for (let index = 0; index < 8; index += 1) {
    await page.getByRole('radio').first().click()
    await page.getByRole('button', { name: 'Periksa Jawaban' }).click()
    await page.getByRole('button', { name: index === 7 ? 'Selesai' : 'Soal berikutnya' }).click()
  }

  await expect(page.getByText('Tantangan selesai')).toBeVisible()
  await expect(page.getByText('Bintang terbaikmu tersimpan di perangkat ini.')).toBeVisible()

  await page.goto('/JilanRiqkah-M/#/media/bintang')
  await expect(page.getByText('Bintang per tantangan')).toBeVisible()
  await expect(page.getByText('Kuis Tantangan').first()).toBeVisible()
})

test('sertifikat terkunci saat bintang belum cukup', async ({ page }) => {
  await page.goto('/JilanRiqkah-M/#/media/sertifikat')
  await expect(page.getByText('Sertifikat masih terkunci')).toBeVisible()
  await expect(page.getByText('Belum terbuka')).toBeVisible()
})

test('hub media menampilkan 4 tantangan', async ({ page }) => {
  await page.goto('/JilanRiqkah-M/#/media')
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Ruang Bermain')
  for (const title of ['Roda Putar Interaksi', 'Detektif SDA', 'Cocokkan Pasangan', 'Kuis Tantangan']) {
    await expect(page.getByText(title).first()).toBeVisible()
  }
})
