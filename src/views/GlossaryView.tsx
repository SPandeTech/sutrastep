import { useMemo, useState } from 'react'
import { VOCAB } from '../content/index.ts'
import { useAppState } from '../state/AppContext.tsx'
import { HindiBridgeCallout } from '../components/HindiBridgeCallout.tsx'

export function GlossaryView() {
  const { audio, repository, refresh } = useAppState()
  const [query, setQuery] = useState('')
  const [openId, setOpenId] = useState<string | null>(null)
  const [fallbackId, setFallbackId] = useState<string | null>(null)

  const items = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) {
      return VOCAB
    }
    return VOCAB.filter((item) => {
      const haystack = [
        item.text.devanagari,
        item.text.english,
        item.text.iast ?? '',
        item.text.hindiBridge ?? '',
      ]
        .join(' ')
        .toLowerCase()
      return haystack.includes(needle)
    })
  }, [query])

  async function play(audioId: string, text: string) {
    const result = await audio.play({ audioId, text })
    setFallbackId(result.usedFallback ? audioId : null)
  }

  async function resetProgress() {
    const confirmed = window.confirm('Reset local XP, lessons, and review cards on this device?')
    if (!confirmed) {
      return
    }
    await repository.resetAll()
    await refresh()
  }

  return (
    <div className="mx-auto max-w-xl px-4 pb-6 pt-4">
      <h1 className="text-2xl font-extrabold">Glossary</h1>
      <p className="mt-1 text-sm text-muted">
        Search Sanskrit, English, IAST, or a Hindi bridge note.
      </p>
      <input
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Search नमस्ते, water, schwa…"
        className="mt-4 w-full rounded-2xl border border-line bg-card px-4 py-3 outline-none ring-saffron focus:ring-2"
      />
      <ul className="mt-4 space-y-3">
        {items.map((item) => {
          const open = openId === item.id
          return (
            <li key={item.id} className="rounded-3xl bg-card p-4 shadow-sm ring-1 ring-line">
              <div className="flex items-start justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setOpenId(open ? null : item.id)}
                  className="text-left"
                >
                  <p className="deva text-3xl font-semibold">{item.text.devanagari}</p>
                  <p className="text-sm font-bold">{item.text.english}</p>
                  {item.text.iast ? (
                    <p className="text-xs text-muted">{item.text.iast}</p>
                  ) : null}
                </button>
                <button
                  type="button"
                  onClick={() => void play(item.audioId, item.text.devanagari)}
                  className="rounded-full bg-chip px-3 py-2 text-sm font-extrabold text-terracotta"
                  aria-label={`Play ${item.text.devanagari}`}
                >
                  ▶
                </button>
              </div>
              {fallbackId === item.audioId ? (
                <p className="mt-2 text-xs text-muted">
                  Browser voice fallback — studio Sanskrit clips arrive in Stage 4.
                </p>
              ) : null}
              {open && item.text.hindiBridge ? (
                <div className="mt-3">
                  <HindiBridgeCallout text={item.text.hindiBridge} compact />
                </div>
              ) : null}
            </li>
          )
        })}
      </ul>
      {items.length === 0 ? (
        <p className="mt-8 text-center text-sm text-muted">No glossary matches for that search.</p>
      ) : null}
      <button
        type="button"
        onClick={() => void resetProgress()}
        className="mt-8 w-full rounded-2xl border border-line px-4 py-3 text-sm font-bold text-muted"
      >
        Reset local progress
      </button>
    </div>
  )
}
