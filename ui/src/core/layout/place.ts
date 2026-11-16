import type { TtColor } from '../palette'
import type { Op } from '../types'
import { colSizes, crossW, gridRows, measureH, measureW, rowSizes, wrapLines } from './measure'
import { FOCUS, absKids, eff, flow } from './overrides'
import { justifyLine, textLines } from './text'
import type { BoxNode, LayoutCtx, LayoutResult } from './types'
import { clampH, clampW, len, mar, pad, resolve } from './units'

// #region types
type Offsets = (justify: BoxNode['justify'], left: number, count: number) => number[]
type MkRect = (x: number, y: number, w: number, h: number, color: TtColor) => Op
type PlaceRow = (n: BoxNode, kids: BoxNode[], sizes: number[], x: number, y: number, w: number, h: number, fg: TtColor, ctx: LayoutCtx, out: LayoutResult) => void
type Place = (n: BoxNode, x: number, y: number, w: number, h: number, fg: TtColor, ctx: LayoutCtx, out: LayoutResult) => void
// #endregion

export const offsets: Offsets = (justify, left, count) => {
  left = Math.max(0, left)
  return Array.from({ length: count }, (_, i) =>
    justify === 'center' ? Math.floor(left / 2)
    : justify === 'end' ? left
    : justify === 'between' && count > 1 ? Math.round((left * i) / (count - 1))
    : justify === 'around' ? Math.round((left * (i + 0.5)) / count)
    : 0)
}
export const rect: MkRect = (x, y, w, h, color) => ({ t: 'rect', x, y, w, h, color })

/** One line of side-by-side children inside the area x,y,w,h. */
export const placeRow: PlaceRow = (n, kids, sizes, x, y, w, h, fg, ctx, out) => {
  const gap = n.gap ?? 0
  const total = kids.reduce((a, k, i) => a + sizes[i] + mar(k).l + mar(k).r, 0) + gap * (kids.length - 1)
  const offs = offsets(n.justify, w - total, kids.length)
  let pos = x
  kids.forEach((k, i) => {
    const m = mar(k), avail = h - m.t - m.b, al = k.self ?? n.items ?? 'stretch'
    const kh = clampH(k, resolve(k.h, h) ?? (al === 'stretch' ? avail : Math.min(measureH(k, sizes[i], ctx), avail)))
    const ky = y + m.t + (al === 'center' ? Math.floor((avail - kh) / 2) : al === 'end' ? avail - kh : 0)
    place(k, pos + m.l + offs[i], ky, sizes[i], kh, fg, ctx, out)
    pos += m.l + sizes[i] + m.r
    if (n.divide && gap >= 1 && i < kids.length - 1) out.ops.push(rect(pos + offs[i], y, 0.5, h, n.divide))
    pos += gap
  })
}

export const place: Place = (n0, x, y, w, h, fg, ctx, out) => {
  if (w <= 0 || h <= 0) return
  let n = eff(n0, ctx, w)
  const hv = ctx.hover
  if (n.link !== undefined && n.text) {
    if (ctx.focus === out.links.length) n = { ...n, ...(n.focus ?? FOCUS) }
    out.links.push(n.link!)
  }
  if (n.hover && hv && hv.x >= x && hv.x < x + w && hv.y >= y && hv.y < y + h) n = { ...n, ...n.hover }
  if (n.bg) out.ops.push(rect(x, y, w, h, n.bg))
  if (n.border) {
    out.ops.push(rect(x, y, w, 1 / 3, n.border), rect(x, y + h - 1 / 3, w, 1 / 3, n.border))
    out.ops.push(rect(x, y, 0.5, h, n.border), rect(x + w - 0.5, y, 0.5, h, n.border))
  }
  fg = n.fg ?? fg
  const p = pad(n), gap = n.gap ?? 0
  const ix = x + p.l, iy = y + p.t, iw = w - p.l - p.r, ih = h - p.t - p.b
  const kids = flow(n, ctx)
  let used = 0
  if (n.text) {
    const lh = n.double ? 2 : 1, tw = Math.floor(iw)
    const all = textLines(n, tw), lines = all.slice(0, Math.max(0, Math.floor(ih / lh)))
    used = lines.length * lh
    const off = kids.length ? 0 : n.valign === 'bottom' ? ih - used : n.valign === 'middle' ? Math.floor((ih - used) / 2) : 0
    lines.forEach((line, i) => {
      if (!line) return
      const text = n.align === 'justify' && i < all.length - 1 ? justifyLine(line, tw) : line
      const dx = n.align === 'right' ? tw - len(text) : n.align === 'center' ? Math.floor((tw - len(text)) / 2) : 0
      out.ops.push({ t: 'text', x: Math.round(ix + dx), y: Math.round(iy + off + i * lh), text, fg, double: n.double, flash: n.flash, link: n.link })
    })
  }
  const cy = iy + used, ch = ih - used
  if (kids.length && ch > 0) {
    if (n.dir === 'grid') {
      let gy = cy
      for (const row of gridRows(n, kids, iw, ctx)) {
        for (const it of row.items) {
          const m = mar(it.k)
          place(it.k, ix + it.x + m.l, gy + m.t, it.w - m.l - m.r, row.h - m.t - m.b, fg, ctx, out)
        }
        gy += row.h + gap
      }
    } else if (n.dir === 'row' && n.wrap) {
      let ly = cy
      for (const line of wrapLines(n, kids, iw, ctx)) {
        placeRow(n, line.kids, line.sizes, ix, ly, iw, line.h, fg, ctx, out)
        ly += line.h + gap
      }
    } else if (n.dir === 'row') {
      placeRow(n, kids, rowSizes(n, kids, iw, ctx), ix, cy, iw, ch, fg, ctx, out)
    } else {
      const sizes = colSizes(n, kids, iw, ch, ctx)
      const total = kids.reduce((a, k, i) => a + sizes[i] + mar(k).t + mar(k).b, 0) + gap * (kids.length - 1)
      const offs = offsets(n.justify, ch - total, kids.length)
      let pos = cy
      kids.forEach((k, i) => {
        const m = mar(k), avail = iw - m.l - m.r, al = k.mx === 'auto' ? 'center' : k.self ?? n.items ?? 'stretch'
        const kw = crossW(n, k, iw, ctx)
        const kx = ix + m.l + (al === 'center' ? Math.floor((avail - kw) / 2) : al === 'end' ? avail - kw : 0)
        place(k, kx, pos + m.t + offs[i], kw, sizes[i], fg, ctx, out)
        pos += m.t + sizes[i] + m.b
        if (n.divide && gap >= 1 && i < kids.length - 1) out.ops.push(rect(ix, pos + offs[i] + 1 / 3, iw, 1 / 3, n.divide))
        pos += gap
      })
    }
  }
  for (const k of absKids(n, ctx)) {
    const kw = clampW(k, resolve(k.w, w) ?? (k.left !== undefined && k.right !== undefined ? w - k.left - k.right : Math.min(measureW(k, ctx), w)))
    const kh = clampH(k, resolve(k.h, h) ?? (k.top !== undefined && k.bottom !== undefined ? h - k.top - k.bottom : measureH(k, kw, ctx)))
    const kx = k.left !== undefined ? x + k.left : k.right !== undefined ? x + w - k.right - kw : x
    const ky = k.top !== undefined ? y + k.top : k.bottom !== undefined ? y + h - k.bottom - kh : y
    place(k, kx, ky, kw, kh, fg, ctx, out)
  }
}
