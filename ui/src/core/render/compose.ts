import { COLS, ROWS } from '../constants'
import { PALETTE, type TtColor } from '../palette'
import type { Cell, Op } from '../types'

/** rows = total grid rows (page rows + oy overlay rows above), cols = grid width */
export function compose(ops: Op[], rows = ROWS, oy = 0, cols = COLS, theme: Record<string, string> = {}): Cell[][] {
  // theme maps custom names to palette names or CSS colours
  const col = (c: TtColor): string => {
    const t = theme[c] ?? c
    return (PALETTE as Record<string, string>)[t] ?? t
  }
  const grid: Cell[][] = Array.from({ length: rows }, () =>
    Array.from({ length: cols }, (): Cell => ({ ch: ' ', g: -1, fg: PALETTE.white, bg: PALETTE.black, dh: 0, flash: false, link: 0 })))
  const at = (x: number, y: number): Cell | undefined => grid[y + oy]?.[x]

  for (const op of ops) {
    if (op.t === 'rect') {
      const sx0 = Math.round(op.x * 2), sx1 = Math.round((op.x + op.w) * 2)
      const sy0 = Math.round(op.y * 3), sy1 = Math.round((op.y + op.h) * 3)
      const color = col(op.color)
      for (let cy = Math.floor(sy0 / 3); cy < Math.ceil(sy1 / 3); cy++) {
        for (let cx = Math.floor(sx0 / 2); cx < Math.ceil(sx1 / 2); cx++) {
          const c = at(cx, cy)
          if (!c) continue
          let bits = 0
          for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) {
            const X = cx * 2 + i, Y = cy * 3 + j
            if (X >= sx0 && X < sx1 && Y >= sy0 && Y < sy1) bits |= 1 << (j * 2 + i)
          }
          if (c.g >= 0 && c.fg === color) bits |= c.g // same colour: lines join up
          if (bits === 63) Object.assign(c, { ch: ' ', g: -1, bg: color, dh: 0, flash: false, link: 0 })
          else {
            // two partial fills that together cover the cell: the older one becomes background
            if (c.g >= 0 && (c.g | bits) === 63) c.bg = c.fg
            Object.assign(c, { ch: ' ', g: bits, fg: color, dh: 0, flash: false })
          }
        }
      }
    } else if (op.t === 'text') {
      Array.from(op.text.normalize('NFC')).forEach((ch, i) => {
        for (const half of (op.double ? [1, 2] : [0]) as (0 | 1 | 2)[]) {
          const c = at(op.x + i, op.y + (half === 2 ? 1 : 0))
          if (!c) continue
          if (op.bg) c.bg = col(op.bg)
          else if (ch === ' ') continue // transparent: keep whatever is underneath
          Object.assign(c, { ch, g: -1, fg: col(op.fg ?? 'white'), dh: half, flash: !!op.flash, link: op.link ?? 0 })
        }
      })
    } else {
      const h = Math.ceil(op.rows.length / 3)
      const w = Math.ceil(Math.max(0, ...op.rows.map(r => r.length)) / 2)
      for (let cy = 0; cy < h; cy++) for (let cx = 0; cx < w; cx++) {
        let bits = 0
        for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++) {
          const ch = op.rows[cy * 3 + j]?.[cx * 2 + i]
          if (ch && ch !== '.' && ch !== ' ') bits |= 1 << (j * 2 + i)
        }
        const c = at(op.x + cx, op.y + cy)
        if (!bits || !c) continue
        Object.assign(c, { ch: ' ', g: bits, fg: col(op.fg), dh: 0, flash: false })
        if (op.bg) c.bg = col(op.bg)
      }
    }
  }
  return grid
}
