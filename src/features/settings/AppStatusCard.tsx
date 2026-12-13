import { Download, HardDrive, RefreshCw, Trash2, Wifi, WifiOff } from 'lucide-react'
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
import { useToast } from '@/components/ui/Toast'
import { resetLocalData } from '@/db/backupService'
import { useOnlineStatus } from '@/hooks/useOnlineStatus'
import { APP_NAME, APP_VERSION, DB_NAME } from '@/utils/constants'

export function AppStatusCard() {
  const online = useOnlineStatus()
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
      badge: <Badge variant={serviceWorkerActive ? 'success' : 'neutral'}>{serviceWorkerActive ? 'Aktif' : 'Menunggu'}</Badge>,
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
        <div className="flex items-start gap-2 rounded-md bg-primary-50 p-2.5 text-[11px] leading-relaxed text-primary-900">
          <Download className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>
            Pasang aplikasi lewat menu browser (<strong>Instal aplikasi</strong> / <strong>Tambahkan ke
            layar utama</strong>) agar bisa dibuka offline seperti aplikasi biasa.
          </span>
        </div>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-md border border-line text-xs font-semibold text-ink-secondary hover:bg-subtle"
        >
          <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
          Muat ulang aplikasi
        </button>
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
          Menghapus seluruh progres, jawaban LKPD, nilai, refleksi, dan gambar kliping dari perangkat ini.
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
                ? 'Semua progres belajar, jawaban LKPD, nilai evaluasi, refleksi, dan kliping akan dihapus dari perangkat ini.'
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
