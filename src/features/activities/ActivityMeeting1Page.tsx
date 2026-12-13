import { Eye, Lightbulb, MessageSquare, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { PageHeader } from '@/components/common/PageHeader'
import { LessonFooter } from '@/components/learning/LessonFooter'
import { ClassifyCards } from '@/components/learning/ClassifyCards'
import { DiscoveryStepCard } from '@/components/learning/DiscoveryStepCard'
import { MeetingPlan } from '@/components/learning/MeetingPlan'
import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card'
import {
  activityConclusions,
  classificationCards,
  originCategories,
  renewabilityCategories,
} from '@/data/activities'
import { meetings } from '@/data/moduleInfo'
import { useLearningProgress } from '@/hooks/useLearningProgress'

const meeting = meetings[0]
const CONTENT_KEY = 'aktivitas:pertemuan-1'

export function ActivityMeeting1Page() {
  const progress = useLearningProgress()
  const completed = progress?.completedMaterialIds.includes(CONTENT_KEY) ?? false
  const [showConclusion, setShowConclusion] = useState(false)
  const [originDone, setOriginDone] = useState(false)
  const [renewabilityDone, setRenewabilityDone] = useState(false)

  return (
    <>
      <PageHeader
        eyebrow="Aktivitas · Pertemuan 1"
        title="Jenis dan Sifat Sumber Daya Alam"
        description="Belajar dengan Discovery Learning: mengamati, bertanya, mengumpulkan data, lalu menyimpulkan."
        breadcrumbs={[{ label: 'Beranda', to: '/belajar' }, { label: 'Aktivitas' }, { label: 'Pertemuan 1' }]}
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
          <p className="mb-2 text-xs leading-relaxed text-ink-secondary">
            Durasi mengikuti modul. Timer tidak memaksa; kerjakan dengan tempo yang nyaman.
          </p>
          <MeetingPlan meeting={meeting} />
        </CardContent>
      </Card>

      <ol className="list-none">
        <DiscoveryStepCard step={1} phase="Stimulasi" durationMinutes={5}>
          <p>Perhatikan ragam sumber daya alam berikut. Apa yang kamu lihat?</p>
          <div className="flex flex-wrap gap-1.5">
            {classificationCards.map((card) => (
              <span key={card.id} className="rounded-pill bg-primary-50 px-2.5 py-1 text-xs font-semibold text-primary-900">
                {card.text}
              </span>
            ))}
          </div>
          <div className="mt-1 grid gap-1.5 text-xs sm:grid-cols-3">
            {['Mana yang berasal dari makhluk hidup?', 'Mana yang berasal dari benda mati?', 'Mana yang bisa habis?'].map(
              (question) => (
                <p key={question} className="flex items-start gap-1.5 rounded-sm bg-subtle p-2 font-semibold text-ink-secondary">
                  <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary-600" aria-hidden="true" />
                  {question}
                </p>
              ),
            )}
          </div>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={2} phase="Problem Statement" durationMinutes={3}>
          <p className="rounded-md bg-primary-50 p-3 text-sm font-bold text-primary-900">
            “Mengapa ada barang dari alam yang bisa diperbarui cepat dan ada yang butuh waktu jutaan
            tahun?”
          </p>
          <p className="text-xs text-ink-muted">Pikirkan dulu jawabanmu, lalu buktikan saat mengelompokkan kartu.</p>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={3} phase="Data Collection" durationMinutes={17}>
          <p className="text-sm">
            Kelompokkan setiap kartu pada dua tabel berikut. Setelah semua dijawab, tekan{' '}
            <strong>Periksa Jawaban</strong>.
          </p>
          <ClassifyCards
            title="Berdasarkan Asal"
            instruction="Pilih Hayati jika berasal dari makhluk hidup, Non-Hayati jika dari benda mati."
            items={classificationCards.map((card) => ({ id: card.id, text: card.text, answer: card.origin }))}
            categories={originCategories}
            onAllCorrect={() => setOriginDone(true)}
          />
          <ClassifyCards
            title="Berdasarkan Sifat Ketersediaan"
            instruction="Pilih Dapat Diperbarui jika alam dapat memulihkannya, Tidak Dapat Diperbarui jika terbatas."
            items={classificationCards.map((card) => ({ id: card.id, text: card.text, answer: card.renewability }))}
            categories={renewabilityCategories}
            onAllCorrect={() => setRenewabilityDone(true)}
          />
          {originDone && renewabilityDone ? (
            <p className="flex items-center gap-1.5 text-xs font-bold text-success">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Data berhasil dikumpulkan dengan tepat!
            </p>
          ) : null}
        </DiscoveryStepCard>

        <DiscoveryStepCard step={4} phase="Data Processing" durationMinutes={12}>
          <p>
            Bandingkan hasil pengelompokanmu dengan bahan ajar. Catat dua contoh SDA hayati dan dua contoh
            SDA non-hayati di buku catatanmu.
          </p>
          <Button asChild size="sm" className="mt-1">
            <Link to="/materi/klasifikasi">Buka materi klasifikasi</Link>
          </Button>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={5} phase="Verification" durationMinutes={10}>
          <p>Presentasikan hasil diskusi kelompokmu. Kelompok lain memberi tanggapan.</p>
          <ul className="space-y-1">
            {[
              'Sebutkan 2 contoh SDA hayati dan 2 contoh SDA non-hayati.',
              'Sebutkan 1 contoh SDA dapat diperbarui dan 1 contoh tidak dapat diperbarui.',
              'Jelaskan alasan pengelompokanmu.',
            ].map((item) => (
              <li key={item} className="flex gap-1.5 text-sm">
                <MessageSquare className="mt-1 h-3.5 w-3.5 shrink-0 text-primary-600" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </DiscoveryStepCard>

        <DiscoveryStepCard step={6} phase="Generalization" durationMinutes={3}>
          <p>Apa kesimpulanmu tentang jenis dan sifat sumber daya alam?</p>
          {showConclusion ? (
            <div className="rounded-md border border-success bg-success-soft p-3 text-sm">
              <p className="font-bold text-success">Kesimpulan</p>
              <p className="mt-1 text-ink-secondary">{activityConclusions.meeting1}</p>
            </div>
          ) : (
            <Button size="sm" variant="outline" onClick={() => setShowConclusion(true)}>
              <Eye className="h-4 w-4" aria-hidden="true" />
              Tampilkan kesimpulan
            </Button>
          )}
        </DiscoveryStepCard>

        <DiscoveryStepCard step={7} phase="Penutup" durationMinutes={10} isLast>
          <p className="flex items-start gap-1.5">
            <Lightbulb className="mt-0.5 h-4 w-4 shrink-0 text-accent-600" aria-hidden="true" />
            Tugas rumah: catat 3 benda hasil olahan alam di rumahmu beserta asal sumber daya alamnya.
          </p>
        </DiscoveryStepCard>
      </ol>

      <LessonFooter
        contentKey={CONTENT_KEY}
        completed={completed}
        prevTo="/materi"
        prevLabel="Materi"
        nextTo="/aktivitas/pertemuan-2"
        nextLabel="Aktivitas Pertemuan 2"
      />
    </>
  )
}
