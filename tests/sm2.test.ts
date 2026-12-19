import { describe, expect, it } from 'vitest'
import { createNewCard, isCardDue, scheduleReview } from '../src/domain/sm2.ts'

const NOW = new Date('2026-04-01T10:00:00.000Z')

describe('SM-2 scheduler', () => {
  it('creates a new card that is immediately due', () => {
    const card = createNewCard('namaste', NOW)
    expect(card.easeFactor).toBe(2.5)
    expect(card.intervalDays).toBe(0)
    expect(card.repetitions).toBe(0)
    expect(card.lapses).toBe(0)
    expect(isCardDue(card, NOW)).toBe(true)
  })

  it('schedules the first Good review for one day later', () => {
    const next = scheduleReview(createNewCard('namaste', NOW), 'good', NOW)
    expect(next.repetitions).toBe(1)
    expect(next.intervalDays).toBe(1)
    expect(next.easeFactor).toBe(2.5)
    expect(next.nextReviewAt).toBe(new Date('2026-04-02T10:00:00.000Z').toISOString())
  })

  it('uses a six-day interval after the second successful review', () => {
    const first = scheduleReview(createNewCard('pathati', NOW), 'good', NOW)
    const second = scheduleReview(first, 'good', new Date('2026-04-02T10:00:00.000Z'))
    expect(second.repetitions).toBe(2)
    expect(second.intervalDays).toBe(6)
  })

  it('multiplies the interval by ease after the second repetition', () => {
    let card = createNewCard('jalam', NOW)
    card = scheduleReview(card, 'good', NOW)
    card = scheduleReview(card, 'good', NOW)
    const third = scheduleReview(card, 'good', NOW)
    expect(third.repetitions).toBe(3)
    expect(third.intervalDays).toBe(Math.round(6 * 2.5))
  })

  it('resets repetitions and counts a lapse on Again', () => {
    let card = createNewCard('ramah', NOW)
    card = scheduleReview(card, 'easy', NOW)
    card = scheduleReview(card, 'good', NOW)
    const failed = scheduleReview(card, 'again', NOW)
    expect(failed.repetitions).toBe(0)
    expect(failed.intervalDays).toBe(1)
    expect(failed.lapses).toBe(1)
    expect(failed.easeFactor).toBeLessThan(card.easeFactor)
  })

  it('never lets ease fall below 1.3', () => {
    let card = createNewCard('tat', NOW)
    for (let i = 0; i < 12; i += 1) {
      card = scheduleReview(card, 'again', NOW)
    }
    expect(card.easeFactor).toBe(1.3)
  })

  it('raises ease on Easy and lowers it on Hard', () => {
    const easy = scheduleReview(createNewCard('asmi', NOW), 'easy', NOW)
    const hard = scheduleReview(createNewCard('asmi', NOW), 'hard', NOW)
    expect(easy.easeFactor).toBeGreaterThan(2.5)
    expect(hard.easeFactor).toBeLessThan(2.5)
    expect(hard.repetitions).toBe(1)
  })
})
