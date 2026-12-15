import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { beforeEach, describe, expect, it } from 'vitest'
import { ToastProvider } from '@/components/ui/Toast'
import { db, ensureDefaultProfile } from '@/db/database'
import { LandingPage } from '@/features/home/LandingPage'
import { resetTestDatabase } from '../helpers/db'

function renderLanding() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <ToastProvider>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/belajar" element={<p>Dashboard tujuan</p>} />
        </Routes>
      </ToastProvider>
    </MemoryRouter>,
  )
}

describe('LandingPage', () => {
  beforeEach(async () => {
    await resetTestDatabase()
    await ensureDefaultProfile()
  })

  it('menampilkan quick menu dan ringkasan bintang', async () => {
    renderLanding()

    for (const label of [
      'Beranda',
      'Materi',
      'Petualangan Game',
      'Kuis Tantangan',
      'Koleksi Bintang',
      'Sertifikat',
    ]) {
      expect(screen.getByRole('link', { name: label })).toBeInTheDocument()
    }
    expect(screen.getByRole('button', { name: 'Nyalakan suara' })).toBeInTheDocument()
    expect(await screen.findByText(/0\/12/)).toBeInTheDocument()
    expect(screen.getByText(/Sertifikat terbuka di 9 bintang/)).toBeInTheDocument()
  })

  it('menyimpan nama ke profil aktif lalu menuju dashboard', async () => {
    const user = userEvent.setup()
    renderLanding()

    const input = await screen.findByDisplayValue('Siswa Kelas IV')
    fireEvent.change(input, { target: { value: 'Petualang Baru' } })
    await user.click(screen.getByRole('button', { name: 'Mulai Petualangan' }))

    expect(await screen.findByText('Dashboard tujuan')).toBeInTheDocument()
    const profiles = await db.profiles.toArray()
    expect(profiles[0].studentName).toBe('Petualang Baru')
  })

  it('menolak nama kosong dan tetap di landing', async () => {
    const user = userEvent.setup()
    renderLanding()

    const input = await screen.findByDisplayValue('Siswa Kelas IV')
    fireEvent.change(input, { target: { value: '' } })
    await user.click(screen.getByRole('button', { name: 'Mulai Petualangan' }))

    expect((await screen.findAllByText('Nama wajib diisi')).length).toBeGreaterThan(0)
    expect(screen.queryByText('Dashboard tujuan')).not.toBeInTheDocument()
  })
})
