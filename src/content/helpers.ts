import type { SanskritText } from '../types.ts'

export function sa(
  devanagari: string,
  english: string,
  iast: string,
  hindiBridge: string,
): SanskritText {
  return { devanagari, english, iast, hindiBridge }
}
