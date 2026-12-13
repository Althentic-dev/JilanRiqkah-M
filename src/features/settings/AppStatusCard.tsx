import { Download, HardDrive, RefreshCw, ShieldCheck, Trash2, Wifi, WifiOff } from 'lucide-react'
import { useState } from 'react'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/Dialog'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useToast } from '@/components/ui/Toast'
import { resetLocalData } from '@/db/backupService'
import { useInstallPrompt } from '@/hooks/useInstallPrompt'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { formatBytes, useStorageEstimate } from '@/hooks/useStorageEstimate'
import { APP_NAME, APP_VERSION, DB_NAME } from '@/utils/constants'

export function AppStatusCard() {
  const online = useOnlineStatus()
  const { toast } = useToast()
  const storage = useStorageEstimate()
  const { canInstall, installed, promptInstall } = useInstallPrompt()

  const serviceWorkerActive =
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    Boolean(navigator.serviceWorker.controller)

  const rows = [
    {
      label: 'Status jaringan',
      value: online ? 'Online' : 'Offline',
      badge: (
        <Badge variant={online ? 'success' : 'warning'}>
          {online ? <Wifi className="h-3 w-3" aria-hidden="true" /> : <WifiOff className="h-3 w-3" aria-hidden="true" />}
          {online ? 'Online' : 'Offline'}
        </Badge>
      ),
    },
    {
      label: 'Service Worker (PWA)',
      value: serviceWorkerActive ? 'Aktif' : 'Belum aktif',
      badge: (
        <Badge variant={serviceWorkerActive ? 'success' : 'neutral'}>
          {serviceWorkerActive ? 'Aktif' : 'Menunggu'}
        </Badge>
      ),
    },
    {
      label: 'Penyimpanan data',
      value: `IndexedDB · ${DB_NAME}`,
      badge: <Badge variant="primary">Lokal</Badge>,
    },
    {
      label: 'Versi aplikasi',
      value: `${APP_NAME} v${APP_VERSION}`,
      badge: <Badge variant="neutral">v{APP_VERSION}</Badge>,
    },
  ]

  const requestPersistentStorage = async () => {
    if (!navigator.storage?.persist) {
      toast({ title: 'Browser tidak mendukung penyimpanan permanen', variant: 'info' })
      return
    }
    const granted = await navigator.storage.persist()
    storage.refresh()
    toast({
      title: granted ? 'Penyimpanan permanen aktif' : 'Browser menolak penyimpanan permanen',
      description: granted
        ? 'Browser diminta tidak menghapus data situs ini secara otomatis.'
        : 'Tetap buat backup JSON secara berkala.',
      variant: granted ? 'success' : 'info',
    })
  }

  const handleInstall = async () => {
    const result = await promptInstall()
    if (result === 'unavailable') {
      toast({
        title: 'Belum bisa dipasang',
        description: 'Buka menu browser lalu pilih "Instal aplikasi" atau "Tambahkan ke layar utama".',
        variant: 'info',
      })
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <HardDrive className="h-4 w-4 text-primary-600" aria-hidden="true" />
          Status Aplikasi &amp; Offline
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-2">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-2 rounded-md bg-canvas px-2.5 py-2 text-xs">
            <div className="min-w-0">
              <p className="font-semibold text-ink">{row.label}</p>
              <p className="truncate text-[11px] text-ink-muted">{row.value}</p>
            </div>
            {row.badge}
          </div>
        ))}

        <div className="rounded-md bg-canvas p-2.5">
          <div className="flex items-center justify-between gap-2 text-xs font-bold text-ink">
            <span>Terpakai {formatBytes(storage.usage)}</span>
            <span className="text-ink-muted">Kuota ± {formatBytes(storage.quota)}</span>
          </div>
          <ProgressBar
            value={storage.quota ? (storage.usage / storage.quota) * 100 : 0}
            className="mt-1.5"
            tone="success"
            label="Pemakaian penyimpanan"
          />
          <p className="mt-1.5 flex items-center gap-1 text-[11px] text-ink-muted">
            <ShieldCheck className="h-3 w-3" aria-hidden="true" />
            {storage.persisted
              ? 'Penyimpanan permanen aktif.'
              : 'Penyimpanan permanen belum aktif; browser dapat menghapus data saat ruang menipis.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <Button size="sm" variant="outline" onClick={() => void requestPersistentStorage()}>
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            Minta penyimpanan permanen
          </Button>
          <Button size="sm" variant="ghost" onClick={storage.refresh}>
            <RefreshCw className="h-4 w-4" aria-hidden="true" />
            Perbarui
          </Button>
        </div>

        {canInstall && !installed ? (
          <div className="rounded-md border border-line p-2.5">
            <p className="text-xs font-bold text-ink">Pasang sebagai aplikasi</p>
            <p className="text-[11px] text-ink-muted">
              Akses lebih cepat dan bisa dibuka offline setelah cache awal.
            </p>
            <Button size="sm" variant="secondary" className="mt-1.5" onClick={() => void handleInstall()}>
              <Download className="h-4 w-4" aria-hidden="true" />
              Pasang aplikasi
            </Button>
          </div>
        ) : installed ? (
          <p className="text-[11px] font-bold text-success">Aplikasi sudah terpasang di perangkat ini.</p>
        ) : null}

        <Button size="sm" variant="ghost" className="w-full" onClick={() => window.location.reload()}>
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Muat ulang aplikasi
        </Button>
      </CardContent>
    </Card>
  )
}

export function ResetDataCard() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-danger">
          <Trash2 className="h-4 w-4" aria-hidden="true" />
          Zona Hati-hati
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-xs leading-relaxed text-ink-secondary">
          Menghapus seluruh progres, nilai, refleksi, dan koleksi bintang dari perangkat ini.
        </p>
        <ResetDialog />
      </CardContent>
    </Card>
  )
}

function ResetDialog() {
  const { toast } = useToast()
  const [open, setOpen] = useState(false)
  const [step, setStep] = useState<1 | 2>(1)
  const [resetting, setResetting] = useState(false)

  const handleOpenChange = (next: boolean) => {
    setOpen(next)
    if (!next) setStep(1)
  }

  const handleReset = async () => {
    setResetting(true)
    try {
      await resetLocalData()
      setOpen(false)
      setStep(1)
      toast({ title: 'Data lokal telah direset', description: 'Profil default dibuat kembali.', variant: 'success' })
    } finally {
      setResetting(false)
    }
  }

  return (
    <>
      <Button variant="danger" size="sm" className="mt-3" onClick={() => setOpen(true)}>
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        Reset Data Lokal
      </Button>

      <Dialog open={open} onOpenChange={handleOpenChange}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{step === 1 ? 'Reset seluruh data lokal?' : 'Konfirmasi terakhir'}</DialogTitle>
            <DialogDescription>
              {step === 1
                ? 'Semua progres belajar, nilai evaluasi, refleksi, dan koleksi bintang akan dihapus dari perangkat ini.'
                : 'Tindakan ini tidak dapat dibatalkan. Pastikan kamu sudah mengekspor backup JSON jika data masih dibutuhkan.'}
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            {step === 1 ? (
              <>
                <Button variant="outline" onClick={() => setOpen(false)}>
                  Batal
                </Button>
                <Button variant="danger" onClick={() => setStep(2)}>
                  Lanjut
                </Button>
              </>
            ) : (
              <>
                <Button variant="outline" onClick={() => setStep(1)}>
                  Kembali
                </Button>
                <Button variant="danger" isLoading={resetting} onClick={() => void handleReset()}>
                  Ya, hapus semua data
                </Button>
              </>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  )
}
