import { openDB, type DBSchema, type IDBPDatabase } from 'idb'
import { applyDailyReset, createDefaultProfile } from '../domain/progress.ts'
import type { LearnerProfile, LessonProgress, SrsCard } from '../types.ts'
import type { ProgressRepository } from './ProgressRepository.ts'

interface SutraStepDb extends DBSchema {
  learner_profile: {
    key: string
    value: LearnerProfile
  }
  lesson_progress: {
    key: string
    value: LessonProgress
  }
  srs_cards: {
    key: string
    value: SrsCard
    indexes: {
      nextReviewAt: string
      vocabId: string
    }
  }
}

const DEFAULT_DB_NAME = 'sutrastep'
const DB_VERSION = 1

export class IndexedDbProgressRepository implements ProgressRepository {
  private readonly dbName: string
  private dbPromise: Promise<IDBPDatabase<SutraStepDb>> | null = null

  constructor(dbName = DEFAULT_DB_NAME) {
    this.dbName = dbName
  }

  private getDb(): Promise<IDBPDatabase<SutraStepDb>> {
    if (!this.dbPromise) {
      this.dbPromise = openDB<SutraStepDb>(this.dbName, DB_VERSION, {
        upgrade(database) {
          if (!database.objectStoreNames.contains('learner_profile')) {
            database.createObjectStore('learner_profile', { keyPath: 'id' })
          }
          if (!database.objectStoreNames.contains('lesson_progress')) {
            database.createObjectStore('lesson_progress', { keyPath: 'lessonId' })
          }
          if (!database.objectStoreNames.contains('srs_cards')) {
            const cards = database.createObjectStore('srs_cards', { keyPath: 'id' })
            cards.createIndex('nextReviewAt', 'nextReviewAt')
            cards.createIndex('vocabId', 'vocabId')
          }
        },
      })
    }

    return this.dbPromise
  }

  async getLearnerProfile(): Promise<LearnerProfile> {
    const db = await this.getDb()
    const existing = await db.get('learner_profile', 'local')
    const now = new Date()

    if (!existing) {
      const created = createDefaultProfile(now)
      await db.put('learner_profile', created)
      return created
    }

    const reset = applyDailyReset(existing, now)
    if (reset !== existing) {
      await db.put('learner_profile', reset)
    }
    return reset
  }

  async saveLearnerProfile(profile: LearnerProfile): Promise<void> {
    const db = await this.getDb()
    await db.put('learner_profile', profile)
  }

  async getLessonProgress(lessonId: string): Promise<LessonProgress | null> {
    const db = await this.getDb()
    return (await db.get('lesson_progress', lessonId)) ?? null
  }

  async getAllLessonProgress(): Promise<LessonProgress[]> {
    const db = await this.getDb()
    return db.getAll('lesson_progress')
  }

  async saveLessonProgress(progress: LessonProgress): Promise<void> {
    const db = await this.getDb()
    await db.put('lesson_progress', progress)
  }

  async getSrsCard(id: string): Promise<SrsCard | null> {
    const db = await this.getDb()
    return (await db.get('srs_cards', id)) ?? null
  }

  async getAllSrsCards(): Promise<SrsCard[]> {
    const db = await this.getDb()
    return db.getAll('srs_cards')
  }

  async getDueSrsCards(now: Date): Promise<SrsCard[]> {
    const db = await this.getDb()
    const range = IDBKeyRange.upperBound(now.toISOString())
    const due = await db.getAllFromIndex('srs_cards', 'nextReviewAt', range)
    return due.sort((left, right) => left.nextReviewAt.localeCompare(right.nextReviewAt))
  }

  async saveSrsCard(card: SrsCard): Promise<void> {
    const db = await this.getDb()
    await db.put('srs_cards', card)
  }

  async saveSrsCards(cards: SrsCard[]): Promise<void> {
    const db = await this.getDb()
    const tx = db.transaction('srs_cards', 'readwrite')
    await Promise.all([...cards.map((card) => tx.store.put(card)), tx.done])
  }

  async resetAll(): Promise<void> {
    const db = await this.getDb()
    const tx = db.transaction(
      ['learner_profile', 'lesson_progress', 'srs_cards'],
      'readwrite',
    )
    await Promise.all([
      tx.objectStore('learner_profile').clear(),
      tx.objectStore('lesson_progress').clear(),
      tx.objectStore('srs_cards').clear(),
      tx.done,
    ])
  }
}
