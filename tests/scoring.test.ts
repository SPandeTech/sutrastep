import { describe, expect, it } from 'vitest'
import { LESSON_BY_ID } from '../src/content/index.ts'
import {
  applyDailyReset,
  createDefaultProfile,
  recordStudyActivity,
  resolveLessonStatus,
} from '../src/domain/progress.ts'
import { gradeExercise, scoreLessonOutcomes } from '../src/domain/scoring.ts'

describe('lesson scoring and grading', () => {
  it('awards completion, accuracy, and perfect-lesson XP', () => {
    const perfect = scoreLessonOutcomes([
      { exerciseId: 'a', correct: true },
      { exerciseId: 'b', correct: true },
    ])
    expect(perfect.accuracy).toBe(1)
    expect(perfect.xp).toBe(25)

    const partial = scoreLessonOutcomes([
      { exerciseId: 'a', correct: true },
      { exerciseId: 'b', correct: false },
    ])
    expect(partial.accuracy).toBe(0.5)
    expect(partial.xp).toBe(15)
  })

  it('grades every exercise type', () => {
    const lesson = LESSON_BY_ID.get('u1-l1')
    expect(lesson).toBeDefined()
    const multipleChoice = lesson?.exercises.find((item) => item.type === 'multiple_choice')
    const listen = lesson?.exercises.find((item) => item.type === 'listen_select')
    const tiles = lesson?.exercises.find((item) => item.type === 'tile_build')
    const pairs = lesson?.exercises.find((item) => item.type === 'pair_match')

    expect(multipleChoice && gradeExercise(multipleChoice, { type: 'multiple_choice', optionId: 'a' })).toBe(true)
    expect(listen && gradeExercise(listen, { type: 'listen_select', optionId: 'b' })).toBe(false)
    expect(
      tiles &&
        tiles.type === 'tile_build' &&
        gradeExercise(tiles, { type: 'tile_build', tiles: tiles.answer }),
    ).toBe(true)
    expect(pairs && gradeExercise(pairs, { type: 'pair_match', completed: true, mismatches: 0 })).toBe(true)
    expect(pairs && gradeExercise(pairs, { type: 'pair_match', completed: true, mismatches: 1 })).toBe(false)
  })

  it('tracks streaks and daily XP across local dates', () => {
    const dayOne = new Date('2026-04-01T09:00:00')
    const dayTwo = new Date('2026-04-02T09:00:00')
    const dayFour = new Date('2026-04-04T09:00:00')

    let profile = createDefaultProfile(dayOne)
    profile = recordStudyActivity(profile, 20, dayOne)
    expect(profile.streak).toBe(1)
    expect(profile.dailyXpEarned).toBe(20)

    profile = recordStudyActivity(profile, 10, dayOne)
    expect(profile.streak).toBe(1)
    expect(profile.xp).toBe(30)

    profile = recordStudyActivity(profile, 10, dayTwo)
    expect(profile.streak).toBe(2)
    expect(profile.dailyXpEarned).toBe(10)

    profile = applyDailyReset(profile, dayFour)
    expect(profile.dailyXpEarned).toBe(0)

    profile = recordStudyActivity(profile, 5, dayFour)
    expect(profile.streak).toBe(1)
  })

  it('unlocks lessons in path order', () => {
    const order = ['u1-l1', 'u1-l2', 'u1-l3']
    const empty = new Map()
    expect(resolveLessonStatus('u1-l1', order, empty)).toBe('available')
    expect(resolveLessonStatus('u1-l2', order, empty)).toBe('locked')

    const afterFirst = new Map([
      [
        'u1-l1',
        {
          lessonId: 'u1-l1',
          status: 'completed' as const,
          bestAccuracy: 1,
          timesCompleted: 1,
          lastCompletedAt: '2026-04-01T00:00:00.000Z',
          xpEarned: 25,
        },
      ],
    ])
    expect(resolveLessonStatus('u1-l1', order, afterFirst)).toBe('completed')
    expect(resolveLessonStatus('u1-l2', order, afterFirst)).toBe('available')
    expect(resolveLessonStatus('u1-l3', order, afterFirst)).toBe('locked')
  })
})
