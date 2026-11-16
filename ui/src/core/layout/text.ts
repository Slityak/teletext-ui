import type { BoxNode } from './types'
import { len } from './units'

// #region types
type Wrap = (text: string, w: number) => string[]
type Cut = (line: string, w: number) => string
type TextLines = (n: BoxNode, w: number) => string[]
// #endregion

/** Greedy word wrap to `w` cells; '\n' forces a line break. */
export const wrap: Wrap = (text, w) => {
  const out: string[] = []
  if (w < 1) return out
  for (const para of text.split('\n')) {
    let line = ''
    for (let word of para.split(/\s+/).filter(Boolean)) {
      while (len(word) > w) {
        if (line) { out.push(line); line = '' }
        out.push(Array.from(word).slice(0, w).join(''))
        word = Array.from(word).slice(w).join('')
      }
      if (!line) line = word
      else if (len(line) + 1 + len(word) <= w) line += ' ' + word
      else { out.push(line); line = word }
    }
    out.push(line)
  }
  return out
}
export const cut: Cut = (line, w) => (len(line) <= w ? line : Array.from(line).slice(0, Math.max(0, w - 1)).join('') + '…')
export const justifyLine: Cut = (line, w) => {
  const words = line.split(' '), gaps = words.length - 1, extra = w - len(line)
  if (gaps < 1 || extra < 1) return line
  return words.map((word, i) => (i < gaps ? word + ' '.repeat(1 + Math.floor(extra / gaps) + (i < extra % gaps ? 1 : 0)) : word)).join('')
}
export const textLines: TextLines = (n, w) => {
  w = Math.floor(w)
  const t = (n.upper ? (n.text ?? '').toUpperCase() : n.text ?? '').normalize('NFC')
  let lines = n.pre ? t.split('\n') : n.nowrap || n.truncate ? [t.split(/\s+/).filter(Boolean).join(' ')] : wrap(t, w)
  if (n.truncate) lines = lines.map(l => cut(l, w))
  if (n.clamp && lines.length > n.clamp) {
    lines = lines.slice(0, n.clamp)
    const last = lines[n.clamp - 1]
    lines[n.clamp - 1] = len(last) < w ? last + '…' : cut(last + '…', w)
  }
  return lines
}
