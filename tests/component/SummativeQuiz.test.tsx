import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { ToastProvider } from '@/components/ui/Toast'
import { mcqQuestions } from '@/data/evaluationQuestions'
import { db, ensureDefaultProfile } from '@/db/database'
import { SummativeQuiz } from '@/features/evaluation/SummativeQuiz'
import { resetTestDatabase } from '../helpers/db'

type Option = 'A' | 'B' | 'C' | 'D'
const optionKeys: Option[] = ['A', 'B', 'C', 'D']
const correctAnswers: Option[] = ['A', 'B', 'C', 'C', 'A', 'B', 'B', 'B', 'B', 'B']

function renderQuiz(onSubmitted = vi.fn()) {
  render(
    <ToastProvider>
      <SummativeQuiz onSubmitted={onSubmitted} />
    </ToastProvider>,
  )
  return { onSubmitted }
}

describe('SummativeQuiz', () => {
  beforeEach(async () => {
    await resetTestDatabase()
    await ensureDefaultProfile()
  })

  it('menjawab 10 PG benar menghasilkan skor 80 dan tersimpan di Dexie', async () => {
    const user = userEvent.setup()
    const { onSubmitted } = renderQuiz()
    await screen.findByText('Identitas Peserta')

    for (const question of mcqQuestions) {
      const card = document.getElementById(`mcq-${question.id}`)
      expect(card).not.toBeNull()
      const radios = within(card as HTMLElement).getAllByRole('radio')
      const answer = correctAnswers[question.id - 1]
      await user.click(radios[optionKeys.indexOf(answer)])
    }

    const essayFields = screen.getAllByLabelText('Jawabanmu')
    await user.type(essayFields[0], 'Hayati dari makhluk hidup, non-hayati dari benda mati.')
    await user.type(essayFields[1], 'Mematikan keran, mematikan lampu, mendaur ulang.')

    await user.click(screen.getByRole('button', { name: 'Kirim Jawaban' }))
    await user.click(await screen.findByRole('button', { name: 'Ya, kirim' }))

    await waitFor(() => expect(onSubmitted).toHaveBeenCalledTimes(1))
    const attempts = await db.evaluationAttempts.toArray()
    expect(attempts).toHaveLength(1)
    expect(attempts[0].mcqScore).toBe(80)
    expect(attempts[0].totalScore).toBe(80)
    expect(attempts[0].isEssayGraded).toBe(false)
    expect(Object.keys(attempts[0].mcqAnswers)).toHaveLength(10)
  })

  it('memperingatkan soal yang belum dijawab sebelum submit', async () => {
    const user = userEvent.setup()
    renderQuiz()
    await screen.findByText('Identitas Peserta')

    await user.click(screen.getByRole('button', { name: 'Kirim Jawaban' }))
    expect(await screen.findByText(/Pilihan ganda belum dijawab/)).toBeInTheDocument()
    expect(screen.getByText(/Uraian belum dijawab/)).toBeInTheDocument()
  })
})
