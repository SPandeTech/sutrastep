import { IndexedDbProgressRepository } from './IndexedDbProgressRepository.ts'
import type { ProgressRepository } from './ProgressRepository.ts'

let singleton: ProgressRepository | null = null

export function createProgressRepository(): ProgressRepository {
  if (!singleton) {
    singleton = new IndexedDbProgressRepository()
  }
  return singleton
}
