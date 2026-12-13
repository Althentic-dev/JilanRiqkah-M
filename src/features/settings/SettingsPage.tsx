import { Settings2 } from 'lucide-react'
import { PageHeader } from '@/components/common/PageHeader'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { ModeSwitch } from '@/app/layouts/ModeSwitch'
import { AppStatusCard, ResetDataCard } from './AppStatusCard'
import { BackupPanel } from './BackupPanel'
import { ProfileForm } from './ProfileForm'

export function SettingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Profil & Data"
        title="Pengaturan"
        description="Kelola profil belajar lokal, mode tampilan, backup JSON, dan status aplikasi offline."
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <ProfileForm />
          <BackupPanel />
        </div>
        <div className="space-y-4">
          <AppStatusCard />
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Settings2 className="h-4 w-4 text-primary-600" aria-hidden="true" />
                Mode Tampilan
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <p className="text-xs leading-relaxed text-ink-secondary">
                Mode Siswa menyembunyikan kunci jawaban. Mode Guru membuka skenario mengajar, kunci, dan
                rubrik penilaian.
              </p>
              <ModeSwitch />
            </CardContent>
          </Card>
          <ResetDataCard />
        </div>
      </div>
    </>
  )
}
