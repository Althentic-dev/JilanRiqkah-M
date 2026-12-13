import { BookOpen, Eye, Lightbulb, MessageSquare, Target } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { LessonFooter } from '@/components/learning/LessonFooter'
import { ClassifyCards } from '@/components/learning/ClassifyCards'
import { DiscoveryStepCard } from '@/components/learning/DiscoveryStepCard'
import { FlowChain } from '@/components/learning/FlowChain'
import { MeetingPlan } from '@/components/learning/MeetingPlan'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import { Checkbox } from '@/components/ui/FormField'
import {
  activityConclusions,
  galleryChecklist,
  riceFlow,
  usageCategories,
  usageClassificationItems,
} from '@/data/activities'
import { meetings } from '@/data/moduleInfo'
import { useLearningProgress } from '@/hooks/useLearningProgress'

const meeting = meetings[1]
const CONTENT_KEY = 'aktivitas:pertemuan-2'

export function ActivityMeeting2Page() {
  const progress = useLearningProgress()
  const completed = progress?.completedMaterialIds.includes(CONTENT_KEY) ?? false
  const [showConclusion, setShowConclusion] = useState(false)
  const [checked, setChecked] = useState<Record<string, boolean>>({})
  const checkedCount = galleryChecklist.filter((item) => checked[item]).length

  return (
    <>
      <PageHeader
        eyebrow="Aktivitas · Pertemuan 2"
        title="Pemanfaatan & Pelestarian SDA"
        description="Telusuri alur pemanfaatan hasil alam, lalu tunjukkan hasil diskusimu lewat gallery walk."
        breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Aktivitas' }, { label: 'Pertemuan 2' }]}
        actions={<Badge variant="accent">2 JP · 70 menit</Badge>}
      />

      <Card className="mb-4">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="h-4 w-4 text-primary-600" aria-hidden="true" />
            Rencana pembelajaran
          </CardTitle>
        </CardHeader>
        <CardContent>
          <MeetingPlan meeting={meeting} />
        </CardContent>
      </Card>

      <ol className="list-none">
        <DiscoveryStepCard step={1} phase="Stimulasi" durationMinutes={4}>
          <p>Ikuti alur padi dari sawah sampai menjadi nasi di meja makan.</p>
          <FlowChain steps={riceFlow} label="Alur pemanfaatan padi dari sawah sampai dapur" />
        </DiscoveryStepCard>

        <DiscoveryStepCard step={2} phase="Problem Statement" durationMinutes={2}>
          <p className="rounded-md bg-primary-50 p-3 text-sm font-bold text-primary-900">
            “Bagaimana cara memanfaatkan hasil alam untuk kebutuhan sehari-hari tanpa merusak
            lingkungan?”
          </p>
          <div className="mt-1 grid gap-1.5 text-xs sm:grid-cols-2">
            <p className="rounded-sm border border-line p-2">
              <strong className="text-primary-700">Jika SDA terus dikuras:</strong> hutan gundul, air
              kering, dan energi menipis.
            </p>
            <p className="rounded-sm border border-line p-2">
              <strong className="text-primary-700">Jika SDA dikelola bijak:</strong> kebutuhan terpenuhi
              dan alam tetap lestari.
            </p>
          </div>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={3} phase="Data Collection" durationMinutes={6}>
          <p>Baca kembali bahan ajar tentang pemanfaatan dan pelestarian SDA, lalu catat 3 contoh pemanfaatan.</p>
          <div className="flex flex-wrap gap-2">
            <Button asChild size="sm" variant="outline">
              <Link to="/materi/pemanfaatan">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Materi pemanfaatan
              </Link>
            </Button>
            <Button asChild size="sm" variant="outline">
              <Link to="/materi/pelestarian">
                <BookOpen className="h-4 w-4" aria-hidden="true" />
                Materi pelestarian
              </Link>
            </Button>
          </div>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={4} phase="Data Processing" durationMinutes={10}>
          <p>Kelompokkan SDA berikut berdasarkan bidang pemanfaatannya.</p>
          <ClassifyCards
            title="Bidang Pemanfaatan SDA"
            instruction="Pilih bidang yang paling sesuai: Pangan, Sandang, Papan, atau Energi & Transportasi."
            items={usageClassificationItems.map((item) => ({
              id: item.id,
              text: item.text,
              answer: item.usage,
            }))}
            categories={usageCategories}
          />
        </DiscoveryStepCard>

        <DiscoveryStepCard step={5} phase="Verification" durationMinutes={12}>
          <p>Pajang hasil diskusi kelompokmu. Centang hal yang sudah kelompokmu lakukan saat gallery walk.</p>
          <fieldset className="mt-1">
            <legend className="sr-only">Daftar periksa gallery walk</legend>
            <div className="space-y-1.5">
              {galleryChecklist.map((item, index) => {
                const id = `gallery-check-${index}`
                return (
                  <div key={item} className="flex min-h-[44px] items-center gap-2 rounded-sm border border-line bg-surface px-2.5 py-1.5 text-sm">
                    <Checkbox
                      id={id}
                      checked={Boolean(checked[item])}
                      onCheckedChange={() =>
                        setChecked((current) => ({ ...current, [item]: !current[item] }))
                      }
                    />
                    <label htmlFor={id} className="min-w-0 cursor-pointer">
                      {item}
                    </label>
                  </div>
                )
              })}
            </div>
          </fieldset>
          <p className="text-xs font-bold text-ink-muted">
            {checkedCount}/{galleryChecklist.length} dilakukan
          </p>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={6} phase="Generalization" durationMinutes={3}>
          <p>Mengapa pemanfaatan SDA harus disertai pelestarian?</p>
          {showConclusion ? (
            <div className="rounded-md border border-success bg-success-soft p-3 text-sm">
              <p className="font-bold text-success">Kesimpulan</p>
              <p className="mt-1 text-ink-secondary">{activityConclusions.meeting2}</p>
            </div>
          ) : (
            <Button size="sm" variant="outline" onClick={() => setShowConclusion(true)}>
              <Eye className="h-4 w-4" aria-hidden="true" />
              Tampilkan kesimpulan
            </Button>
          )}
        </DiscoveryStepCard>

        <DiscoveryStepCard step={7} phase="Evaluasi Sumatif" durationMinutes={20}>
          <p>Uji pemahamanmu dengan 10 pilihan ganda dan 2 uraian. Jawaban tersimpan di perangkat ini.</p>
          <Button asChild size="sm" variant="secondary" className="mt-1">
            <Link to="/evaluasi">
              <Target className="h-4 w-4" aria-hidden="true" />
              Buka evaluasi
            </Link>
          </Button>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={8} phase="Penutup" durationMinutes={5} isLast>
          <p className="flex items-start gap-1.5">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
            Tuliskan refleksimu: apa yang paling menarik, dan bagian mana yang ingin kamu pelajari lagi?
          </p>
          <Button asChild size="sm" variant="outline">
            <Link to="/refleksi">Isi refleksi</Link>
          </Button>
        </DiscoveryStepCard>
      </ol>

      <LessonFooter
        contentKey={CONTENT_KEY}
        completed={completed}
        prevTo="/aktivitas/pertemuan-1"
        prevLabel="Pertemuan 1"
        nextTo="/evaluasi"
        nextLabel="Evaluasi Sumatif"
      />
    </>
  )
}
