import { describe, expect, it } from 'vitest'
import { detectiveQuestions, glossaryQuestions, matchingPairs, quizPool, wheelSegments } from '@/data/games'
import { mcqQuestions } from '@/data/evaluationQuestions'
import {
  CERTIFICATE_STAR_THRESHOLD,
  MAX_TOTAL_STARS,
  pointsForStars,
  rotate,
  starsForCorrect,
  starsForMistakes,
  sumStars,
} from '@/utils/games'

describe('starsForCorrect', () => {
  it('memberi bintang sesuai ketepatan', () => {
    expect(starsForCorrect(0, 3)).toBe(0)
    expect(starsForCorrect(1, 3)).toBe(1)
    expect(starsForCorrect(2, 3)).toBe(2)
    expect(starsForCorrect(3, 3)).toBe(3)
    expect(starsForCorrect(5, 8)).toBe(2)
    expect(starsForCorrect(8, 8)).toBe(3)
    expect(starsForCorrect(0, 0)).toBe(0)
  })
})

describe('starsForMistakes', () => {
  it('memberi bintang berdasarkan jumlah kesalahan', () => {
    expect(starsForMistakes(0)).toBe(3)
    expect(starsForMistakes(1)).toBe(3)
    expect(starsForMistakes(2)).toBe(2)
    expect(starsForMistakes(4)).toBe(1)
    expect(starsForMistakes(6)).toBe(0)
  })
})

describe('poin dan koleksi bintang', () => {
  it('menghitung poin dan total bintang', () => {
    expect(pointsForStars(0)).toBe(0)
    expect(pointsForStars(3)).toBe(30)
    expect(sumStars([{ bestStars: 3 }, { bestStars: 2 }])).toBe(5)
    expect(MAX_TOTAL_STARS).toBe(12)
    expect(CERTIFICATE_STAR_THRESHOLD).toBe(9)
  })

  it('merotasi array secara deterministik', () => {
    expect(rotate([1, 2, 3, 4], 0)).toEqual([1, 2, 3, 4])
    expect(rotate([1, 2, 3, 4], 1)).toEqual([2, 3, 4, 1])
    expect(rotate([1, 2, 3, 4], 5)).toEqual([2, 3, 4, 1])
    expect(rotate([], 2)).toEqual([])
  })
})

function expectValidQuestion(question: { options: Array<{ key: string; text: string }>; answer: string }) {
  expect(question.options).toHaveLength(4)
  expect(new Set(question.options.map((option) => option.text)).size).toBe(4)
  expect(question.options.map((option) => option.key)).toContain(question.answer)
}

describe('integritas bank soal media', () => {
  it('soal glosarium memiliki 4 opsi unik dan kunci valid', () => {
    expect(glossaryQuestions).toHaveLength(8)
    glossaryQuestions.forEach(expectValidQuestion)
  })

  it('soal detektif dan kuis memiliki opsi valid', () => {
    expect(detectiveQuestions).toHaveLength(8)
    detectiveQuestions.forEach(expectValidQuestion)
    expect(quizPool).toHaveLength(mcqQuestions.length)
    quizPool.forEach(expectValidQuestion)
  })

  it('roda dan penjodohan memakai 8 istilah glosarium', () => {
    expect(wheelSegments).toHaveLength(8)
    expect(matchingPairs).toHaveLength(8)
    expect(wheelSegments.every((segment) => segment.question.options.length === 4)).toBe(true)
  })
})
