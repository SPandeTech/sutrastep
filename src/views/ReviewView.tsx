import { useCallback, useEffect, useState } from 'react'
import { VOCAB_BY_ID } from '../content/index.ts'
import { recordStudyActivity } from '../domain/progress.ts'
import { scoreReviewRating } from '../domain/scoring.ts'
import { scheduleReview } from '../domain/sm2.ts'
import { useAppState } from '../state/AppContext.tsx'
import { AudioControls } from '../components/AudioControls.tsx'
import { HindiBridgeCallout } from '../components/HindiBridgeCallout.tsx'
import type { ReviewRating, SrsCard } from '../types.ts'

const RATINGS: Array<{ id: ReviewRating; label: string; className: string }> = [
  { id: 'again', label: 'Again', className: 'bg-rose text-white' },
  { id: 'hard', label: 'Hard', className: 'bg-gold text-ink' },
  { id: 'good', label: 'Good', className: 'bg-leaf text-white' },
  { id: 'easy', label: 'Easy', className: 'bg-terracotta text-white' },
]

export function ReviewView() {
  const { repository, audio, cards, refresh } = useAppState()
  const [queue, setQueue] = useState<SrsCard[]>([])
  const [practiceAhead, setPracticeAhead] = useState(false)
  const [revealed, setRevealed] = useState(false)
  const [index, setIndex] = useState(0)
  const [sessionDone, setSessionDone] = useState(false)
  const [reloadToken, setReloadToken] = useState(0)
  const [hasCards, setHasCards] = useState(cards.length > 0)
  const [dueCount, setDueCount] = useState(0)
  const [queueReady, setQueueReady] = useState(false)

  const loadQueue = useCallback(async () => {
    const now = new Date()
    const [all, due] = await Promise.all([
      repository.getAllSrsCards(),
      repository.getDueSrsCards(now),
    ])
    setHasCards(all.length > 0)
    setDueCount(due.length)
    setQueue(practiceAhead ? all : due)
    setIndex(0)
    setRevealed(false)
    setSessionDone(false)
    setQueueReady(true)
  }, [practiceAhead, repository])

  useEffect(() => {
    void loadQueue()
  }, [loadQueue, reloadToken])

  const current = queue[index]
  const vocab = current ? VOCAB_BY_ID.get(current.vocabId) : undefined

  async function rate(rating: ReviewRating) {
    if (!current) {
      return
    }
    const now = new Date()
    const updated = scheduleReview(current, rating, now)
    await repository.saveSrsCard(updated)
    const profile = recordStudyActivity(
      await repository.getLearnerProfile(),
      scoreReviewRating(rating),
      now,
    )
    await repository.saveLearnerProfile(profile)
    await refresh()

    if (index + 1 >= queue.length) {
      setSessionDone(true)
    } else {
      setIndex(index + 1)
      setRevealed(false)
    }
  }

  if (!queueReady) {
    return (
      <div className="mx-auto max-w-xl px-4 pt-10 text-center text-muted">
        Loading review queue…
      </div>
    )
  }

  if (!hasCards) {
    return (
      <EmptyReview
        title="No review cards yet"
        body="Finish a lesson and its vocabulary will land here for spaced repetition."
      />
    )
  }

  if (!practiceAhead && dueCount === 0 && !sessionDone && queue.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 pt-10 text-center">
        <h1 className="text-2xl font-extrabold">You are caught up</h1>
        <p className="mt-2 text-muted">No cards are due right now. You can still practice ahead.</p>
        <button
          type="button"
          onClick={() => setPracticeAhead(true)}
          className="mt-6 rounded-2xl bg-terracotta px-5 py-3 font-extrabold text-white"
        >
          Practice ahead
        </button>
      </div>
    )
  }

  if (sessionDone || !current || !vocab) {
    return (
      <div className="mx-auto max-w-xl px-4 pt-10 text-center">
        <h1 className="text-2xl font-extrabold">Review complete</h1>
        <p className="mt-2 text-muted">Your ratings updated the SM-2 schedule on this device.</p>
        <button
          type="button"
          onClick={() => {
            setPracticeAhead(false)
            setReloadToken((value) => value + 1)
          }}
          className="mt-6 rounded-2xl bg-terracotta px-5 py-3 font-extrabold text-white"
        >
          Back to queue
        </button>
      </div>
    )
  }

  return (
    <div className="mx-auto flex min-h-[70vh] max-w-xl flex-col px-4 pb-6 pt-4">
      <div className="flex items-center justify-between text-sm font-bold text-muted">
        <span>
          Card {index + 1} of {queue.length}
        </span>
        <span>{practiceAhead ? 'Practice ahead' : 'Due now'}</span>
      </div>
      <div className="mt-4 flex flex-1 flex-col items-center rounded-[32px] bg-card px-5 py-8 text-center shadow-sm ring-1 ring-line">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-terracotta">
          Recall the meaning
        </p>
        <p className="deva mt-6 text-5xl font-semibold">{vocab.text.devanagari}</p>
        {vocab.text.iast ? <p className="mt-2 text-muted">{vocab.text.iast}</p> : null}
        <div className="mt-6">
          <AudioControls audio={audio} audioId={vocab.audioId} text={vocab.text.devanagari} />
        </div>
        {revealed ? (
          <div className="mt-6 w-full space-y-3 text-left">
            <p className="text-center text-2xl font-extrabold">{vocab.text.english}</p>
            {vocab.text.hindiBridge ? <HindiBridgeCallout text={vocab.text.hindiBridge} /> : null}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setRevealed(true)}
            className="mt-8 rounded-2xl bg-chip px-5 py-3 font-extrabold text-terracotta"
          >
            Show meaning
          </button>
        )}
      </div>
      {revealed ? (
        <div className="mt-4 grid grid-cols-4 gap-2">
          {RATINGS.map((rating) => (
            <button
              key={rating.id}
              type="button"
              onClick={() => void rate(rating.id)}
              className={`rounded-2xl px-2 py-3 text-sm font-extrabold ${rating.className}`}
            >
              {rating.label}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  )
}

function EmptyReview({ title, body }: { title: string; body: string }) {
  return (
    <div className="mx-auto max-w-xl px-4 pt-10 text-center">
      <h1 className="text-2xl font-extrabold">{title}</h1>
      <p className="mt-2 text-muted">{body}</p>
    </div>
  )
}
