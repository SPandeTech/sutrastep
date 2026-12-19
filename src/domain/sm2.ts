import type { ReviewRating, SrsCard } from '../types.ts'

const QUALITY: Record<ReviewRating, number> = {
  again: 1,
  hard: 3,
  good: 4,
  easy: 5,
}

const MIN_EASE = 1.3
const DEFAULT_EASE = 2.5

function roundEase(value: number): number {
  return Math.round(value * 100) / 100
}

export function createNewCard(vocabId: string, now: Date): SrsCard {
  return {
    id: vocabId,
    vocabId,
    easeFactor: DEFAULT_EASE,
    intervalDays: 0,
    repetitions: 0,
    nextReviewAt: now.toISOString(),
    lapses: 0,
    lastReviewedAt: null,
  }
}

export function scheduleReview(
  card: SrsCard,
  rating: ReviewRating,
  now: Date,
): SrsCard {
  const quality = QUALITY[rating]
  let { easeFactor, intervalDays, repetitions, lapses } = card

  if (quality < 3) {
    repetitions = 0
    intervalDays = 1
    lapses += 1
  } else {
    if (repetitions === 0) {
      intervalDays = 1
    } else if (repetitions === 1) {
      intervalDays = 6
    } else {
      intervalDays = Math.max(1, Math.round(intervalDays * easeFactor))
    }
    repetitions += 1
  }

  easeFactor = easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02))
  if (easeFactor < MIN_EASE) {
    easeFactor = MIN_EASE
  }

  const nextReview = new Date(now.getTime())
  nextReview.setDate(nextReview.getDate() + intervalDays)

  return {
    ...card,
    easeFactor: roundEase(easeFactor),
    intervalDays,
    repetitions,
    lapses,
    lastReviewedAt: now.toISOString(),
    nextReviewAt: nextReview.toISOString(),
  }
}

export function isCardDue(card: SrsCard, now: Date): boolean {
  return card.nextReviewAt <= now.toISOString()
}
