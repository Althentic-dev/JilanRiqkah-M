import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { ToastProvider } from '@/components/ui/Toast'
import { db, ensureDefaultProfile } from '@/db/database'
import { AssessmentFlow } from '@/features/evaluation/AssessmentFlow'
import { resetTestDatabase } from '../helpers/db'

function renderFlow() {
  return render(
    <MemoryRouter initialEntries={['/evaluasi']}>
      <ToastProvider>
        <AssessmentFlow />
      </ToastProvider>
    </MemoryRouter>,
  )
}

describe('AssessmentFlow', () => {
  beforeEach(async () => {
    await resetTestDatabase()
    await ensureDefaultProfile()
  })

  it('memulai attempt lalu menyimpan jawaban otomatis', async () => {
    const user = userEvent.setup()
    renderFlow()

    await user.click(await screen.findByRole('button', { name: 'Mulai mengerjakan' }))
    expect(await screen.findByText('Soal 1 dari 10')).toBeInTheDocument()

    const attempt = (await db.evaluationAttempts.toArray())[0]
    expect(attempt.status).toBe('in_progress')

    await user.click(screen.getAllByRole('radio')[0])
    await waitFor(() => expect(screen.getByText(/^Tersimpan/)).toBeInTheDocument(), {
      timeout: 4000,
    })

    const saved = await db.evaluationAttempts.get(attempt.id!)
    expect(saved?.mcqAnswers[1]).toBe('A')
  })

  it('memperingatkan pilihan ganda kosong saat mengirim', async () => {
    const user = userEvent.setup()
    renderFlow()

    await user.click(await screen.findByRole('button', { name: 'Mulai mengerjakan' }))
    await screen.findByText('Soal 1 dari 10')

    await user.click(screen.getByRole('button', { name: /Periksa & kirim/ }))
    await user.click(screen.getByRole('button', { name: 'Kirim evaluasi' }))
    await user.click(await screen.findByRole('button', { name: 'Ya, kirim' }))

    expect((await screen.findAllByText('Masih ada pilihan ganda kosong')).length).toBeGreaterThan(0)
    const attempt = (await db.evaluationAttempts.toArray())[0]
    expect(attempt.status).toBe('in_progress')
  })
})
