import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import { ClassifyCards } from '@/components/learning/ClassifyCards'

const items = [
  { id: 'padi', text: 'Padi', answer: 'hayati' },
  { id: 'batu', text: 'Batu', answer: 'non-hayati' },
]

const categories = [
  { value: 'hayati', label: 'Hayati' },
  { value: 'non-hayati', label: 'Non-Hayati' },
]

describe('ClassifyCards', () => {
  it('menonaktifkan pemeriksaan sampai semua item dijawab', async () => {
    const user = userEvent.setup()
    render(<ClassifyCards title="Uji" items={items} categories={categories} />)

    const check = screen.getByRole('button', { name: 'Periksa Jawaban' })
    expect(check).toBeDisabled()

    await user.click(screen.getAllByRole('radio', { name: 'Hayati' })[0])
    expect(check).toBeDisabled()

    await user.click(screen.getAllByRole('radio', { name: 'Non-Hayati' })[1])
    expect(check).toBeEnabled()
  })

  it('memberi skor dan memanggil onAllCorrect saat semua jawaban tepat', async () => {
    const user = userEvent.setup()
    const onAllCorrect = vi.fn()
    render(
      <ClassifyCards title="Uji" items={items} categories={categories} onAllCorrect={onAllCorrect} />,
    )

    await user.click(screen.getAllByRole('radio', { name: 'Hayati' })[0])
    await user.click(screen.getAllByRole('radio', { name: 'Non-Hayati' })[1])
    await user.click(screen.getByRole('button', { name: 'Periksa Jawaban' }))

    expect(await screen.findByText('Skor 2/2')).toBeInTheDocument()
    expect(onAllCorrect).toHaveBeenCalledTimes(1)
  })

  it('menampilkan umpan balik dan kunci untuk jawaban salah', async () => {
    const user = userEvent.setup()
    const onAllCorrect = vi.fn()
    render(
      <ClassifyCards title="Uji" items={items} categories={categories} onAllCorrect={onAllCorrect} />,
    )

    await user.click(screen.getAllByRole('radio', { name: 'Non-Hayati' })[0])
    await user.click(screen.getAllByRole('radio', { name: 'Hayati' })[1])
    await user.click(screen.getByRole('button', { name: 'Periksa Jawaban' }))

    expect(await screen.findByText('Skor 0/2')).toBeInTheDocument()
    expect(screen.getAllByText('Belum tepat')).toHaveLength(2)
    expect(screen.getAllByText(/Kunci:/)).toHaveLength(2)
    expect(onAllCorrect).not.toHaveBeenCalled()
  })
})
