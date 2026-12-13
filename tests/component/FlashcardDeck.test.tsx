import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { ToastProvider } from '@/components/ui/Toast'
import { flashcards } from '@/data/flashcardsData'
import { originLabels } from '@/data/types'
import { db, ensureDefaultProfile } from '@/db/database'
import { FlashcardDeck } from '@/features/learn/FlashcardDeck'
import { resetTestDatabase } from '../helpers/db'

function renderDeck(masteredCardIds: string[] = []) {
  return render(
    <ToastProvider>
      <FlashcardDeck masteredCardIds={masteredCardIds} />
    </ToastProvider>,
  )
}

describe('FlashcardDeck', () => {
  beforeEach(async () => {
    await resetTestDatabase()
    await ensureDefaultProfile()
  })

  it('menampilkan kartu pertama dan membaliknya untuk melihat klasifikasi', async () => {
    const user = userEvent.setup()
    renderDeck()

    const first = flashcards[0]
    expect(screen.getByText(first.name)).toBeInTheDocument()
    expect(screen.getByText(`${first.name}`, { selector: 'span.text-xl' })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: `Balik kartu ${first.name}` }))

    expect(screen.getByText(originLabels[first.origin])).toBeInTheDocument()
    expect(screen.getByRole('button', { name: `Sembunyikan detail kartu ${first.name}` })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
  })

  it('menandai paham dan menyimpan kartu ke IndexedDB', async () => {
    const user = userEvent.setup()
    renderDeck()

    await user.click(screen.getByRole('button', { name: 'Tandai paham' }))
    expect(await screen.findByText('Kartu ditandai paham!')).toBeInTheDocument()

    const record = await db.learningProgress.get('flashcards')
    expect(record?.masteredCardIds).toContain(flashcards[0].id)
  })

  it('menavigasi ke kartu berikutnya', async () => {
    const user = userEvent.setup()
    renderDeck()

    await user.click(screen.getByRole('button', { name: 'Kartu berikutnya' }))
    expect(screen.getByText(flashcards[1].name)).toBeInTheDocument()
  })
})
