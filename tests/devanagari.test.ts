import { describe, expect, it } from 'vitest'
import {
  graphemeCount,
  segmentGraphemes,
  segmentGraphemesFallback,
} from '../src/lib/devanagari.ts'

describe('Devanagari grapheme segmentation', () => {
  it('keeps matras attached to their consonant', () => {
    expect(segmentGraphemes('कि')).toEqual(['कि'])
    expect(segmentGraphemes('रा')).toEqual(['रा'])
    expect(segmentGraphemesFallback('कि')).toEqual(['कि'])
    expect(segmentGraphemesFallback('ते')).toEqual(['ते'])
  })

  it('does not split visarga or halanta from the preceding akshara', () => {
    expect(segmentGraphemes('रामः')).toEqual(['रा', 'मः'])
    expect(segmentGraphemes('तत्')).toEqual(['त', 'त्'])
    expect(segmentGraphemesFallback('रामः')).toEqual(['रा', 'मः'])
    expect(segmentGraphemesFallback('तत्')).toEqual(['त', 'त्'])
  })

  it('keeps conjuncts together', () => {
    expect(segmentGraphemes('नमस्ते')).toEqual(['न', 'म', 'स्ते'])
    expect(segmentGraphemes('क्ष')).toEqual(['क्ष'])
    expect(segmentGraphemesFallback('नमस्ते')).toEqual(['न', 'म', 'स्ते'])
    expect(segmentGraphemesFallback('क्षत्रियः')).toEqual(['क्ष', 'त्रि', 'यः'])
  })

  it('counts graphemes rather than UTF-16 code units', () => {
    expect('धन्यवादः'.length).toBeGreaterThan(graphemeCount('धन्यवादः'))
    expect(graphemeCount('धन्यवादः')).toBe(4)
    expect(segmentGraphemes('धन्यवादः')).toEqual(['ध', 'न्य', 'वा', 'दः'])
  })

  it('leaves spaces as their own segments', () => {
    expect(segmentGraphemes('अहं जलम्')).toEqual(['अ', 'हं', ' ', 'ज', 'ल', 'म्'])
  })
})
