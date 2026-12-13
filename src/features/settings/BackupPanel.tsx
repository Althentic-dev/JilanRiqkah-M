import { Download, FileJson, Upload } from 'lucide-react'
import { useRef, useState } from 'react'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { useToast } from '@/components/ui/Toast'
import { exportBackupFile, importBackup } from '@/db/backupService'

export function BackupPanel() {
  const { toast } = useToast()
  const fileInput = useRef<HTMLInputElement>(null)
  const [exporting, setExporting] = useState(false)
  const [importing, setImporting] = useState(false)
  const [pendingBackup, setPendingBackup] = useState<string | null>(null)
  const [fileName, setFileName] = useState('')

  const handleExport = async () => {
    setExporting(true)
    try {
      const filename = await exportBackupFile()
      toast({ title: 'Ekspor JSON berhasil', description: filename, variant: 'success' })
    } catch {
      toast({ title: 'Ekspor gagal', description: 'Coba lagi.', variant: 'error' })
    } finally {
      setExporting(false)
    }
  }

  const handleFile = async (file: File | undefined) => {
    if (!file) return
    try {
      const text = await file.text()
      setFileName(file.name)
      setPendingBackup(text)
    } catch {
      toast({ title: 'File tidak dapat dibaca', variant: 'error' })
    }
  }

  const confirmImport = async () => {
    if (!pendingBackup) return
    setImporting(true)
    try {
      const summary = await importBackup(pendingBackup)
      toast({
        title: 'Impor JSON berhasil',
        description: `${summary.profiles} profil, ${summary.evaluationAttempts} nilai, ${summary.reflections} refleksi dipulihkan.`,
        variant: 'success',
      })
      setPendingBackup(null)
      setFileName('')
    } catch (error) {
      toast({
        title: 'Impor gagal',
        description: error instanceof Error ? error.message : 'Format file tidak sesuai.',
        variant: 'error',
      })
    } finally {
      setImporting(false)
    }
  }

  return (
    <Card>
      <CardHeader className="flex-row flex-wrap items-center justify-between gap-2">
        <CardTitle className="flex items-center gap-2">
          <FileJson className="h-4 w-4 text-primary-600" aria-hidden="true" />
          Backup &amp; Restore JSON
        </CardTitle>
        <Badge variant="primary">Manual · Lokal</Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-xs leading-relaxed text-ink-secondary">
          Seluruh data belajar tersimpan di perangkat ini. Ekspor file JSON untuk mencadangkan atau
          memindahkannya ke perangkat lain, lalu impor kembali kapan saja.
        </p>

        <input
          ref={fileInput}
          type="file"
          accept="application/json,.json"
          className="sr-only"
          aria-label="Pilih file backup JSON"
          onChange={(event) => {
            void handleFile(event.target.files?.[0])
            event.target.value = ''
          }}
        />

        <div className="flex flex-wrap gap-2">
          <Button variant="primary" onClick={() => void handleExport()} isLoading={exporting}>
            <Download className="h-4 w-4" aria-hidden="true" />
            Ekspor JSON
          </Button>
          <Button variant="outline" onClick={() => fileInput.current?.click()} disabled={importing}>
            <Upload className="h-4 w-4" aria-hidden="true" />
            Impor JSON
          </Button>
        </div>

        {fileName ? (
          <p className="rounded-md bg-subtle px-2.5 py-2 text-xs text-ink-secondary">
            File dipilih: <strong className="text-ink">{fileName}</strong>
          </p>
        ) : null}

        <div className="rounded-md bg-warning-soft px-2.5 py-2 text-[11px] leading-relaxed text-ink">
          Impor akan <strong>menggantikan</strong> seluruh data lokal yang ada saat ini. Ekspor dulu jika
          ingin menyimpan data lama.
        </div>
      </CardContent>

      <ConfirmDialog
        open={pendingBackup !== null}
        onOpenChange={(open) => {
          if (!open) setPendingBackup(null)
        }}
        title="Impor backup dan ganti data lokal?"
        description={`File ${fileName || 'JSON'} akan memvalidasi strukturnya lalu menimpa seluruh data di perangkat ini. Tindakan ini tidak dapat dibatalkan.`}
        confirmLabel={importing ? 'Mengimpor…' : 'Ya, impor'}
        variant="danger"
        onConfirm={() => void confirmImport()}
      />
    </Card>
  )
}
