import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent } from '@/components/ui/Card'

export function SettingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Profil & Data"
        title="Pengaturan"
        description="Kelola profil lokal, backup JSON, dan status aplikasi."
      />
      <Card>
        <CardContent>
          <p className="text-sm text-ink-secondary">Pengaturan profil, ekspor/impor, dan reset data akan tampil di sini.</p>
        </CardContent>
      </Card>
    </>
  )
}
