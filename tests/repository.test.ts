import 'fake-indexeddb/auto'
import { beforeEach, describe, expect, it } from 'vitest'
import { LESSON_BY_ID } from '../src/content/index.ts'
import { completeLesson } from '../src/domain/progress.ts'
import { IndexedDbProgressRepository } from '../src/persistence/IndexedDbProgressRepository.ts'

describe('IndexedDB progress repository', () => {
  let repository: IndexedDbProgressRepository

  beforeEach(() => {
    repository = new IndexedDbProgressRepository(`sutrastep-test-${crypto.randomUUID()}`)
  })

  it('creates a default learner profile and persists lesson progress', async () => {
    const profile = await repository.getLearnerProfile()
    expect(profile.id).toBe('local')
    expect(profile.xp).toBe(0)

    await repository.saveLessonProgress({
      lessonId: 'u1-l1',
      status: 'completed',
      bestAccuracy: 0.8,
      timesCompleted: 1,
      lastCompletedAt: '2026-04-01T10:00:00.000Z',
      xpEarned: 18,
    })

    const stored = await repository.getLessonProgress('u1-l1')
    expect(stored?.bestAccuracy).toBe(0.8)
    expect(await repository.getAllLessonProgress()).toHaveLength(1)
  })

  it('indexes due SRS cards by nextReviewAt', async () => {
    const now = new Date('2026-04-01T10:00:00.000Z')
    await repository.saveSrsCards([
      {
        id: 'due',
        vocabId: 'due',
        easeFactor: 2.5,
        intervalDays: 0,
        repetitions: 0,
        nextReviewAt: '2026-04-01T09:00:00.000Z',
        lapses: 0,
        lastReviewedAt: null,
      },
      {
        id: 'later',
        vocabId: 'later',
        easeFactor: 2.5,
        intervalDays: 1,
        repetitions: 1,
        nextReviewAt: '2026-04-03T10:00:00.000Z',
        lapses: 0,
        lastReviewedAt: '2026-04-01T10:00:00.000Z',
      },
    ])

    const due = await repository.getDueSrsCards(now)
    expect(due.map((card) => card.id)).toEqual(['due'])
  })

  it('completes a lesson, awards XP, and seeds review cards once', async () => {
    const lesson = LESSON_BY_ID.get('u1-l1')
    expect(lesson).toBeDefined()
    if (!lesson) {
      return
    }

    const now = new Date('2026-04-01T10:00:00.000Z')
    const outcomes = lesson.exercises.map((exercise) => ({
      exerciseId: exercise.id,
      correct: true,
    }))

    const first = await completeLesson(repository, lesson, outcomes, now)
    expect(first.score.accuracy).toBe(1)
    expect(first.profile.xp).toBe(first.score.xp)
    expect(first.profile.streak).toBe(1)
    expect(first.seededCardIds).toEqual(lesson.vocabIds)

    const due = await repository.getDueSrsCards(now)
    expect(due).toHaveLength(lesson.vocabIds.length)

    const second = await completeLesson(repository, lesson, outcomes, now)
    expect(second.seededCardIds).toEqual([])
    expect(second.progress.timesCompleted).toBe(2)
    expect((await repository.getAllSrsCards()).length).toBe(lesson.vocabIds.length)
  })
})
