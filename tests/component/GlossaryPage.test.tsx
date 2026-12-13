import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'
import { glossaryTerms } from '@/data/glossaryAndRefs'
import { GlossaryPage } from '@/features/glossary/GlossaryPage'

describe('GlossaryPage', () => {
  it('menampilkan seluruh 8 istilah dan daftar pustaka', () => {
    render(<GlossaryPage />)
    expect(screen.getByText(`${glossaryTerms.length}/8 istilah`)).toBeInTheDocument()
    expect(screen.getByText('SDA Hayati (Biotik)')).toBeInTheDocument()
    expect(screen.getByText('Daftar Pustaka')).toBeInTheDocument()
  })

  it('memfilter istilah secara real-time dan menampilkan empty state', async () => {
    const user = userEvent.setup()
    render(<GlossaryPage />)
    const search = screen.getByRole('textbox', { name: 'Cari istilah glosarium' })

    await user.type(search, 'reboisasi')
    expect(screen.getByText('Reboisasi')).toBeInTheDocument()
    expect(screen.queryByText('SDA Hayati (Biotik)')).not.toBeInTheDocument()

    await user.clear(search)
    await user.type(search, 'istilah-tidak-ada')
    expect(screen.getByText('Istilah tidak ditemukan')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Tampilkan semua istilah' }))
    expect(screen.getByText('SDA Hayati (Biotik)')).toBeInTheDocument()
  })
})
