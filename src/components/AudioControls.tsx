import { useEffect, useState } from 'react'
import type { AudioProvider, PlaybackResult } from '../audio/AudioProvider.ts'

export function AudioControls({
  audio,
  audioId,
  text,
  onPlayed,
}: {
  audio: AudioProvider
  audioId: string
  text: string
  onPlayed?: (result: PlaybackResult) => void
}) {
  const [busy, setBusy] = useState(false)
  const [fallback, setFallback] = useState(false)
  const [slow, setSlow] = useState(audio.isSlowMode())

  useEffect(() => {
    setFallback(false)
    setBusy(false)
  }, [audioId, text])

  async function play(rate?: number) {
    setBusy(true)
    try {
      const result = await audio.play({ audioId, text, rate })
      setFallback(result.usedFallback)
      onPlayed?.(result)
    } finally {
      setBusy(false)
    }
  }

  function toggleSlow() {
    const next = !slow
    setSlow(next)
    audio.setSlowMode(next)
  }

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={() => void play(slow ? audio.getSlowRate() : 1)}
          disabled={busy}
          className="flex h-16 w-16 items-center justify-center rounded-full bg-terracotta text-2xl text-white shadow-md disabled:opacity-60"
          aria-label="Play audio"
        >
          {busy ? '…' : '▶'}
        </button>
        <button
          type="button"
          onClick={() => {
            toggleSlow()
            void play(slow ? 1 : audio.getSlowRate())
          }}
          className={`rounded-full border px-3 py-2 text-sm font-bold ${
            slow
              ? 'border-terracotta bg-chip text-terracotta'
              : 'border-line bg-card text-muted'
          }`}
        >
          0.75× slow
        </button>
      </div>
      {fallback ? (
        <p className="max-w-xs text-center text-xs text-muted">
          Browser voice fallback — studio Sanskrit clips arrive in Stage 4.
        </p>
      ) : null}
    </div>
  )
}
