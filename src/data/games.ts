import { optionKey, rotate } from '@/utils/games'
import { mcqQuestions } from './evaluationQuestions'
import { flashcards } from './flashcardsData'
import { glossaryTerms } from './glossaryAndRefs'

export interface GameOption {
  key: string
  text: string
}

export interface GameQuestion {
  id: string
  prompt: string
  options: GameOption[]
  answer: string
  explanation?: string
}

function toOptions(texts: string[]): GameOption[] {
  return texts.map((text, index) => ({ key: optionKey(index), text }))
}

export const glossaryQuestions: GameQuestion[] = glossaryTerms.map((term, index) => {
  const optionTerms = rotate(
    [
      term.term,
      glossaryTerms[(index + 1) % glossaryTerms.length].term,
      glossaryTerms[(index + 2) % glossaryTerms.length].term,
      glossaryTerms[(index + 3) % glossaryTerms.length].term,
    ],
    index % 4,
  )
  const options = toOptions(optionTerms)
  return {
    id: `glossary-${index}`,
    prompt: `Istilah apa yang dimaksud: “${term.definition}”`,
    options,
    answer: options.find((option) => option.text === term.term)?.key ?? 'A',
    explanation: `${term.term}: ${term.definition}`,
  }
})

export const detectiveQuestions: GameQuestion[] = flashcards.slice(0, 8).map((card, index) => {
  const optionCards = rotate(
    [
      card,
      flashcards[(index + 3) % flashcards.length],
      flashcards[(index + 7) % flashcards.length],
      flashcards[(index + 11) % flashcards.length],
    ],
    index % 4,
  )
  const options = toOptions(optionCards.map((entry) => entry.name))
  return {
    id: `detective-${card.id}`,
    prompt: `Aku ${card.origin === 'hayati' ? 'berasal dari makhluk hidup' : 'berasal dari benda mati'} dan ${
      card.renewability === 'dapat-diperbarui'
        ? 'dapat dipulihkan oleh alam'
        : 'jumlahku terbatas dan bisa habis'
    }. Aku biasa dimanfaatkan untuk ${card.usageExample} Siapakah aku?`,
    options,
    answer: options.find((option) => option.text === card.name)?.key ?? 'A',
    explanation: card.description,
  }
})

export const quizPool: GameQuestion[] = mcqQuestions.map((question) => ({
  id: `quiz-${question.id}`,
  prompt: question.question,
  options: (['A', 'B', 'C', 'D'] as const).map((key) => ({ key, text: question.options[key] })),
  answer: question.correctOption,
  explanation: question.explanation,
}))

const wheelLabels = ['SDA', 'Hayati', 'Non-Hayati', 'Diperbarui', 'Terbatas', 'Reboisasi', '3R', 'Tebang Pilih']

export interface WheelSegment {
  id: string
  label: string
  question: GameQuestion
}

export const wheelSegments: WheelSegment[] = glossaryTerms.map((term, index) => ({
  id: `segment-${index}`,
  label: wheelLabels[index] ?? term.term,
  question: glossaryQuestions[index],
}))

export interface MatchingPair {
  id: string
  term: string
  definition: string
}

export const matchingPairs: MatchingPair[] = glossaryTerms.map((term, index) => ({
  id: `pair-${index}`,
  term: term.term,
  definition: term.definition,
}))
