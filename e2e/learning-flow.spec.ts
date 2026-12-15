import { expect, test, type Page } from '@playwright/test'

const appPath = (hash: string) => `/JilanRiqkah-M/#${hash}`

async function open(page: Page, hash: string) {
  await page.goto(appPath(hash))
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
}

test.describe('Alur belajar siswa', () => {
  test('landing menyimpan nama dan membuka dashboard', async ({ page }) => {
    await page.goto('/JilanRiqkah-M/')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Siapa namamu')
    await page.getByLabel('Nama petualang').fill('Petualang E2E')
    await page.getByRole('button', { name: 'Mulai Petualangan' }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Halo, Petualang E2E')
  })

  test('quick menu landing membuka halaman materi', async ({ page }) => {
    await page.goto('/JilanRiqkah-M/')
    await page.getByRole('link', { name: 'Materi', exact: true }).click()
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Materi & Flashcards SDA')
  })

  test('materi dan flashcards tersimpan', async ({ page }) => {
    await page.goto('/JilanRiqkah-M/#/belajar')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Halo')
    await expect(page.getByText('Progres keseluruhan')).toBeVisible()

    await open(page, '/materi/pengantar')
    await page.getByRole('button', { name: 'Tandai halaman selesai' }).click()
    await expect(page.getByText('Halaman ditandai selesai').first()).toBeVisible()

    await open(page, '/materi')
    await page.getByRole('button', { name: 'Balik kartu Pohon Kayu Jati' }).click()
    await expect(page.getByText('SDA Hayati (Biotik)').first()).toBeVisible()
    await page.getByRole('button', { name: 'Tandai paham' }).click()
    await expect(page.getByText('Kartu ditandai paham!').first()).toBeVisible()
  })

  test('aktivitas pertemuan 1 dapat ditandai selesai', async ({ page }) => {
    await open(page, '/aktivitas/pertemuan-1')
    await expect(page.getByRole('heading', { name: 'Data Collection', exact: true })).toBeVisible()
    await page.getByRole('button', { name: 'Tandai halaman selesai' }).click()
    await expect(page.getByText('Halaman ditandai selesai').first()).toBeVisible()

    await page.goto('/JilanRiqkah-M/#/belajar')
    await expect(page.getByText('Aktivitas Pertemuan 1')).toBeVisible()
  })

  test('mode guru dapat dibuka dan ditutup dengan Escape', async ({ page }) => {
    await page.goto('/JilanRiqkah-M/#/belajar')
    await page.getByTestId('mode-switch').click()
    await expect(page.getByText('Aktifkan Mode Guru?')).toBeVisible()

    await page.keyboard.press('Escape')
    await expect(page.getByText('Aktifkan Mode Guru?')).toBeHidden()

    await page.getByTestId('mode-switch').click()
    await page.getByRole('button', { name: 'Ya, aktifkan' }).click()

    await page.goto('/JilanRiqkah-M/#/guru')
    await page.getByRole('tab', { name: 'Kunci Jawaban' }).click()
    await expect(page.getByText('Kunci Pilihan Ganda')).toBeVisible()
  })

  test('evaluasi sumatif, refleksi, dan ekspor backup JSON', async ({ page }) => {
    await open(page, '/evaluasi')
    await page.getByRole('button', { name: 'Mulai mengerjakan' }).click()

    const answers = ['A', 'B', 'C', 'C', 'A', 'B', 'B', 'B', 'B', 'B']
    for (let index = 0; index < answers.length; index += 1) {
      const optionIndex = ['A', 'B', 'C', 'D'].indexOf(answers[index])
      await page.getByRole('radiogroup').getByRole('radio').nth(optionIndex).click()
      await page.getByRole('button', { name: index === answers.length - 1 ? 'Ke uraian' : 'Berikutnya' }).click()
    }

    const essays = page.getByLabel('Jawabanmu')
    await essays.nth(0).fill('SDA hayati dari makhluk hidup, non-hayati dari benda mati.')
    await essays.nth(1).fill('Mematikan keran air, mematikan lampu, mendaur ulang sampah.')

    await page.getByRole('button', { name: 'Periksa jawaban' }).click()
    await page.getByRole('button', { name: 'Kirim evaluasi' }).click()
    await page.getByRole('button', { name: 'Ya, kirim' }).click()
    await expect(page.getByText('Hasil Evaluasi Sumatif')).toBeVisible()
    await expect(page.getByText('PG: 80/80')).toBeVisible()
    await expect(page.getByText(/Nilai 80\/100/)).toBeVisible()

    await open(page, '/refleksi')
    const reflectionFields = page.getByRole('textbox').filter({ hasNot: page.locator('[readonly]') })
    await reflectionFields.nth(0).fill('Saya dapat membedakan SDA dapat dan tidak dapat diperbarui.')
    await page.getByRole('button', { name: 'Simpan Refleksi' }).first().click()
    await expect(page.getByText('Refleksi Peserta Didik tersimpan').first()).toBeVisible()

    await open(page, '/pengaturan')
    const downloadPromise = page.waitForEvent('download')
    await page.getByRole('button', { name: 'Ekspor JSON' }).click()
    const download = await downloadPromise
    expect(download.suggestedFilename()).toMatch(/^nusaalam-backup-\d{4}-\d{2}-\d{2}\.json$/)
  })
})
