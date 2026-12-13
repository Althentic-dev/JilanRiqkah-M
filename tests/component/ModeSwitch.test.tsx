import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { ToastProvider } from '@/components/ui/Toast'
import { setAppMode } from '@/hooks/useAppMode'
import { VIEW_MODE_KEY } from '@/utils/constants'
import { ModeSwitch } from '@/app/layouts/ModeSwitch'

function renderSwitch() {
  return render(
    <ToastProvider>
      <ModeSwitch />
    </ToastProvider>,
  )
}

describe('ModeSwitch (Mode Guru)', () => {
  beforeEach(() => {
    window.localStorage.clear()
    setAppMode('student')
  })

  it('meminta konfirmasi lalu menyimpan mode guru ke localStorage', async () => {
    const user = userEvent.setup()
    renderSwitch()

    const trigger = screen.getByTestId('mode-switch')
    expect(trigger).toHaveTextContent('Mode Siswa')

    await user.click(trigger)
    expect(await screen.findByText('Aktifkan Mode Guru?')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Ya, aktifkan' }))
    await waitFor(() => expect(window.localStorage.getItem(VIEW_MODE_KEY)).toBe('teacher'))
    expect(screen.getByTestId('mode-switch')).toHaveTextContent('Mode Guru')
  })

  it('kembali ke mode siswa tanpa dialog konfirmasi', async () => {
    setAppMode('teacher')
    const user = userEvent.setup()
    renderSwitch()

    await user.click(screen.getByTestId('mode-switch'))
    await waitFor(() => expect(window.localStorage.getItem(VIEW_MODE_KEY)).toBe('student'))
    expect(screen.getByTestId('mode-switch')).toHaveTextContent('Mode Siswa')
  })
})
