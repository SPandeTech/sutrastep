export interface SanskritText {
  devanagari: string
  iast?: string
  hindiBridge?: string
  english: string
}

export type ExerciseType =
  | 'multiple_choice'
  | 'pair_match'
  | 'tile_build'
  | 'listen_select'

export interface VocabItem {
  id: string
  audioId: string
  text: SanskritText
  unitId: string
  lessonId: string
}

export interface ChoiceOption {
  id: string
  label: string
  sanskrit?: SanskritText
}

export interface MultipleChoiceExercise {
  id: string
  type: 'multiple_choice'
  prompt: string
  promptSanskrit?: SanskritText
  passage?: SanskritText[]
  options: ChoiceOption[]
  correctOptionId: string
  hindiBridgeTip: string
  audioId?: string
}

export interface PairMatchExercise {
  id: string
  type: 'pair_match'
  prompt: string
  pairs: Array<{
    id: string
    left: SanskritText
    right: string
  }>
  hindiBridgeTip: string
}

export interface TileBuildExercise {
  id: string
  type: 'tile_build'
  prompt: string
  tiles: string[]
  answer: string[]
  answerText: SanskritText
  hindiBridgeTip: string
  audioId?: string
}

export interface ListenSelectExercise {
  id: string
  type: 'listen_select'
  prompt: string
  audioId: string
  spoken: SanskritText
  options: Array<{
    id: string
    sanskrit: SanskritText
  }>
  correctOptionId: string
  hindiBridgeTip: string
}

export type Exercise =
  | MultipleChoiceExercise
  | PairMatchExercise
  | TileBuildExercise
  | ListenSelectExercise

export interface Lesson {
  id: string
  unitId: string
  title: string
  subtitle: string
  vocabIds: string[]
  exercises: Exercise[]
}

export interface Unit {
  id: string
  title: string
  description: string
  lessonIds: string[]
}

export interface LearnerProfile {
  id: string
  xp: number
  dailyXpGoal: number
  dailyXpEarned: number
  dailyXpDate: string
  streak: number
  lastStudyDate: string | null
  createdAt: string
  updatedAt: string
}

export type LessonStatus = 'locked' | 'available' | 'completed'

export interface LessonProgress {
  lessonId: string
  status: LessonStatus
  bestAccuracy: number
  timesCompleted: number
  lastCompletedAt: string | null
  xpEarned: number
}

export interface SrsCard {
  id: string
  vocabId: string
  easeFactor: number
  intervalDays: number
  repetitions: number
  nextReviewAt: string
  lapses: number
  lastReviewedAt: string | null
}

export type ReviewRating = 'again' | 'hard' | 'good' | 'easy'

export interface ExerciseOutcome {
  exerciseId: string
  correct: boolean
}

export interface LessonScore {
  correct: number
  total: number
  accuracy: number
  xp: number
}

export type ExerciseAnswer =
  | { type: 'multiple_choice'; optionId: string }
  | { type: 'listen_select'; optionId: string }
  | { type: 'tile_build'; tiles: string[] }
  | { type: 'pair_match'; completed: boolean; mismatches: number }
