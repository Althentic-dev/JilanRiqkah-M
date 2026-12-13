import { lkpd1ItemsA, lkpd2ExpectedPairs } from '@/data/lkpdTemplates'
import type { SdaOrigin, SdaRenewability } from '@/data/types'

export const MCQ_WEIGHT = 8
export const MCQ_MAX_SCORE = 80
export const ESSAY_MAX_TOTAL = 20
export const TOTAL_MAX_SCORE = 100

export function computeMcqScore(correctCount: number): number {
  const safe = Number.isFinite(correctCount) ? Math.max(0, Math.floor(correctCount)) : 0
  return Math.min(MCQ_MAX_SCORE, safe * MCQ_WEIGHT)
}

export function clampEssayScore(score: number, maxScore = 10): number {
  if (!Number.isFinite(score)) return 0
  return Math.min(maxScore, Math.max(0, score))
}

export function computeEssayTotal(q1: number, q2: number): number {
  const total = clampEssayScore(q1) + clampEssayScore(q2)
  return Math.min(ESSAY_MAX_TOTAL, Math.round(total * 100) / 100)
}

export function computeTotalScore(mcqScore: number, essayTotal: number): number {
  const safeMcq = Number.isFinite(mcqScore) ? Math.max(0, mcqScore) : 0
  const safeEssay = Number.isFinite(essayTotal) ? Math.max(0, essayTotal) : 0
  return Math.min(TOTAL_MAX_SCORE, Math.round((safeMcq + safeEssay) * 100) / 100)
}

export interface Lkpd1ItemCheck {
  itemId: string
  no: number
  name: string
  expectedOrigin: SdaOrigin
  expectedRenewability: SdaRenewability
  originCorrect: boolean
  renewabilityCorrect: boolean
  complete: boolean
}

export interface Lkpd1CheckResult {
  score: number
  maxScore: number
  results: Lkpd1ItemCheck[]
}

export function checkLkpd1ActivityA(
  answers: Record<string, { origin?: SdaOrigin; renewability?: SdaRenewability }>,
): Lkpd1CheckResult {
  const results = lkpd1ItemsA.map((item) => {
    const answer = answers[item.id] ?? {}
    return {
      itemId: item.id,
      no: item.no,
      name: item.name,
      expectedOrigin: item.expectedOrigin,
      expectedRenewability: item.expectedRenewability,
      originCorrect: answer.origin === item.expectedOrigin,
      renewabilityCorrect: answer.renewability === item.expectedRenewability,
      complete: Boolean(answer.origin && answer.renewability),
    }
  })
  const score = results.filter((result) => result.originCorrect && result.renewabilityCorrect).length
  return { score, maxScore: lkpd1ItemsA.length, results }
}

export interface Lkpd2PairCheck {
  id: string
  expected: string
  actual: string
  correct: boolean
}

export interface Lkpd2CheckResult {
  score: number
  maxScore: number
  results: Lkpd2PairCheck[]
}

export function checkLkpd2ActivityB(
  answers: Record<string, 'a' | 'b' | 'c' | ''>,
): Lkpd2CheckResult {
  const results = (Object.keys(lkpd2ExpectedPairs) as Array<keyof typeof lkpd2ExpectedPairs>).map(
    (id) => ({
      id,
      expected: lkpd2ExpectedPairs[id],
      actual: answers[id] ?? '',
      correct: answers[id] === lkpd2ExpectedPairs[id],
    }),
  )
  return {
    score: results.filter((result) => result.correct).length,
    maxScore: results.length,
    results,
  }
}
