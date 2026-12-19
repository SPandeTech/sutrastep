import type { Exercise, ExerciseAnswer, ExerciseOutcome, LessonScore } from '../types.ts'

export function arraysEqual(left: string[], right: string[]): boolean {
  return left.length === right.length && left.every((value, index) => value === right[index])
}

export function gradeExercise(exercise: Exercise, answer: ExerciseAnswer): boolean {
  switch (exercise.type) {
    case 'multiple_choice':
      return answer.type === 'multiple_choice' && answer.optionId === exercise.correctOptionId
    case 'listen_select':
      return answer.type === 'listen_select' && answer.optionId === exercise.correctOptionId
    case 'tile_build':
      return answer.type === 'tile_build' && arraysEqual(answer.tiles, exercise.answer)
    case 'pair_match':
      return (
        answer.type === 'pair_match' && answer.completed && answer.mismatches === 0
      )
  }
}

export function scoreLessonOutcomes(outcomes: ExerciseOutcome[]): LessonScore {
  const total = outcomes.length
  const correct = outcomes.filter((outcome) => outcome.correct).length
  const accuracy = total === 0 ? 0 : correct / total
  const completionXp = total === 0 ? 0 : 10
  const accuracyXp = Math.round(accuracy * 10)
  const perfectBonus = total > 0 && correct === total ? 5 : 0

  return {
    correct,
    total,
    accuracy,
    xp: completionXp + accuracyXp + perfectBonus,
  }
}

export function scoreReviewRating(rating: 'again' | 'hard' | 'good' | 'easy'): number {
  if (rating === 'good' || rating === 'easy') {
    return 2
  }
  if (rating === 'hard') {
    return 1
  }
  return 0
}
