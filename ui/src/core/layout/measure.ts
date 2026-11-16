import { eff, flow } from './overrides'
import { textLines } from './text'
import type { BoxNode, GridRow, LayoutCtx, Line, Share } from './types'
import { clampH, clampW, len, mar, pad, resolve } from './units'

// #region types
type MeasureW = (n: BoxNode, ctx: LayoutCtx) => number
type MeasureH = (n: BoxNode, w: number, ctx: LayoutCtx) => number
type CrossW = (n: BoxNode, k: BoxNode, iw: number, ctx: LayoutCtx) => number
type RowSizes = (n: BoxNode, kids: BoxNode[], iw: number, ctx: LayoutCtx) => number[]
type ColSizes = (n: BoxNode, kids: BoxNode[], iw: number, ih: number, ctx: LayoutCtx) => number[]
type WrapLines = (n: BoxNode, kids: BoxNode[], iw: number, ctx: LayoutCtx) => Line[]
type GridRows = (n: BoxNode, kids: BoxNode[], iw: number, ctx: LayoutCtx) => GridRow[]
// #endregion

/** Natural (unwrapped) width of a box. */
export const measureW: MeasureW = (n0, ctx) => {
  const n = eff(n0, ctx)
  if (typeof n.w === 'number') return clampW(n, n.w)
  const p = pad(n), kids = flow(n, ctx)
  let w = 0
  if (n.text) w = n.pre ? Math.max(...n.text.split('\n').map(len)) : len(n.text.split(/\s+/).filter(Boolean).join(' '))
  if (kids.length && n.dir !== 'grid') {
    const ws = kids.map(k => measureW(k, ctx) + mar(k).l + mar(k).r)
    w = Math.max(w, n.dir === 'row' ? ws.reduce((a, v) => a + v, 0) + (n.gap ?? 0) * (kids.length - 1) : Math.max(...ws))
  }
  return clampW(n, w + p.l + p.r)
}

/** Width of child `k` inside column `n`. */
export const crossW: CrossW = (n, k, iw, ctx) => {
  const m = mar(k), avail = iw - m.l - m.r
  const stretch = (k.self ?? n.items ?? 'stretch') === 'stretch' && k.mx !== 'auto'
  return clampW(k, resolve(k.w, iw) ?? (stretch ? avail : Math.min(measureW(k, ctx), avail)))
}

export const rowSizes: RowSizes = (n, kids, iw, ctx) => {
  const content = !!(n.justify || n.wrap)
  let left = iw - (n.gap ?? 0) * (kids.length - 1), weights = 0
  const pre = kids.map((k): Share => {
    const m = mar(k)
    left -= m.l + m.r
    const fixed = resolve(k.w, iw)
    const wt = typeof k.grow === 'number' ? k.grow : k.grow || !content ? 1 : 0
    if (fixed === undefined && wt && !n.wrap) { weights += wt; return { v: 0, wt } }
    const v = clampW(k, fixed ?? Math.min(measureW(k, ctx), iw))
    left -= v
    return { v, wt: 0 }
  })
  left = Math.max(left, 0)
  return pre.map((s, i) => {
    if (!s.wt) return s.v
    const v = Math.round((left * s.wt) / weights)
    left -= v
    weights -= s.wt
    return clampW(kids[i], v)
  })
}

export const colSizes: ColSizes = (n, kids, iw, ih, ctx) => {
  let left = ih - (n.gap ?? 0) * (kids.length - 1), weights = 0
  const pre = kids.map((k): Share => {
    const m = mar(k)
    left -= m.t + m.b
    const fixed = resolve(k.h, ih)
    const wt = typeof k.grow === 'number' ? k.grow : k.grow ? 1 : 0
    if (fixed === undefined && wt) { weights += wt; return { v: 0, wt } }
    const v = clampH(k, fixed ?? measureH(k, crossW(n, k, iw, ctx), ctx))
    left -= v
    return { v, wt: 0 }
  })
  left = Math.max(left, 0)
  return pre.map((s, i) => {
    if (!s.wt) return s.v
    const v = Math.round((left * s.wt) / weights)
    left -= v
    weights -= s.wt
    return clampH(kids[i], v)
  })
}

export const wrapLines: WrapLines = (n, kids, iw, ctx) => {
  const sizes = rowSizes(n, kids, iw, ctx), gap = n.gap ?? 0
  const lines: Line[] = []
  let used = 0
  kids.forEach((k, i) => {
    const m = mar(k), ow = sizes[i] + m.l + m.r
    if (!lines.length || used + gap + ow > iw) { lines.push({ kids: [], sizes: [], h: 0 }); used = ow } else used += gap + ow
    const line = lines[lines.length - 1]
    line.kids.push(k)
    line.sizes.push(sizes[i])
    line.h = Math.max(line.h, measureH(k, sizes[i], ctx) + m.t + m.b)
  })
  return lines
}

export const gridRows: GridRows = (n, kids, iw, ctx) => {
  const count = Math.max(1, n.cols ?? 1), gap = n.gap ?? 0
  const edges = Array.from({ length: count + 1 }, (_, j) => Math.round((j * (iw + gap)) / count))
  const rows: GridRow[] = []
  let c = count
  for (const k of kids) {
    const span = Math.min(k.span ?? 1, count)
    if (c + span > count) { rows.push({ items: [], h: 0 }); c = 0 }
    const row = rows[rows.length - 1], m = mar(k), w = edges[c + span] - edges[c] - gap
    row.items.push({ k, x: edges[c], w })
    row.h = Math.max(row.h, measureH(k, w, ctx) + m.t + m.b)
    c += span
  }
  return rows
}

/** Content height of a box that is `w` cells wide. */
export const measureH: MeasureH = (n0, w, ctx) => {
  const n = eff(n0, ctx, w)
  if (typeof n.h === 'number') return clampH(n, n.h)
  const p = pad(n), iw = w - p.l - p.r, kids = flow(n, ctx), gap = n.gap ?? 0
  let h = n.text ? textLines(n, iw).length * (n.double ? 2 : 1) : 0
  if (kids.length) {
    if (n.dir === 'grid') {
      const rows = gridRows(n, kids, iw, ctx)
      h += rows.reduce((a, r) => a + r.h, 0) + gap * (rows.length - 1)
    } else if (n.dir === 'row' && n.wrap) {
      const lines = wrapLines(n, kids, iw, ctx)
      h += lines.reduce((a, l) => a + l.h, 0) + gap * (lines.length - 1)
    } else if (n.dir === 'row') {
      const ws = rowSizes(n, kids, iw, ctx)
      h += Math.max(...kids.map((k, i) => measureH(k, ws[i], ctx) + mar(k).t + mar(k).b))
    } else {
      h += kids.reduce((a, k) => a + measureH(k, crossW(n, k, iw, ctx), ctx) + mar(k).t + mar(k).b, 0) + gap * (kids.length - 1)
    }
  }
  return clampH(n, h + p.t + p.b)
}
