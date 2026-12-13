import { describe, expect, it } from 'vitest'
import {
  clampEssayScore,
  computeEssayTotal,
  computeMcqScore,
  computeTotalScore,
} from '@/utils/scoring'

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
