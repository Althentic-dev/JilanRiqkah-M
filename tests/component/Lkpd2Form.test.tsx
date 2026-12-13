import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { ToastProvider } from '@/components/ui/Toast'
import { db, ensureDefaultProfile } from '@/db/database'
import { Lkpd2Form } from '@/features/lkpd/Lkpd2Form'
import { resetTestDatabase } from '../helpers/db'

function renderForm() {
  return render(
    <ToastProvider>
      <Lkpd2Form />
    </ToastProvider>,
  )
}

describe('Lkpd2Form', () => {
  beforeEach(async () => {
    await resetTestDatabase()
    await ensureDefaultProfile()
  })

  it('mengisi analisis kasus dan menyimpan ke IndexedDB', async () => {
    const user = userEvent.setup()
    renderForm()
    await screen.findByText('Identitas Kelompok')

    await user.type(
      screen.getByLabelText(/^1\. Kegiatan berbahaya/),
      'Penebangan pohon di bukit secara liar.',
    )
    await user.click(screen.getByRole('button', { name: 'Simpan LKPD 2' }))

    expect(await screen.findByText('LKPD 2 tersimpan')).toBeInTheDocument()
    const record = await db.lkpd2Submissions.get('lkpd-2')
    expect(record?.activityA.q1).toBe('Penebangan pohon di bukit secara liar.')
  })

  it('memilih pasangan lewat custom select dan memeriksa ketepatan', async () => {
    const user = userEvent.setup()
    renderForm()
    await screen.findByText('Identitas Kelompok')

    await user.click(screen.getByRole('button', { name: 'Cek Penjodohan' }))
    expect(await screen.findByText('Skor 0/3')).toBeInTheDocument()

    const triggers = screen.getAllByRole('combobox')
    await user.click(triggers[0])
    await user.click(await screen.findByRole('option', { name: /b\. Kain katun/ }))

    await user.click(screen.getByRole('button', { name: 'Cek Penjodohan' }))
    expect(await screen.findByText('Skor 1/3')).toBeInTheDocument()

    const record = await db.lkpd2Submissions.get('lkpd-2')
    expect(record?.activityB['1']).toBe('b')
    expect(record?.checkedScoreB).toBe(1)
  })
})
