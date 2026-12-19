import { LESSON_BY_ID, UNITS } from '../content/index.ts'
import { useAppState } from '../state/AppContext.tsx'

export function LearnView({
  onStartLesson,
  onOpenReview,
}: {
  onStartLesson: (lessonId: string) => void
  onOpenReview: () => void
}) {
  const { profile, dueCount, statusFor } = useAppState()
  const dailyGoal = profile?.dailyXpGoal ?? 30
  const dailyEarned = profile?.dailyXpEarned ?? 0
  const goalPercent = Math.min(100, Math.round((dailyEarned / dailyGoal) * 100))

  return (
    <div className="mx-auto max-w-xl px-4 pb-6 pt-4">
      <header className="rounded-[28px] bg-card p-4 shadow-sm ring-1 ring-line">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-terracotta">
              SutraStep
            </p>
            <h1 className="mt-1 text-2xl font-extrabold">Sanskrit, one step at a time</h1>
          </div>
          <div className="deva rounded-2xl bg-chip px-3 py-2 text-2xl font-bold text-terracotta">
            सू
          </div>
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2 text-center">
          <Stat label="XP" value={String(profile?.xp ?? 0)} />
          <Stat label="Streak" value={`${profile?.streak ?? 0}d`} />
          <Stat label="Due" value={String(dueCount)} />
        </div>
        <div className="mt-4">
          <div className="mb-1 flex justify-between text-xs font-bold text-muted">
            <span>Daily goal</span>
            <span>
              {dailyEarned}/{dailyGoal} XP
            </span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-chip">
            <div
              className="h-full rounded-full bg-saffron transition-all"
              style={{ width: `${goalPercent}%` }}
            />
          </div>
        </div>
      </header>

      {dueCount > 0 ? (
        <button
          type="button"
          onClick={onOpenReview}
          className="mt-4 flex w-full items-center justify-between rounded-2xl bg-terracotta px-4 py-3 text-left text-white"
        >
          <span>
            <span className="block text-sm font-extrabold">{dueCount} reviews due</span>
            <span className="text-xs text-white/80">Keep the words warm with a short SM-2 session.</span>
          </span>
          <span className="text-lg">→</span>
        </button>
      ) : null}

      <div className="mt-6 space-y-8">
        {UNITS.map((unit, unitIndex) => (
          <section key={unit.id}>
            <div className="mb-4 rounded-3xl bg-deep px-4 py-4 text-white">
              <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-gold">
                Unit {unitIndex + 1}
              </p>
              <h2 className="mt-1 text-xl font-extrabold">{unit.title}</h2>
              <p className="mt-1 text-sm text-white/80">{unit.description}</p>
            </div>
            <ol className="relative mx-auto flex max-w-xs flex-col items-center gap-6">
              <span className="absolute top-4 bottom-4 w-1 rounded-full bg-line" />
              {unit.lessonIds.map((lessonId, lessonIndex) => {
                const lesson = LESSON_BY_ID.get(lessonId)
                const status = statusFor(lessonId)
                if (!lesson) {
                  return null
                }
                const offset = lessonIndex % 2 === 0 ? '-translate-x-8' : 'translate-x-8'
                return (
                  <li key={lessonId} className={`relative z-10 ${offset}`}>
                    <button
                      type="button"
                      onClick={() => {
                        if (status !== 'locked') {
                          onStartLesson(lessonId)
                        }
                      }}
                      className={`flex h-20 w-20 items-center justify-center rounded-full text-lg font-extrabold shadow-md ring-4 ${
                        status === 'completed'
                          ? 'bg-leaf text-white ring-leaf-soft'
                          : status === 'available'
                            ? 'bg-saffron text-white ring-chip'
                            : 'bg-card text-muted ring-line'
                      }`}
                      aria-label={`${lesson.title}, ${status}`}
                    >
                      {status === 'completed' ? '✓' : status === 'locked' ? '🔒' : lessonIndex + 1}
                    </button>
                    <div className="mt-2 w-36 text-center">
                      <p className="text-sm font-extrabold">{lesson.title}</p>
                      <p className="deva text-xs text-muted">{lesson.subtitle}</p>
                    </div>
                  </li>
                )
              })}
            </ol>
          </section>
        ))}
      </div>
    </div>
  )
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl bg-chip px-2 py-2">
      <p className="text-lg font-extrabold">{value}</p>
      <p className="text-[11px] font-bold uppercase tracking-wide text-muted">{label}</p>
    </div>
  )
}
