import { Download, FileJson, Upload } from 'lucide-react'
import { useRef, useState } from 'react'
import { ConfirmDialog } from '@/components/common/ConfirmDialog'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { useToast } from '@/components/ui/Toast'
import { exportBackupFile, importBackup, parseBackupText, type ImportMode } from '@/db/backupService'

const importModes: Array<{ value: ImportMode; title: string; description: string }> = [
  {
    value: 'merge',
    title: 'Gabung (merge)',
    description: 'Tambahkan data baru; data yang lebih baru dipertahankan.',
  },
  {
    value: 'replace',
    title: 'Ganti total (replace)',
    description: 'Hapus semua data saat ini lalu pulihkan isi file.',
  },
]

export function BackupPanel() {
  const { toast } = useToast()
  const fileInput = useRef<HTMLInputElement>(null)
  const [exporting, setExporting] = useState(false)
  const [importing, setImporting] = useState(false)
  const [pendingBackup, setPendingBackup] = useState<string | null>(null)
  const [fileName, setFileName] = useState('')
  const [importMode, setImportMode] = useState<ImportMode>('merge')
  const [confirmOpen, setConfirmOpen] = useState(false)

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
      parseBackupText(text)
      setFileName(file.name)
      setPendingBackup(text)
    } catch (error) {
      setPendingBackup(null)
      setFileName('')
      toast({
        title: 'File backup tidak valid',
        description: error instanceof Error ? error.message : 'Format file tidak sesuai.',
        variant: 'error',
      })
    }
  }

  const confirmImport = async () => {
    if (!pendingBackup) return
    setImporting(true)
    try {
      const summary = await importBackup(pendingBackup, importMode)
      toast({
        title: 'Impor JSON berhasil',
        description: `${summary.added} ditambahkan, ${summary.updated} diperbarui, ${summary.skipped} dilewati (${summary.mode}).`,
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
        <Badge variant="primary">Manual · Lokal · Maks 5 MB</Badge>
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

        {pendingBackup ? (
          <div className="rounded-md border border-accent-100 bg-accent-50 p-3">
            <p className="text-xs font-bold text-ink">File siap diimpor: {fileName}</p>
            <p className="mt-0.5 text-[11px] text-ink-secondary">
              Pilih cara impor, lalu konfirmasi. File sudah lolos validasi struktur.
            </p>
            <div className="mt-2 grid gap-1.5 sm:grid-cols-2" role="group" aria-label="Cara impor">
              {importModes.map((mode) => (
                <button
                  key={mode.value}
                  type="button"
                  aria-pressed={importMode === mode.value}
                  onClick={() => setImportMode(mode.value)}
                  className={`min-h-[44px] rounded-sm border-2 p-2.5 text-left transition ${
                    importMode === mode.value
                      ? 'border-primary-600 bg-surface'
                      : 'border-line bg-surface/60 hover:border-line-strong'
                  }`}
                >
                  <span className="text-xs font-bold text-primary-700">{mode.title}</span>
                  <span className="mt-0.5 block text-[11px] leading-snug text-ink-secondary">
                    {mode.description}
                  </span>
                </button>
              ))}
            </div>
            <div className="mt-2 flex flex-wrap gap-2">
              <Button size="sm" onClick={() => setConfirmOpen(true)}>
                <Upload className="h-4 w-4" aria-hidden="true" />
                Impor sekarang
              </Button>
              <Button size="sm" variant="ghost" onClick={() => setPendingBackup(null)}>
                Batal
              </Button>
            </div>
          </div>
        ) : null}

        <div className="rounded-md bg-warning-soft px-2.5 py-2 text-[11px] leading-relaxed text-ink">
          Mode <strong>ganti total</strong> akan menghapus data lokal yang ada. Ekspor dulu jika ingin
          menyimpan data lama.
        </div>
      </CardContent>

      <ConfirmDialog
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        title={importMode === 'replace' ? 'Ganti seluruh data dengan file ini?' : 'Gabungkan data dari file ini?'}
        description={
          importMode === 'replace'
            ? `File ${fileName || 'JSON'} akan menghapus semua data saat ini lalu memulihkan isi file. Tindakan ini tidak dapat dibatalkan.`
            : `File ${fileName || 'JSON'} akan ditambahkan. Data lama yang lebih baru tidak akan ditimpa.`
        }
        confirmLabel={importing ? 'Mengimpor…' : importMode === 'replace' ? 'Ya, ganti total' : 'Ya, gabungkan'}
        variant={importMode === 'replace' ? 'danger' : 'default'}
        onConfirm={() => void confirmImport()}
      />
    </Card>
  )
}
