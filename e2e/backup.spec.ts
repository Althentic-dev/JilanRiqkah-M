import { expect, test } from '@playwright/test'

test('ekspor JSON, reset data, lalu impor kembali memulihkan progres', async ({ page }) => {
  await page.goto('/JilanRiqkah-M/#/materi')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
  await page.getByRole('button', { name: 'Tandai paham' }).click()
  await expect(page.getByText('Kartu ditandai paham!').first()).toBeVisible()

  await page.goto('/JilanRiqkah-M/#/pengaturan')
  const downloadPromise = page.waitForEvent('download')
  await page.getByRole('button', { name: 'Ekspor JSON' }).click()
  const download = await downloadPromise
  const backupPath = await download.path()
  expect(backupPath).toBeTruthy()

  await page.getByRole('button', { name: 'Reset Data Lokal' }).click()
  await page.getByRole('button', { name: 'Lanjut' }).click()
  await page.getByRole('button', { name: 'Ya, hapus semua data' }).click()
  await expect(page.getByText('Data lokal telah direset').first()).toBeVisible()

  await page.locator('input[type="file"]').setInputFiles(backupPath as string)
  await page.getByRole('button', { name: 'Impor sekarang' }).click()
  await page.getByRole('button', { name: 'Ya, gabungkan' }).click()
  await expect(page.getByText('Impor JSON berhasil').first()).toBeVisible()

  await page.goto('/JilanRiqkah-M/#/materi')
  await expect(page.getByRole('button', { name: 'Pelajari lagi' })).toBeVisible()
})
