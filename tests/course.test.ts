import { describe, expect, it } from 'vitest'
import { LESSONS, ORDERED_LESSON_IDS, UNITS, VOCAB, VOCAB_BY_ID } from '../src/content/index.ts'

describe('course content', () => {
  it('ships three beginner units with three lessons each', () => {
    expect(UNITS).toHaveLength(3)
    expect(LESSONS).toHaveLength(9)
    expect(ORDERED_LESSON_IDS).toHaveLength(9)
    for (const unit of UNITS) {
      expect(unit.lessonIds).toHaveLength(3)
    }
  })

  it('includes every exercise type and valid answer keys', () => {
    const types = new Set(LESSONS.flatMap((lesson) => lesson.exercises.map((exercise) => exercise.type)))
    expect(types).toEqual(
      new Set(['multiple_choice', 'pair_match', 'tile_build', 'listen_select']),
    )

    for (const lesson of LESSONS) {
      expect(lesson.exercises.length).toBeGreaterThanOrEqual(6)
      for (const vocabId of lesson.vocabIds) {
        expect(VOCAB_BY_ID.has(vocabId)).toBe(true)
      }
      for (const exercise of lesson.exercises) {
        expect(exercise.hindiBridgeTip.length).toBeGreaterThan(10)
        if (exercise.type === 'multiple_choice' || exercise.type === 'listen_select') {
          expect(exercise.options.some((option) => option.id === exercise.correctOptionId)).toBe(true)
        }
        if (exercise.type === 'tile_build') {
          for (const tile of exercise.answer) {
            expect(exercise.tiles).toContain(tile)
          }
        }
        if (exercise.type === 'pair_match') {
          expect(exercise.pairs.length).toBeGreaterThanOrEqual(3)
        }
      }
    }
  })

  it('stores every Sanskrit string in the future-proof schema', () => {
    for (const item of VOCAB) {
      expect(item.text.devanagari.length).toBeGreaterThan(0)
      expect(item.text.english.length).toBeGreaterThan(0)
      expect(item.text.iast).toBeTruthy()
      expect(item.text.hindiBridge).toBeTruthy()
    }
  })
})
