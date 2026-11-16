import { place } from './place'
import type { BoxNode, LayoutCtx, LayoutResult } from './types'

// #region types
type Layout = (children: BoxNode[], ctx: LayoutCtx) => LayoutResult
// #endregion

/** Lays out top-level boxes as a column filling the page; returns draw operations and focusable links. */
export const layout: Layout = (children, ctx) => {
  const out: LayoutResult = { ops: [], links: [] }
  place({ dir: 'col', children }, 0, 0, ctx.cols, ctx.rows, 'white', ctx, out)
  return out
}

export { wrap } from './text'
export type { Align, BoxNode, LayoutCtx, LayoutResult, Overrides, Size } from './types'
