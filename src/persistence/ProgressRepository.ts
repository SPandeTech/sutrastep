import type { LearnerProfile, LessonProgress, SrsCard } from '../types.ts'

export interface ProgressRepository {
  getLearnerProfile(): Promise<LearnerProfile>
  saveLearnerProfile(profile: LearnerProfile): Promise<void>
  getLessonProgress(lessonId: string): Promise<LessonProgress | null>
  getAllLessonProgress(): Promise<LessonProgress[]>
  saveLessonProgress(progress: LessonProgress): Promise<void>
  getSrsCard(id: string): Promise<SrsCard | null>
  getAllSrsCards(): Promise<SrsCard[]>
  getDueSrsCards(now: Date): Promise<SrsCard[]>
  saveSrsCard(card: SrsCard): Promise<void>
  saveSrsCards(cards: SrsCard[]): Promise<void>
  resetAll(): Promise<void>
}
