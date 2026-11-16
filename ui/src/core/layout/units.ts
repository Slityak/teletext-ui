import type { BoxNode, Edges, Size } from './types'

// #region types
type Num = (v: number | 'auto' | undefined) => number
type Len = (s: string) => number
type Resolve = (s: Size | undefined, total: number) => number | undefined
type EdgesOf = (n: BoxNode) => Edges
type Clamp = (n: BoxNode, v: number) => number
// #endregion

export const num: Num = v => (typeof v === 'number' ? v : 0)
export const len: Len = s => Array.from(s).length
export const resolve: Resolve = (s, total) => {
  if (s === undefined || typeof s === 'number') return s
  if (s.endsWith('%')) return Math.round((total * parseFloat(s)) / 100)
  const parts = s.split('/')
  return Math.round((total * Number(parts[0])) / Number(parts[1]))
}
export const pad: EdgesOf = n => {
  const b = n.border ? 1 : 0
  return {
    l: (n.pl ?? n.px ?? n.p ?? 0) + b, r: (n.pr ?? n.px ?? n.p ?? 0) + b,
    t: (n.pt ?? n.py ?? n.p ?? 0) + b, b: (n.pb ?? n.py ?? n.p ?? 0) + b,
  }
}
export const mar: EdgesOf = n => ({
  l: num(n.ml ?? n.mx ?? n.m), r: num(n.mr ?? n.mx ?? n.m),
  t: n.mt ?? n.my ?? n.m ?? 0, b: n.mb ?? n.my ?? n.m ?? 0,
})
export const clampW: Clamp = (n, v) => Math.max(n.minW ?? 0, Math.min(n.maxW ?? Infinity, v))
export const clampH: Clamp = (n, v) => Math.max(n.minH ?? 0, Math.min(n.maxH ?? Infinity, v))
