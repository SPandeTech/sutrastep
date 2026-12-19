const VIRAMA = 0x094d
const ZWNJ = 0x200c
const ZWJ = 0x200d

function codePointOf(char: string): number {
  return char.codePointAt(0) ?? 0
}

export function isDevanagariCombiningMark(codePoint: number): boolean {
  return (
    (codePoint >= 0x0900 && codePoint <= 0x0903) ||
    codePoint === 0x093a ||
    codePoint === 0x093b ||
    (codePoint >= 0x093c && codePoint <= 0x094f) ||
    (codePoint >= 0x0951 && codePoint <= 0x0957) ||
    (codePoint >= 0x0962 && codePoint <= 0x0963) ||
    codePoint === ZWNJ ||
    codePoint === ZWJ
  )
}

export function isDevanagariConsonant(codePoint: number): boolean {
  return (
    (codePoint >= 0x0915 && codePoint <= 0x0939) ||
    (codePoint >= 0x0958 && codePoint <= 0x095f) ||
    (codePoint >= 0x0978 && codePoint <= 0x097f)
  )
}

export function segmentGraphemesFallback(text: string): string[] {
  const chars = Array.from(text)
  const clusters: string[] = []
  let index = 0

  while (index < chars.length) {
    let cluster = chars[index] ?? ''
    let lastCodePoint = codePointOf(cluster)
    index += 1

    while (index < chars.length) {
      const next = chars[index] ?? ''
      const nextCodePoint = codePointOf(next)

      if (isDevanagariCombiningMark(nextCodePoint)) {
        cluster += next
        lastCodePoint = nextCodePoint
        index += 1
        continue
      }

      if (lastCodePoint === VIRAMA && isDevanagariConsonant(nextCodePoint)) {
        cluster += next
        lastCodePoint = nextCodePoint
        index += 1
        continue
      }

      break
    }

    clusters.push(cluster)
  }

  return clusters
}

export function segmentGraphemes(text: string): string[] {
  if (typeof Intl !== 'undefined' && typeof Intl.Segmenter === 'function') {
    try {
      const segmenter = new Intl.Segmenter(undefined, { granularity: 'grapheme' })
      return Array.from(segmenter.segment(text), (part) => part.segment)
    } catch {
      return segmentGraphemesFallback(text)
    }
  }

  return segmentGraphemesFallback(text)
}

export function graphemeCount(text: string): number {
  return segmentGraphemes(text).length
}
