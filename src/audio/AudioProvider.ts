export type PlaybackSource = 'clip' | 'speech'

export interface PlayRequest {
  audioId: string
  text: string
  rate?: number
}

export interface PlaybackResult {
  source: PlaybackSource
  audioId: string
  usedFallback: boolean
}

export interface AudioProvider {
  play(request: PlayRequest): Promise<PlaybackResult>
  stop(): void
  isSlowMode(): boolean
  setSlowMode(enabled: boolean): void
  getSlowRate(): number
}
