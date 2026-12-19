import type {
  AudioProvider,
  PlaybackResult,
  PlayRequest,
} from './AudioProvider.ts'

const SLOW_RATE = 0.75
const CLIP_BASE = '/audio'

function waitForVoices(): Promise<void> {
  if (speechSynthesis.getVoices().length > 0) {
    return Promise.resolve()
  }

  return new Promise((resolve) => {
    const timer = window.setTimeout(() => resolve(), 500)
    speechSynthesis.addEventListener(
      'voiceschanged',
      () => {
        window.clearTimeout(timer)
        resolve()
      },
      { once: true },
    )
  })
}

function pickVoice(): SpeechSynthesisVoice | null {
  if (typeof speechSynthesis === 'undefined') {
    return null
  }

  const voices = speechSynthesis.getVoices()
  return (
    voices.find((voice) => voice.lang.toLowerCase().startsWith('sa')) ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith('hi')) ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith('en-in')) ??
    voices[0] ??
    null
  )
}

export class WebAudioProvider implements AudioProvider {
  private slowMode = false
  private currentAudio: HTMLAudioElement | null = null
  private clipIndexPromise: Promise<Set<string>> | null = null

  isSlowMode(): boolean {
    return this.slowMode
  }

  setSlowMode(enabled: boolean): void {
    this.slowMode = enabled
  }

  getSlowRate(): number {
    return SLOW_RATE
  }

  stop(): void {
    if (this.currentAudio) {
      this.currentAudio.pause()
      this.currentAudio.src = ''
      this.currentAudio = null
    }
    if (typeof speechSynthesis !== 'undefined') {
      speechSynthesis.cancel()
    }
  }

  async play(request: PlayRequest): Promise<PlaybackResult> {
    this.stop()
    const rate = request.rate ?? (this.slowMode ? SLOW_RATE : 1)
    const clipPlayed = await this.tryPlayClip(request.audioId, rate)
    if (clipPlayed) {
      return {
        source: 'clip',
        audioId: request.audioId,
        usedFallback: false,
      }
    }

    await this.speak(request.text, rate)
    return {
      source: 'speech',
      audioId: request.audioId,
      usedFallback: true,
    }
  }

  private async tryPlayClip(audioId: string, rate: number): Promise<boolean> {
    const available = await this.hasClip(audioId)
    if (!available) {
      return false
    }

    return new Promise((resolve) => {
      const audio = new Audio(`${CLIP_BASE}/${audioId}.mp3`)
      audio.playbackRate = rate
      this.currentAudio = audio

      const finish = (ok: boolean) => {
        audio.onended = null
        audio.onerror = null
        resolve(ok)
      }

      audio.onended = () => finish(true)
      audio.onerror = () => finish(false)
      void audio.play().catch(() => finish(false))
    })
  }

  private async hasClip(audioId: string): Promise<boolean> {
    const clips = await this.loadClipIndex()
    return clips.has(audioId)
  }

  private loadClipIndex(): Promise<Set<string>> {
    if (!this.clipIndexPromise) {
      this.clipIndexPromise = fetch(`${CLIP_BASE}/index.json`)
        .then(async (response) => {
          if (!response.ok) {
            return new Set<string>()
          }
          const payload = (await response.json()) as { clips?: string[] }
          return new Set(payload.clips ?? [])
        })
        .catch(() => new Set<string>())
    }
    return this.clipIndexPromise
  }

  private async speak(text: string, rate: number): Promise<void> {
    if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined') {
      return
    }

    await waitForVoices()

    return new Promise((resolve) => {
      const utterance = new SpeechSynthesisUtterance(text)
      const voice = pickVoice()
      if (voice) {
        utterance.voice = voice
        utterance.lang = voice.lang
      } else {
        utterance.lang = 'hi-IN'
      }
      utterance.rate = Math.max(0.5, Math.min(1.2, rate))
      const timeout = window.setTimeout(() => resolve(), 4000)
      const finish = () => {
        window.clearTimeout(timeout)
        resolve()
      }
      utterance.onend = finish
      utterance.onerror = finish
      speechSynthesis.speak(utterance)
    })
  }
}

let singleton: WebAudioProvider | null = null

export function createAudioProvider(): AudioProvider {
  if (!singleton) {
    singleton = new WebAudioProvider()
  }
  return singleton
}
