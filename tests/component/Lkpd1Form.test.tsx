import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { ToastProvider } from '@/components/ui/Toast'
import { db, ensureDefaultProfile } from '@/db/database'
import { Lkpd1Form } from '@/features/lkpd/Lkpd1Form'
import { resetTestDatabase } from '../helpers/db'

function renderForm() {
  return render(
    <ToastProvider>
      <Lkpd1Form />
    </ToastProvider>,
  )
}

describe('Lkpd1Form', () => {
  beforeEach(async () => {
    await resetTestDatabase()
    await ensureDefaultProfile()
  })

  it('memuat identitas dari profil dan baris 1 observasi contoh modul', async () => {
    renderForm()
    expect(await screen.findByText('Identitas Kelompok')).toBeInTheDocument()
    expect(screen.getByLabelText(/Nama Kelompok/)).toHaveValue('Kelompok 1')
    expect(screen.getByLabelText('Benda di Sekolah', { selector: '#b-item-1' })).toHaveValue(
      'Meja dan Kursi Belajar',
    )
  })

  it('memeriksa klasifikasi dan memberi skor sesuai kunci modul', async () => {
    const user = userEvent.setup()
    renderForm()
    await screen.findByText('Identitas Kelompok')

    const radios = screen.getAllByRole('radio')
    // Item 1: Hayati (index 0), Dapat Diperbarui (index 2)
    await user.click(radios[0])
    await user.click(radios[2])

    await user.click(screen.getByRole('button', { name: 'Periksa Jawaban' }))
    expect(await screen.findByText('Skor 1/5')).toBeInTheDocument()

    const record = await db.lkpd1Submissions.get('lkpd-1')
    expect(record?.checkedScoreA).toBe(1)
    expect(record?.activityA['item-1']).toEqual({
      origin: 'hayati',
      renewability: 'dapat-diperbarui',
    })
  })

  it('menyimpan jawaban reflektif ke IndexedDB lewat tombol simpan', async () => {
    const user = userEvent.setup()
    renderForm()
    await screen.findByText('Identitas Kelompok')

    const textareas = screen.getAllByRole('textbox').filter((element) => element.tagName === 'TEXTAREA')
    await user.type(textareas[0], 'Karena dapat diperbarui oleh alam.')
    await user.click(screen.getByRole('button', { name: 'Simpan LKPD 1' }))

    expect(await screen.findByText('LKPD 1 tersimpan')).toBeInTheDocument()
    const record = await db.lkpd1Submissions.get('lkpd-1')
    expect(record?.activityC.q1).toBe('Karena dapat diperbarui oleh alam.')
  })
})
