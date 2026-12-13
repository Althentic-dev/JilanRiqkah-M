import { describe, expect, it } from 'vitest'
import { computeProgressSummary, FLASHCARDS_MASTERY_TARGET } from '@/utils/progress'

describe('computeProgressSummary', () => {
  it('menghasilkan 0% saat belum ada progres', () => {
    const summary = computeProgressSummary({
      completedMaterialIds: [],
      masteredCardIds: [],
      lkpd1Saved: false,
      lkpd2Saved: false,
      evaluationAttempts: 0,
      studentReflectionSaved: false,
    })
    expect(summary.percent).toBe(0)
    expect(summary.completedCount).toBe(0)
    expect(summary.milestones).toHaveLength(6)
  })

  it('menghasilkan 100% saat seluruh 6 milestone selesai', () => {
    const summary = computeProgressSummary({
      completedMaterialIds: ['materi-1', 'materi-2', 'materi-3', 'materi-4'],
      masteredCardIds: ['card-1', 'card-2', 'card-3', 'card-4', 'card-5'],
      lkpd1Saved: true,
      lkpd2Saved: true,
      evaluationAttempts: 1,
      studentReflectionSaved: true,
    })
    expect(summary.percent).toBe(100)
    expect(summary.completedCount).toBe(6)
  })

  it('mewajibkan 4 materi dan minimal 5 kartu paham', () => {
    const base = {
      completedMaterialIds: ['materi-1', 'materi-2', 'materi-3'],
      masteredCardIds: ['card-1', 'card-2', 'card-3', 'card-4', 'card-5'],
      lkpd1Saved: false,
      lkpd2Saved: false,
      evaluationAttempts: 0,
      studentReflectionSaved: false,
    }
    expect(computeProgressSummary(base).milestones.find((m) => m.id === 'materi')?.completed).toBe(false)
    expect(computeProgressSummary(base).milestones.find((m) => m.id === 'flashcards')?.completed).toBe(true)

    const withFourMaterials = { ...base, completedMaterialIds: ['materi-1', 'materi-2', 'materi-3', 'materi-4'] }
    expect(computeProgressSummary(withFourMaterials).milestones.find((m) => m.id === 'materi')?.completed).toBe(true)

    const fourCards = { ...base, masteredCardIds: ['1', '2', '3', '4'] }
    expect(computeProgressSummary(fourCards).milestones.find((m) => m.id === 'flashcards')?.completed).toBe(
      FLASHCARDS_MASTERY_TARGET <= 4,
    )
  })

  it('membulatkan persentase', () => {
    const summary = computeProgressSummary({
      completedMaterialIds: ['materi-1'],
      masteredCardIds: [],
      lkpd1Saved: true,
      lkpd2Saved: false,
      evaluationAttempts: 0,
      studentReflectionSaved: false,
    })
    expect(summary.percent).toBe(17)
  })
})
