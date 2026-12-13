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
