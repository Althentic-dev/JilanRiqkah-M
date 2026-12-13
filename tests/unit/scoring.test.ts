import { describe, expect, it } from 'vitest'
import {
  checkLkpd1ActivityA,
  checkLkpd2ActivityB,
  clampEssayScore,
  computeEssayTotal,
  computeMcqScore,
  computeTotalScore,
} from '@/utils/scoring'
import type { SdaOrigin, SdaRenewability } from '@/data/types'

describe('computeMcqScore', () => {
  it('mengalikan jumlah benar dengan 8', () => {
    expect(computeMcqScore(0)).toBe(0)
    expect(computeMcqScore(5)).toBe(40)
    expect(computeMcqScore(10)).toBe(80)
  })

  it('membatasi pada rentang 0..80', () => {
    expect(computeMcqScore(12)).toBe(80)
    expect(computeMcqScore(-3)).toBe(0)
  })
})

describe('essay scoring', () => {
  it('membatasi tiap soal 0..10', () => {
    expect(clampEssayScore(-2)).toBe(0)
    expect(clampEssayScore(7.5)).toBe(7.5)
    expect(clampEssayScore(14)).toBe(10)
    expect(clampEssayScore(Number.NaN)).toBe(0)
  })

  it('menjumlahkan dua uraian maksimal 20 dengan pembulatan 2 desimal', () => {
    expect(computeEssayTotal(10, 10)).toBe(20)
    expect(computeEssayTotal(3.33, 3.33)).toBe(6.66)
    expect(computeEssayTotal(8, 9)).toBe(17)
    expect(computeEssayTotal(10, 10)).toBeLessThanOrEqual(20)
  })

  it('menghitung nilai akhir maksimal 100', () => {
    expect(computeTotalScore(80, 20)).toBe(100)
    expect(computeTotalScore(80, 0)).toBe(80)
    expect(computeTotalScore(80, 25)).toBe(100)
    expect(computeTotalScore(0, 0)).toBe(0)
    expect(computeTotalScore(40, 6.66)).toBe(46.66)
  })
})

describe('checkLkpd1ActivityA', () => {
  const correctAnswers: Record<string, { origin?: SdaOrigin; renewability?: SdaRenewability }> = {
    'item-1': { origin: 'hayati', renewability: 'dapat-diperbarui' },
    'item-2': { origin: 'non-hayati', renewability: 'tidak-dapat-diperbarui' },
    'item-3': { origin: 'non-hayati', renewability: 'dapat-diperbarui' },
    'item-4': { origin: 'hayati', renewability: 'dapat-diperbarui' },
    'item-5': { origin: 'non-hayati', renewability: 'tidak-dapat-diperbarui' },
  }

  it('memberi skor 5 untuk semua jawaban tepat', () => {
    const result = checkLkpd1ActivityA(correctAnswers)
    expect(result.score).toBe(5)
    expect(result.maxScore).toBe(5)
    expect(result.results.every((item) => item.originCorrect && item.renewabilityCorrect)).toBe(true)
  })

  it('menghitung jawaban sebagian dan kosong', () => {
    const result = checkLkpd1ActivityA({
      'item-1': { origin: 'hayati', renewability: 'dapat-diperbarui' },
      'item-2': { origin: 'hayati', renewability: 'tidak-dapat-diperbarui' },
    })
    expect(result.score).toBe(1)
    expect(result.results[1].originCorrect).toBe(false)
    expect(result.results[1].renewabilityCorrect).toBe(true)
    expect(result.results[2].complete).toBe(false)
  })
})

describe('checkLkpd2ActivityB', () => {
  it('memberi skor 3 untuk kunci 1-b, 2-a, 3-c', () => {
    const result = checkLkpd2ActivityB({ '1': 'b', '2': 'a', '3': 'c' })
    expect(result.score).toBe(3)
    expect(result.maxScore).toBe(3)
  })

  it('menandai pasangan yang salah dan kosong', () => {
    const result = checkLkpd2ActivityB({ '1': 'a', '2': 'a', '3': '' })
    expect(result.score).toBe(1)
    expect(result.results.find((item) => item.id === '1')?.correct).toBe(false)
    expect(result.results.find((item) => item.id === '3')?.actual).toBe('')
  })
})
