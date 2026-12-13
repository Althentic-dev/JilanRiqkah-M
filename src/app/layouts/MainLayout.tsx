import {
  Award,
  BookMarked,
  BookOpen,
  Droplets,
  Gamepad2,
  GraduationCap,
  Home,
  Menu,
  NotebookPen,
  Puzzle,
  Settings,
  Trophy,
  UserRound,
  WifiOff,
} from 'lucide-react'
import { useState } from 'react'
import { NavLink, Outlet, Link, useLocation } from 'react-router-dom'
import { OfflineNotice } from '@/components/common/EmptyState'
import { Drawer } from '@/components/ui/Drawer'
import { useActiveProfile } from '@/hooks/useActiveProfile'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { cn } from '@/utils/cn'
import { ModeSwitch } from './ModeSwitch'
import { TeacherBanner } from './TeacherBanner'

interface NavItem {
  to: string
  label: string
  icon: typeof Home
  end?: boolean
}

const mainNav: NavItem[] = [
  { to: '/belajar', label: 'Belajar', icon: Home },
  { to: '/materi', label: 'Materi', icon: BookOpen },
  { to: '/aktivitas/pertemuan-1', label: 'Aktivitas', icon: Puzzle },
  { to: '/media', label: 'Media Digital', icon: Gamepad2 },
  { to: '/evaluasi', label: 'Evaluasi', icon: Award },
]

const bottomNav: NavItem[] = [
  { to: '/belajar', label: 'Belajar', icon: Home },
  { to: '/materi', label: 'Materi', icon: BookOpen },
  { to: '/media', label: 'Media', icon: Gamepad2 },
  { to: '/evaluasi', label: 'Evaluasi', icon: Award },
]

const secondaryNav: NavItem[] = [
  { to: '/modul', label: 'Modul Ajar', icon: BookMarked },
  { to: '/hasil', label: 'Hasil', icon: Trophy },
  { to: '/refleksi', label: 'Refleksi', icon: NotebookPen },
  { to: '/glosarium', label: 'Glosarium', icon: BookMarked },
  { to: '/guru', label: 'Mode Guru', icon: GraduationCap },
  { to: '/pengaturan', label: 'Pengaturan', icon: Settings },
]

function navClass(isActive: boolean, variant: 'sidebar' | 'bottom') {
  if (variant === 'sidebar') {
    return cn(
      'flex min-h-[44px] items-center gap-3 rounded-md px-3 py-2 text-sm font-semibold transition-colors',
      isActive
        ? 'bg-primary-50 text-primary-700'
        : 'text-ink-secondary hover:bg-subtle hover:text-ink',
    )
  }
  return cn(
    'flex min-h-[44px] min-w-[44px] flex-1 flex-col items-center justify-center gap-0.5 rounded-md px-1 py-1 text-[10px] font-semibold leading-none transition-colors',
    isActive ? 'text-primary-700' : 'text-ink-muted hover:text-ink',
  )
}

function Brand() {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-gradient-to-br from-primary-900 to-primary-600 text-white shadow-card">
        <Droplets className="h-5 w-5" aria-hidden="true" />
      </span>
      <span className="min-w-0">
        <span className="block text-base font-bold leading-tight text-ink">NusaAlam</span>
        <span className="block text-[11px] font-medium leading-tight text-ink-muted">IPAS Kelas IV</span>
      </span>
    </div>
  )
}

export function MainLayout() {
  const online = useOnlineStatus()
  const location = useLocation()
  const profile = useActiveProfile()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="min-h-dvh bg-canvas">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-2 focus:top-2 focus:z-[110] focus:rounded-md focus:bg-primary-600 focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-white"
      >
        Lewati ke konten utama
      </a>
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-60 flex-col border-r border-line bg-surface px-3 py-4 md:flex">
        <div className="px-2">
          <Brand />
        </div>
        <nav className="mt-6 flex flex-1 flex-col gap-1" aria-label="Navigasi utama">
          {mainNav.map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => navClass(isActive, 'sidebar')}>
              <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
          <div className="my-2 border-t border-line" />
          {secondaryNav.map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => navClass(isActive, 'sidebar')}>
              <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="rounded-md bg-primary-50 p-3 text-[11px] leading-relaxed text-primary-900">
          <p className="font-bold">Belajar di mana saja</p>
          <p className="mt-0.5 text-primary-700">Semua progres tersimpan di perangkatmu secara offline.</p>
        </div>
      </aside>

      <div className="md:pl-60">
        <header className="sticky top-0 z-30 border-b border-line bg-surface">
          <div className="mx-auto flex max-w-content items-center justify-between gap-2 px-4 py-2.5 sm:px-6">
            <div className="md:hidden">
              <Brand />
            </div>
            <p className="hidden text-sm font-semibold text-ink-secondary md:block">
              Petualangan Sumber Daya Alam &amp; Pelestariannya
            </p>
            <div className="flex items-center gap-2">
              <Link
                to="/pengaturan"
                className="hidden min-h-[44px] max-w-[180px] items-center gap-1.5 rounded-pill border border-line px-2.5 text-xs font-semibold text-ink-secondary hover:bg-subtle sm:flex"
              >
                <UserRound className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span className="truncate">{profile?.studentName ?? 'Profil lokal'}</span>
              </Link>
              {!online ? (
                <span className="inline-flex min-h-[44px] items-center gap-1 rounded-pill bg-warning-soft px-2.5 text-xs font-bold text-warning">
                  <WifiOff className="h-3.5 w-3.5" aria-hidden="true" />
                  Offline
                </span>
              ) : null}
              <ModeSwitch compact />
            </div>
          </div>
        </header>

        <TeacherBanner />

        <main id="main-content" className="mx-auto max-w-content px-4 pb-28 pt-5 sm:px-6 md:pb-10">
          {!online ? <OfflineNotice className="mb-4" /> : null}
          <Outlet />
        </main>
      </div>

      <nav
        className="safe-bottom fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface md:hidden"
        aria-label="Navigasi bawah"
      >
        <div className="flex items-stretch gap-1 px-2 pb-1 pt-1">
          {bottomNav.slice(0, 2).map((item) => (
            <NavLink key={item.to} to={item.to} end={item.end} className={({ isActive }) => navClass(isActive, 'bottom')}>
              <item.icon className="h-5 w-5" aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="mx-1 flex min-h-[44px] min-w-[52px] -translate-y-3 flex-col items-center justify-center gap-0.5 rounded-full bg-accent-600 px-3 text-[10px] font-bold text-white shadow-elevated"
            aria-label="Buka menu lainnya"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
            Menu
          </button>
          {bottomNav.slice(2).map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => navClass(isActive, 'bottom')}>
              <item.icon className="h-5 w-5" aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>

      <Drawer
        open={menuOpen}
        onOpenChange={setMenuOpen}
        title="Menu NusaAlam"
        description="Navigasi lengkap aplikasi."
        side="bottom"
      >
        <nav className="grid grid-cols-2 gap-2" aria-label="Menu lainnya">
          {[...mainNav, ...secondaryNav].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                cn(
                  'flex min-h-[44px] items-center gap-2 rounded-md border border-line px-3 py-2 text-sm font-semibold',
                  isActive ? 'bg-primary-50 text-primary-700' : 'text-ink-secondary hover:bg-subtle',
                )
              }
            >
              <item.icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="mt-3 rounded-md bg-subtle p-3 text-xs leading-relaxed text-ink-secondary">
          Halaman aktif: <span className="font-semibold text-ink">{location.pathname}</span>
        </div>
      </Drawer>
    </div>
  )
}
