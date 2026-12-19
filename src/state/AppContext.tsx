import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import { createAudioProvider } from '../audio/WebAudioProvider.ts'
import type { AudioProvider } from '../audio/AudioProvider.ts'
import { ORDERED_LESSON_IDS } from '../content/index.ts'
import { applyDailyReset, resolveLessonStatus } from '../domain/progress.ts'
import { createProgressRepository } from '../persistence/createRepository.ts'
import type { ProgressRepository } from '../persistence/ProgressRepository.ts'
import type { LearnerProfile, LessonProgress, LessonStatus, SrsCard } from '../types.ts'

interface AppContextValue {
  ready: boolean
  error: string | null
  profile: LearnerProfile | null
  lessonProgress: LessonProgress[]
  cards: SrsCard[]
  dueCount: number
  repository: ProgressRepository
  audio: AudioProvider
  refresh: () => Promise<void>
  statusFor: (lessonId: string) => LessonStatus
}

const AppContext = createContext<AppContextValue | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const repository = useMemo(() => createProgressRepository(), [])
  const audio = useMemo(() => createAudioProvider(), [])
  const [ready, setReady] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [profile, setProfile] = useState<LearnerProfile | null>(null)
  const [lessonProgress, setLessonProgress] = useState<LessonProgress[]>([])
  const [cards, setCards] = useState<SrsCard[]>([])
  const [dueCount, setDueCount] = useState(0)

  const refresh = useCallback(async () => {
    const now = new Date()
    const [nextProfile, nextProgress, nextCards, due] = await Promise.all([
      repository.getLearnerProfile(),
      repository.getAllLessonProgress(),
      repository.getAllSrsCards(),
      repository.getDueSrsCards(now),
    ])
    setProfile(applyDailyReset(nextProfile, now))
    setLessonProgress(nextProgress)
    setCards(nextCards)
    setDueCount(due.length)
  }, [repository])

  useEffect(() => {
    let cancelled = false
    refresh()
      .then(() => {
        if (!cancelled) {
          setReady(true)
        }
      })
      .catch((cause: unknown) => {
        if (!cancelled) {
          setError(cause instanceof Error ? cause.message : 'Could not load progress.')
          setReady(true)
        }
      })
    return () => {
      cancelled = true
    }
  }, [refresh])

  const statusFor = useCallback(
    (lessonId: string) => {
      const progressById = new Map(lessonProgress.map((item) => [item.lessonId, item]))
      return resolveLessonStatus(lessonId, ORDERED_LESSON_IDS, progressById)
    },
    [lessonProgress],
  )

  const value = useMemo<AppContextValue>(
    () => ({
      ready,
      error,
      profile,
      lessonProgress,
      cards,
      dueCount,
      repository,
      audio,
      refresh,
      statusFor,
    }),
    [
      ready,
      error,
      profile,
      lessonProgress,
      cards,
      dueCount,
      repository,
      audio,
      refresh,
      statusFor,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useAppState(): AppContextValue {
  const value = useContext(AppContext)
  if (!value) {
    throw new Error('useAppState must be used within AppProvider')
  }
  return value
}
