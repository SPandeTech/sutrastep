import { useMemo, useState } from 'react'
import { LESSON_BY_ID } from '../content/index.ts'
import { completeLesson } from '../domain/progress.ts'
import { gradeExercise } from '../domain/scoring.ts'
import { shuffle } from '../lib/shuffle.ts'
import { useAppState } from '../state/AppContext.tsx'
import { AudioControls } from '../components/AudioControls.tsx'
import { HindiBridgeCallout } from '../components/HindiBridgeCallout.tsx'
import type {
  Exercise,
  ExerciseAnswer,
  ExerciseOutcome,
  LessonScore,
  PairMatchExercise,
  TileBuildExercise,
} from '../types.ts'

export function LessonPlayer({
  lessonId,
  onClose,
}: {
  lessonId: string
  onClose: () => void
}) {
  const lesson = LESSON_BY_ID.get(lessonId)
  const { repository, refresh } = useAppState()
  const [index, setIndex] = useState(0)
  const [outcomes, setOutcomes] = useState<ExerciseOutcome[]>([])
  const [answer, setAnswer] = useState<ExerciseAnswer | null>(null)
  const [feedback, setFeedback] = useState<boolean | null>(null)
  const [summary, setSummary] = useState<LessonScore | null>(null)
  const [saving, setSaving] = useState(false)

  if (!lesson) {
    return null
  }

  const exercise = lesson.exercises[index]
  const progress = ((index + (feedback !== null ? 1 : 0)) / lesson.exercises.length) * 100

  async function finish(nextOutcomes: ExerciseOutcome[]) {
    setSaving(true)
    try {
      const result = await completeLesson(repository, lesson!, nextOutcomes, new Date())
      await refresh()
      setSummary(result.score)
    } finally {
      setSaving(false)
    }
  }

  function check() {
    if (!exercise || !answer || feedback !== null) {
      return
    }
    const correct = gradeExercise(exercise, answer)
    setFeedback(correct)
    setOutcomes((current) => [...current, { exerciseId: exercise.id, correct }])
  }

  async function continueNext() {
    if (!lesson) {
      return
    }
    if (index + 1 >= lesson.exercises.length) {
      await finish(outcomes)
      return
    }
    setIndex(index + 1)
    setAnswer(null)
    setFeedback(null)
  }

  if (summary) {
    return (
      <div className="fixed inset-0 z-30 overflow-y-auto bg-canvas px-4 py-8">
        <div className="mx-auto max-w-xl rounded-[32px] bg-card p-6 text-center shadow-sm ring-1 ring-line">
          <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-terracotta">
            Lesson complete
          </p>
          <h1 className="mt-2 text-3xl font-extrabold">{lesson.title}</h1>
          <p className="mt-4 text-5xl font-extrabold text-saffron">+{summary.xp} XP</p>
          <p className="mt-3 text-muted">
            {summary.correct}/{summary.total} correct · {Math.round(summary.accuracy * 100)}% accuracy
          </p>
          <p className="mt-2 text-sm text-muted">
            Vocabulary from this lesson is now in your review queue.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-8 w-full rounded-2xl bg-terracotta py-3 font-extrabold text-white"
          >
            Back to path
          </button>
        </div>
      </div>
    )
  }

  if (!exercise) {
    return null
  }

  return (
    <div className="fixed inset-0 z-30 flex flex-col bg-canvas">
      <div className="mx-auto flex w-full max-w-xl items-center gap-3 px-4 py-3">
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-card px-3 py-2 text-sm font-extrabold text-muted ring-1 ring-line"
        >
          Close
        </button>
        <div className="h-3 flex-1 overflow-hidden rounded-full bg-chip">
          <div className="h-full rounded-full bg-saffron" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <div className="mx-auto w-full max-w-xl flex-1 overflow-y-auto px-4 pb-40">
        <p className="text-xs font-extrabold uppercase tracking-[0.16em] text-muted">
          {exercise.type.replace('_', ' ')}
        </p>
        <ExerciseBody
          key={exercise.id}
          exercise={exercise}
          locked={feedback !== null}
          onChange={setAnswer}
        />
      </div>

      {feedback !== null ? (
        <div
          className={`fixed inset-x-0 bottom-0 z-40 border-t px-4 py-4 ${
            feedback ? 'border-leaf/30 bg-leaf-soft' : 'border-rose/30 bg-rose-soft'
          }`}
        >
          <div className="mx-auto max-w-xl">
            <p className={`text-lg font-extrabold ${feedback ? 'text-leaf' : 'text-rose'}`}>
              {feedback ? 'Correct' : 'Not quite'}
            </p>
            <div className="mt-3">
              <HindiBridgeCallout text={exercise.hindiBridgeTip} compact />
            </div>
            <button
              type="button"
              onClick={() => void continueNext()}
              disabled={saving}
              className="mt-3 w-full rounded-2xl bg-terracotta py-3 font-extrabold text-white disabled:opacity-60"
            >
              {saving ? 'Saving…' : 'Continue'}
            </button>
          </div>
        </div>
      ) : (
        <div className="fixed inset-x-0 bottom-0 border-t border-line bg-card px-4 py-4">
          <div className="mx-auto max-w-xl">
            <button
              type="button"
              onClick={check}
              disabled={!answer}
              className="w-full rounded-2xl bg-terracotta py-3 font-extrabold text-white disabled:bg-line disabled:text-muted"
            >
              Check
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function ExerciseBody({
  exercise,
  locked,
  onChange,
}: {
  exercise: Exercise
  locked: boolean
  onChange: (answer: ExerciseAnswer | null) => void
}) {
  switch (exercise.type) {
    case 'multiple_choice':
      return <MultipleChoice exercise={exercise} locked={locked} onChange={onChange} />
    case 'listen_select':
      return <ListenSelect exercise={exercise} locked={locked} onChange={onChange} />
    case 'tile_build':
      return <TileBuild exercise={exercise} locked={locked} onChange={onChange} />
    case 'pair_match':
      return <PairMatch exercise={exercise} locked={locked} onChange={onChange} />
  }
}

function MultipleChoice({
  exercise,
  locked,
  onChange,
}: {
  exercise: Extract<Exercise, { type: 'multiple_choice' }>
  locked: boolean
  onChange: (answer: ExerciseAnswer | null) => void
}) {
  const { audio } = useAppState()
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className="mt-3">
      <h2 className="text-2xl font-extrabold">{exercise.prompt}</h2>
      {exercise.passage ? (
        <div className="mt-4 space-y-2 rounded-3xl bg-card p-4 ring-1 ring-line">
          {exercise.passage.map((line) => (
            <p key={line.devanagari} className="deva text-xl">
              {line.devanagari}
            </p>
          ))}
        </div>
      ) : null}
      {exercise.promptSanskrit ? (
        <p className="deva mt-4 text-4xl font-semibold">{exercise.promptSanskrit.devanagari}</p>
      ) : null}
      {exercise.audioId && exercise.promptSanskrit ? (
        <div className="mt-4">
          <AudioControls
            audio={audio}
            audioId={exercise.audioId}
            text={exercise.promptSanskrit.devanagari}
          />
        </div>
      ) : null}
      <div className="mt-5 grid gap-3">
        {exercise.options.map((option) => (
          <button
            key={option.id}
            type="button"
            disabled={locked}
            onClick={() => {
              setSelected(option.id)
              onChange({ type: 'multiple_choice', optionId: option.id })
            }}
            className={`rounded-2xl border px-4 py-3 text-left font-bold ${
              selected === option.id
                ? 'border-terracotta bg-chip'
                : 'border-line bg-card'
            }`}
          >
            {option.sanskrit ? (
              <span className="deva block text-2xl">{option.sanskrit.devanagari}</span>
            ) : null}
            <span className={option.sanskrit ? 'text-sm text-muted' : ''}>{option.label}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function ListenSelect({
  exercise,
  locked,
  onChange,
}: {
  exercise: Extract<Exercise, { type: 'listen_select' }>
  locked: boolean
  onChange: (answer: ExerciseAnswer | null) => void
}) {
  const { audio } = useAppState()
  const [selected, setSelected] = useState<string | null>(null)

  return (
    <div className="mt-3">
      <h2 className="text-2xl font-extrabold">{exercise.prompt}</h2>
      <div className="mt-6">
        <AudioControls
          audio={audio}
          audioId={exercise.audioId}
          text={exercise.spoken.devanagari}
        />
      </div>
      <div className="mt-6 grid gap-3">
        {exercise.options.map((option) => (
          <button
            key={option.id}
            type="button"
            disabled={locked}
            onClick={() => {
              setSelected(option.id)
              onChange({ type: 'listen_select', optionId: option.id })
            }}
            className={`rounded-2xl border px-4 py-4 text-left ${
              selected === option.id
                ? 'border-terracotta bg-chip'
                : 'border-line bg-card'
            }`}
          >
            <span className="deva text-3xl">{option.sanskrit.devanagari}</span>
          </button>
        ))}
      </div>
    </div>
  )
}

function TileBuild({
  exercise,
  locked,
  onChange,
}: {
  exercise: TileBuildExercise
  locked: boolean
  onChange: (answer: ExerciseAnswer | null) => void
}) {
  const bank = useMemo(
    () => shuffle(exercise.tiles.map((label, index) => ({ id: `${label}-${index}`, label }))),
    [exercise],
  )
  const [chosen, setChosen] = useState<Array<{ id: string; label: string }>>([])

  function sync(next: Array<{ id: string; label: string }>) {
    setChosen(next)
    onChange(
      next.length === exercise.answer.length
        ? { type: 'tile_build', tiles: next.map((tile) => tile.label) }
        : null,
    )
  }

  return (
    <div className="mt-3">
      <h2 className="text-2xl font-extrabold">{exercise.prompt}</h2>
      <div className="mt-5 min-h-20 rounded-3xl border border-dashed border-line bg-card p-3">
        <div className="flex flex-wrap gap-2">
          {chosen.map((tile) => (
            <button
              key={tile.id}
              type="button"
              disabled={locked}
              onClick={() => sync(chosen.filter((item) => item.id !== tile.id))}
              className="deva rounded-2xl bg-chip px-3 py-2 text-2xl font-semibold"
            >
              {tile.label}
            </button>
          ))}
        </div>
      </div>
      <div className="mt-5 flex flex-wrap gap-2">
        {bank
          .filter((tile) => !chosen.some((item) => item.id === tile.id))
          .map((tile) => (
            <button
              key={tile.id}
              type="button"
              disabled={locked}
              onClick={() => sync([...chosen, tile])}
              className="deva rounded-2xl bg-card px-3 py-2 text-2xl font-semibold ring-1 ring-line"
            >
              {tile.label}
            </button>
          ))}
      </div>
    </div>
  )
}

function PairMatch({
  exercise,
  locked,
  onChange,
}: {
  exercise: PairMatchExercise
  locked: boolean
  onChange: (answer: ExerciseAnswer | null) => void
}) {
  const right = useMemo(() => shuffle(exercise.pairs), [exercise])
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null)
  const [matched, setMatched] = useState<string[]>([])
  const [mismatches, setMismatches] = useState(0)
  const [flash, setFlash] = useState<string | null>(null)

  function chooseRight(pairId: string) {
    if (!selectedLeft || locked || matched.includes(pairId)) {
      return
    }
    if (selectedLeft === pairId) {
      const nextMatched = [...matched, pairId]
      setMatched(nextMatched)
      setSelectedLeft(null)
      if (nextMatched.length === exercise.pairs.length) {
        onChange({ type: 'pair_match', completed: true, mismatches })
      }
      return
    }

    const nextMismatches = mismatches + 1
    setMismatches(nextMismatches)
    setFlash(pairId)
    window.setTimeout(() => setFlash(null), 400)
    setSelectedLeft(null)
  }

  return (
    <div className="mt-3">
      <h2 className="text-2xl font-extrabold">{exercise.prompt}</h2>
      <p className="mt-2 text-sm text-muted">Tap a Sanskrit card, then its match.</p>
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="space-y-3">
          {exercise.pairs.map((pair) => {
            const done = matched.includes(pair.id)
            return (
              <button
                key={pair.id}
                type="button"
                disabled={locked || done}
                onClick={() => setSelectedLeft(pair.id)}
                className={`deva w-full rounded-2xl px-3 py-3 text-xl font-semibold ring-1 ${
                  done
                    ? 'bg-leaf-soft text-leaf ring-leaf/30'
                    : selectedLeft === pair.id
                      ? 'bg-chip ring-terracotta'
                      : 'bg-card ring-line'
                }`}
              >
                {pair.left.devanagari}
              </button>
            )
          })}
        </div>
        <div className="space-y-3">
          {right.map((pair) => {
            const done = matched.includes(pair.id)
            return (
              <button
                key={pair.id}
                type="button"
                disabled={locked || done}
                onClick={() => chooseRight(pair.id)}
                className={`w-full rounded-2xl px-3 py-3 text-sm font-bold ring-1 ${
                  done
                    ? 'bg-leaf-soft text-leaf ring-leaf/30'
                    : flash === pair.id
                      ? 'bg-rose-soft ring-rose'
                      : 'bg-card ring-line'
                }`}
              >
                {pair.right}
              </button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
