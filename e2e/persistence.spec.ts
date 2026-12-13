import { expect, test } from '@playwright/test'

test('jawaban LKPD (autosave) dan refleksi bertahan setelah reload', async ({ page }) => {
  await page.goto('/JilanRiqkah-M/#/lkpd')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  const reflectiveField = page.locator('#lkpd1-c-q1')
  await reflectiveField.fill('Jawaban reflektif yang harus bertahan.')
  await expect(page.getByText(/Tersimpan otomatis/)).toBeVisible({ timeout: 15_000 })

  await page.reload()
  await expect(page.locator('#lkpd1-c-q1')).toHaveValue('Jawaban reflektif yang harus bertahan.')

  await page.goto('/JilanRiqkah-M/#/refleksi')
  const firstReflection = page.getByRole('textbox').first()
  await firstReflection.fill('Refleksi siswa yang harus bertahan.')
  await page.getByRole('button', { name: 'Simpan Refleksi' }).first().click()
  await expect(page.getByText('Refleksi Peserta Didik tersimpan').first()).toBeVisible()

  await page.reload()
  await expect(page.getByRole('textbox').first()).toHaveValue('Refleksi siswa yang harus bertahan.')
})
