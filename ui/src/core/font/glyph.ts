import { ACCENTS } from './accents'
import { FONT_HEX } from './data'

const cache = new Map<string, number[]>()

/** 6×10 cell bitmap: 10 row masks, glyph body on rows 2–8 (descenders 3–9), accents on rows 0–2 */
export function glyph(ch: string): number[] {
  let rows = cache.get(ch)
  if (rows) return rows
  rows = new Array<number>(10).fill(0)
  if (ch === '…') rows[8] = 21
  const [base, ...marks] = Array.from(ch.normalize('NFD'))
  const code = base.charCodeAt(0) - 32
  if (code >= 0 && code < 95) {
    const top = 'gpqyj'.includes(base) ? 3 : 2 // descenders sit one row lower
    for (let c = 0; c < 5; c++) {
      const bits = parseInt(FONT_HEX.substr((code * 5 + c) * 2, 2), 16)
      for (let r = 0; r < 7; r++) if ((bits >> r) & 1) rows[r + top] |= 1 << c
    }
  }
  for (const m of marks) {
    const a = ACCENTS[m]
    if (!a) continue
    if (base === 'i' || base === 'j') rows[2] = rows[3] = 0
    if (m === '\u030c' && 'tldL'.includes(base)) { rows[2] |= 16; rows[3] |= 16; continue }
    const o = (rows[2] | rows[3]) !== 0 ? 0 : 1
    rows[o] |= a[0]
    rows[o + 1] |= a[1]
  }
  cache.set(ch, rows)
  return rows
}
