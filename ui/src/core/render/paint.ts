import { glyph } from '../font'
import type { Cell } from '../types'

export interface PaintOptions { scale?: number; bold?: boolean; flashOn?: boolean; grid?: boolean }

const MY = [0, 6, 14], MH = [6, 8, 6]

/** Each cell is 12×20 units; one unit = `scale` canvas pixels. */
export function paint(ctx: CanvasRenderingContext2D, grid: Cell[][], o: PaintOptions = {}): void {
  const s = o.scale ?? 2, bw = (o.bold ?? true) ? 3 : 2
  grid.forEach((row, y) => row.forEach((c, x) => {
    const X = x * 12 * s, Y = y * 20 * s
    ctx.fillStyle = c.bg
    ctx.fillRect(X, Y, 12 * s, 20 * s)
    if (c.flash && o.flashOn === false) return
    ctx.fillStyle = c.fg
    if (c.g >= 0) {
      for (let j = 0; j < 3; j++) for (let i = 0; i < 2; i++)
        if ((c.g >> (j * 2 + i)) & 1) ctx.fillRect(X + i * 6 * s, Y + MY[j] * s, 6 * s, MH[j] * s)
    } else if (c.ch !== ' ') {
      const g = glyph(c.ch), r0 = c.dh === 2 ? 5 : 0, n = c.dh ? 5 : 10, h = c.dh ? 4 : 2
      for (let r = 0; r < n; r++) {
        const bits = g[r0 + r]
        if (!bits) continue
        for (let k = 0; k < 5; k++) if ((bits >> k) & 1) ctx.fillRect(X + k * 2 * s, Y + r * h * s, bw * s, h * s)
      }
    }
  }))
  if (o.grid) {
    const cols = grid[0]?.length ?? 0
    ctx.fillStyle = 'rgba(255,255,255,.3)'
    for (let x = 1; x < cols; x++) ctx.fillRect(x * 12 * s, 0, 1, grid.length * 20 * s)
    for (let y = 1; y < grid.length; y++) ctx.fillRect(0, y * 20 * s, cols * 12 * s, 1)
  }
}
