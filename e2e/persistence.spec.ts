import { expect, test } from '@playwright/test'

test('refleksi bertahan setelah reload', async ({ page }) => {
  await page.goto('/JilanRiqkah-M/#/refleksi')
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()

  const firstReflection = page.getByRole('textbox').first()
  await firstReflection.fill('Refleksi siswa yang harus bertahan.')
  await page.getByRole('button', { name: 'Simpan Refleksi' }).first().click()
  await expect(page.getByText('Refleksi Peserta Didik tersimpan').first()).toBeVisible()

  await page.reload()
  await expect(page.getByRole('textbox').first()).toHaveValue('Refleksi siswa yang harus bertahan.')
})
