import { useLiveQuery } from 'dexie-react-hooks'
import { flashcards } from '@/data/flashcardsData'
import { materialSections } from '@/data/learningMaterials'
import { db } from '@/db/database'
import { FLASHCARDS_PROGRESS_ID } from '@/db/repositories/progressRepository'
import { CERTIFICATE_STAR_THRESHOLD, MAX_TOTAL_STARS } from '@/utils/games'

export type JourneyStatus = 'not_started' | 'in_progress' | 'completed'
export type JourneyIcon = 'book' | 'layers' | 'award' | 'notebook' | 'puzzle' | 'gamepad'

export interface JourneyItem {
  key: string
  title: string
  description: string
  to: string
  group: string
  status: JourneyStatus
  progressPercent: number
  icon: JourneyIcon
}

export interface JourneySummary {
  items: JourneyItem[]
  overallPercent: number
  completedCount: number
  nextItem: JourneyItem
}

function materialStatus(completed: boolean): JourneyStatus {
  return completed ? 'completed' : 'not_started'
}

export function useJourney(): JourneySummary | undefined {
  return useLiveQuery(async () => {
    const [progressRecords, attemptCount, studentReflection, gameRecords] = await Promise.all([
      db.learningProgress.toArray(),
      db.evaluationAttempts.count(),
      db.reflections.get('student'),
      db.gameProgress.toArray(),
    ])

    const completedIds = new Set(
      progressRecords.filter((record) => record.completed).map((record) => record.id),
    )
    const masteredCards =
      progressRecords.find((record) => record.id === FLASHCARDS_PROGRESS_ID)?.masteredCardIds ?? []

    const materialItems: JourneyItem[] = materialSections.map((section) => {
      const completed = completedIds.has(section.id)
      return {
        key: section.id,
        title: section.title,
        description: section.description,
        to: `/materi/${section.slug}`,
        group: 'Materi',
        status: materialStatus(completed),
        progressPercent: completed ? 100 : 0,
        icon: 'book',
      }
    })

    const flashcardPercent = Math.round((masteredCards.length / flashcards.length) * 100)
    const flashcardItem: JourneyItem = {
      key: 'flashcards',
      title: 'Flashcards Kartu Benda Alam',
      description: `${masteredCards.length}/${flashcards.length} kartu dipahami.`,
      to: '/materi',
      group: 'Materi',
      status:
        masteredCards.length >= flashcards.length
          ? 'completed'
          : masteredCards.length > 0
            ? 'in_progress'
            : 'not_started',
      progressPercent: flashcardPercent,
      icon: 'layers',
    }

    const activityItems: JourneyItem[] = [
      {
        key: 'aktivitas:pertemuan-1',
        title: 'Aktivitas Pertemuan 1',
        description: 'Klasifikasi jenis dan sifat SDA.',
        to: '/aktivitas/pertemuan-1',
        group: 'Aktivitas',
        status: completedIds.has('aktivitas:pertemuan-1') ? 'completed' : 'not_started',
        progressPercent: completedIds.has('aktivitas:pertemuan-1') ? 100 : 0,
        icon: 'puzzle',
      },
      {
        key: 'aktivitas:pertemuan-2',
        title: 'Aktivitas Pertemuan 2',
        description: 'Pemanfaatan SDA dan gallery walk.',
        to: '/aktivitas/pertemuan-2',
        group: 'Aktivitas',
        status: completedIds.has('aktivitas:pertemuan-2') ? 'completed' : 'not_started',
        progressPercent: completedIds.has('aktivitas:pertemuan-2') ? 100 : 0,
        icon: 'puzzle',
      },
    ]

    const totalStars = gameRecords.reduce((total, record) => total + record.bestStars, 0)
    const mediaItem: JourneyItem = {
      key: 'media',
      title: 'Media Digital & Bintang',
      description: `${totalStars}/${MAX_TOTAL_STARS} bintang dikumpulkan.`,
      to: '/media',
      group: 'Media Digital',
      status:
        totalStars >= CERTIFICATE_STAR_THRESHOLD
          ? 'completed'
          : totalStars > 0
            ? 'in_progress'
            : 'not_started',
      progressPercent: Math.round((totalStars / MAX_TOTAL_STARS) * 100),
      icon: 'gamepad',
    }

    const evaluationItem: JourneyItem = {
      key: 'evaluasi',
      title: 'Evaluasi Sumatif',
      description:
        attemptCount > 0 ? `${attemptCount} percobaan selesai.` : '10 pilihan ganda dan 2 uraian.',
      to: '/evaluasi',
      group: 'Evaluasi',
      status: attemptCount > 0 ? 'completed' : 'not_started',
      progressPercent: attemptCount > 0 ? 100 : 0,
      icon: 'award',
    }

    const reflectionItem: JourneyItem = {
      key: 'refleksi',
      title: 'Refleksi Pembelajaran',
      description: studentReflection ? 'Refleksi siswa tersimpan.' : 'Tulis 3 poin refleksimu.',
      to: '/refleksi',
      group: 'Evaluasi',
      status: studentReflection ? 'completed' : 'not_started',
      progressPercent: studentReflection ? 100 : 0,
      icon: 'notebook',
    }

    const items = [
      ...materialItems,
      flashcardItem,
      ...activityItems,
      mediaItem,
      evaluationItem,
      reflectionItem,
    ]
    const overallPercent = Math.round(
      items.reduce((sum, item) => sum + item.progressPercent, 0) / items.length,
    )
    const nextItem = items.find((item) => item.status !== 'completed') ?? items[items.length - 1]

    return {
      items,
      overallPercent,
      completedCount: items.filter((item) => item.status === 'completed').length,
      nextItem,
    }
  }, [], undefined)
}
