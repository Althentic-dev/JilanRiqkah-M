import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { useState } from 'react'
import { describe, expect, it } from 'vitest'
import { NumberStepper } from '@/components/ui/NumberStepper'

function Harness({ initial = '5' }: { initial?: string }) {
  const [value, setValue] = useState(initial)
  return (
    <NumberStepper
      id="score"
      label="skor uraian"
      value={value}
      onChange={setValue}
      min={0}
      max={10}
      step={0.5}
    />
  )
}

describe('NumberStepper', () => {
  it('menaikkan dan menurunkan nilai dengan tombol custom', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    const input = screen.getByRole('textbox', { name: 'skor uraian' })

    expect(input).toHaveValue('5')
    await user.click(screen.getByRole('button', { name: 'Tambah skor uraian' }))
    expect(input).toHaveValue('5.5')
    await user.click(screen.getByRole('button', { name: 'Kurangi skor uraian' }))
    expect(input).toHaveValue('5')
  })

  it('menonaktifkan tombol tambah pada nilai maksimum', () => {
    render(<Harness initial="10" />)
    expect(screen.getByRole('button', { name: 'Tambah skor uraian' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Kurangi skor uraian' })).toBeEnabled()
  })

  it('menonaktifkan tombol kurang pada nilai minimum', () => {
    render(<Harness initial="0" />)
    expect(screen.getByRole('button', { name: 'Kurangi skor uraian' })).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Tambah skor uraian' })).toBeEnabled()
  })

  it('hanya menerima angka desimal saat diketik', async () => {
    const user = userEvent.setup()
    render(<Harness />)
    const input = screen.getByRole('textbox', { name: 'skor uraian' })

    await user.clear(input)
    await user.type(input, '7.5')
    expect(input).toHaveValue('7.5')

    await user.type(input, 'abc')
    expect(input).toHaveValue('7.5')
  })

  it('merapikan nilai di luar rentang saat blur', async () => {
    const user = userEvent.setup()
    render(<Harness initial="99" />)
    const input = screen.getByRole('textbox', { name: 'skor uraian' })

    await user.click(input)
    await user.tab()
    expect(input).toHaveValue('10')
  })
})
