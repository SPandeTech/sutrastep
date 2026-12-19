import { addDays, localDateKey } from '../lib/dates.ts'
import type {
  LearnerProfile,
  Lesson,
  LessonProgress,
  LessonScore,
  LessonStatus,
} from '../types.ts'
import type { ProgressRepository } from '../persistence/ProgressRepository.ts'
import { createNewCard } from './sm2.ts'
import { scoreLessonOutcomes } from './scoring.ts'
import type { ExerciseOutcome } from '../types.ts'

export const DEFAULT_PROFILE_ID = 'local'
export const DEFAULT_DAILY_XP_GOAL = 30

export function createDefaultProfile(now: Date): LearnerProfile {
  const timestamp = now.toISOString()
  return {
    id: DEFAULT_PROFILE_ID,
    xp: 0,
    dailyXpGoal: DEFAULT_DAILY_XP_GOAL,
    dailyXpEarned: 0,
    dailyXpDate: localDateKey(now),
    streak: 0,
    lastStudyDate: null,
    createdAt: timestamp,
    updatedAt: timestamp,
  }
}

export function applyDailyReset(profile: LearnerProfile, now: Date): LearnerProfile {
  const today = localDateKey(now)
  if (profile.dailyXpDate === today) {
    return profile
  }

  return {
    ...profile,
    dailyXpDate: today,
    dailyXpEarned: 0,
    updatedAt: now.toISOString(),
  }
}

export function recordStudyActivity(
  profile: LearnerProfile,
  xpGained: number,
  now: Date,
): LearnerProfile {
  const today = localDateKey(now)
  const reset = applyDailyReset(profile, now)
  const yesterday = localDateKey(addDays(now, -1))

  let streak = reset.streak
  if (reset.lastStudyDate === today) {
    streak = reset.streak === 0 ? 1 : reset.streak
  } else if (reset.lastStudyDate === yesterday) {
    streak = reset.streak + 1
  } else {
    streak = 1
  }

  return {
    ...reset,
    xp: reset.xp + xpGained,
    dailyXpEarned: reset.dailyXpEarned + xpGained,
    streak,
    lastStudyDate: today,
    updatedAt: now.toISOString(),
  }
}

export function resolveLessonStatus(
  lessonId: string,
  orderedLessonIds: string[],
  progressById: Map<string, LessonProgress>,
): LessonStatus {
  const progress = progressById.get(lessonId)
  if (progress && progress.timesCompleted > 0) {
    return 'completed'
  }

  const index = orderedLessonIds.indexOf(lessonId)
  if (index <= 0) {
    return 'available'
  }

  const previousId = orderedLessonIds[index - 1]
  const previous = previousId ? progressById.get(previousId) : undefined
  if (previous && previous.timesCompleted > 0) {
    return 'available'
  }

  return 'locked'
}

export interface LessonCompletionResult {
  score: LessonScore
  profile: LearnerProfile
  progress: LessonProgress
  seededCardIds: string[]
}

export async function completeLesson(
  repository: ProgressRepository,
  lesson: Lesson,
  outcomes: ExerciseOutcome[],
  now: Date,
): Promise<LessonCompletionResult> {
  const score = scoreLessonOutcomes(outcomes)
  const currentProfile = applyDailyReset(await repository.getLearnerProfile(), now)
  const profile = recordStudyActivity(currentProfile, score.xp, now)
  await repository.saveLearnerProfile(profile)

  const existing = await repository.getLessonProgress(lesson.id)
  const progress: LessonProgress = {
    lessonId: lesson.id,
    status: 'completed',
    bestAccuracy: Math.max(existing?.bestAccuracy ?? 0, score.accuracy),
    timesCompleted: (existing?.timesCompleted ?? 0) + 1,
    lastCompletedAt: now.toISOString(),
    xpEarned: (existing?.xpEarned ?? 0) + score.xp,
  }
  await repository.saveLessonProgress(progress)

  const seededCardIds: string[] = []
  for (const vocabId of lesson.vocabIds) {
    const existingCard = await repository.getSrsCard(vocabId)
    if (!existingCard) {
      await repository.saveSrsCard(createNewCard(vocabId, now))
      seededCardIds.push(vocabId)
    }
  }

  return { score, profile, progress, seededCardIds }
}
