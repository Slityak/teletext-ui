import type { TtColor } from '../palette'
import type { Op } from '../types'

/** Cells (12), percentage ('60%') or fraction ('2/3') of the parent's inner size. */
export type Size = number | `${number}%` | `${number}/${number}`
export type Align = 'stretch' | 'start' | 'center' | 'end'
export type Overrides = Partial<Omit<BoxNode, 'children'>>

export interface BoxNode {
  /** 'row' = children side by side, 'col' = stacked, 'grid' = equal columns */
  dir?: 'row' | 'col' | 'grid'
  w?: Size
  h?: Size
  minW?: number
  maxW?: number
  minH?: number
  maxH?: number
  /** share of the free space; true = 1. In a row, children without `w` grow by default. */
  grow?: boolean | number
  /** padding: p → px/py → pl/pr/pt/pb */
  p?: number
  px?: number
  py?: number
  pl?: number
  pr?: number
  pt?: number
  pb?: number
  /** margin: m → mx/my → ml/mr/mt/mb; mx="auto" centres the box in a column */
  m?: number
  mx?: number | 'auto'
  my?: number
  ml?: number
  mr?: number
  mt?: number
  mb?: number
  gap?: number
  /** main-axis distribution; in a row it also makes children content-sized */
  justify?: 'start' | 'center' | 'end' | 'between' | 'around'
  /** cross-axis alignment of the children / of this box */
  items?: Align
  self?: Align
  /** row only: children keep their content width and flow onto new lines */
  wrap?: boolean
  /** grid only: number of columns; child: columns to span */
  cols?: number
  span?: number
  /** taken out of the flow and positioned against the parent box */
  abs?: boolean
  left?: number
  right?: number
  top?: number
  bottom?: number
  z?: number
  hidden?: boolean
  bg?: TtColor
  fg?: TtColor
  /** mosaic line frame; takes one cell on each side */
  border?: TtColor
  /** mosaic line between children; needs gap ≥ 1 */
  divide?: TtColor
  text?: string
  align?: 'left' | 'center' | 'right' | 'justify'
  valign?: 'top' | 'middle' | 'bottom'
  upper?: boolean
  /** single line, cut with … */
  truncate?: boolean
  /** at most N lines, the last one ends with … */
  clamp?: number
  nowrap?: boolean
  /** keep spaces and line breaks exactly */
  pre?: boolean
  double?: boolean
  flash?: boolean
  link?: number
  /** breakpoints: overrides applied when the page has at least N columns */
  at?: Record<number, Overrides>
  /** container queries: overrides applied when this box is at least N cells wide */
  cq?: Record<number, Overrides>
  hover?: Overrides
  focus?: Overrides
  children?: BoxNode[]
}

export interface LayoutCtx {
  cols: number
  rows: number
  /** cell under the pointer */
  hover?: { x: number; y: number } | null
  /** index of the focused link (see LayoutResult.links) */
  focus?: number | null
}
export interface LayoutResult { ops: Op[]; links: number[] }

export interface Edges { l: number; r: number; t: number; b: number }
export interface Line { kids: BoxNode[]; sizes: number[]; h: number }
export interface GridItem { k: BoxNode; x: number; w: number }
export interface GridRow { items: GridItem[]; h: number }
export interface Share { v: number; wt: number }
