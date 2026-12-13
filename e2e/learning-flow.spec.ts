import { expect, test, type Page } from '@playwright/test'

const appPath = (hash: string) => `/JilanRiqkah-M/#${hash}`

async function open(page: Page, hash: string) {
  await page.goto(appPath(hash))
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
}

test.describe('Alur belajar siswa', () => {
  test('materi, flashcards, LKPD 1 dan LKPD 2 tersimpan', async ({ page }) => {
    await page.goto('/JilanRiqkah-M/')
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Halo')
    await expect(page.getByText('Bahan Ajar', { exact: true }).first()).toBeVisible()

    await open(page, '/materi')
    await page.getByRole('button', { name: 'Tandai sudah dipelajari' }).first().click()
    await expect(page.getByText('Materi ditandai selesai').first()).toBeVisible()

    await page.getByRole('button', { name: 'Balik kartu Pohon Kayu Jati' }).click()
    await expect(page.getByText('SDA Hayati (Biotik)').first()).toBeVisible()
    await page.getByRole('button', { name: 'Tandai paham' }).click()
    await expect(page.getByText('Kartu ditandai paham!').first()).toBeVisible()

    await open(page, '/lkpd')
    await page.getByText('Hayati', { exact: true }).first().click()
    await page.getByText('Dapat Diperbarui', { exact: true }).first().click()
    await page.getByRole('button', { name: 'Periksa Jawaban' }).click()
    await expect(page.getByText('Skor 1/5')).toBeVisible()

    await page.locator('#lkpd1-c-q1').fill('Karena dapat dipulihkan kembali oleh alam.')
    await page.getByRole('button', { name: 'Simpan LKPD 1' }).click()
    await expect(page.getByText('LKPD 1 tersimpan').first()).toBeVisible()

    await page.getByRole('tab', { name: /LKPD 2/ }).click()
    await page.locator('#lkpd2-a-q1').fill('Penebangan hutan secara liar.')
    await page.getByRole('button', { name: 'Simpan LKPD 2' }).click()
    await expect(page.getByText('LKPD 2 tersimpan').first()).toBeVisible()

    await page.getByRole('tab', { name: /LKPD 3/ }).click()
    await page.locator('input[type="file"]').first().setInputFiles('e2e/fixtures/sda-sample.png')
    await expect(page.getByAltText('Kliping SDA Hayati (Tumbuhan / Hewan)')).toBeVisible()
    await page.getByLabel('Keterangan / Pemanfaatan').first().fill('Kapas diolah menjadi kain katun.')
    await page.getByRole('button', { name: 'Simpan LKPD 3' }).click()
    await expect(page.getByText('LKPD 3 tersimpan').first()).toBeVisible()
  })

  test('mode guru dapat dibuka dan ditutup dengan Escape', async ({ page }) => {
    await page.goto('/JilanRiqkah-M/')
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
    const answers = ['A', 'B', 'C', 'C', 'A', 'B', 'B', 'B', 'B', 'B']
    for (let index = 0; index < answers.length; index += 1) {
      const card = page.locator(`#mcq-${index + 1}`)
      const optionIndex = ['A', 'B', 'C', 'D'].indexOf(answers[index])
      await card.locator('label').nth(optionIndex).click()
    }
    const essays = page.getByLabel('Jawabanmu')
    await essays.nth(0).fill('SDA hayati dari makhluk hidup, non-hayati dari benda mati.')
    await essays.nth(1).fill('Mematikan keran air, mematikan lampu, mendaur ulang sampah.')

    await page.getByRole('button', { name: 'Kirim Jawaban' }).click()
    await page.getByRole('button', { name: 'Ya, kirim' }).click()
    await expect(page.getByText('Hasil Evaluasi Sumatif')).toBeVisible()
    await expect(page.getByText('PG: 80/80')).toBeVisible()
    await page.getByRole('button', { name: 'Kembali' }).click()
    await page.getByRole('tab', { name: /Riwayat/ }).click()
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
