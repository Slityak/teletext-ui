import type { BoxNode, LayoutCtx, Overrides } from './types'

// #region types
type Eff = (n: BoxNode, ctx: LayoutCtx, w?: number) => BoxNode
type Kids = (n: BoxNode, ctx: LayoutCtx) => BoxNode[]
// #endregion

/** Default highlight of the focused link. */
export const FOCUS: Overrides = { bg: 'white', fg: 'black' }

/** Node with breakpoint (`at`) and, once its width is known, container-query (`cq`) overrides applied. */
export const eff: Eff = (n, ctx, w) => {
  let r = n
  if (n.at) for (const k of Object.keys(n.at).map(Number).sort((a, b) => a - b)) if (ctx.cols >= k) r = { ...r, ...n.at[k] }
  if (n.cq && w !== undefined) for (const k of Object.keys(n.cq).map(Number).sort((a, b) => a - b)) if (w >= k) r = { ...r, ...n.cq[k] }
  return r
}
export const flow: Kids = (n, ctx) => (n.children ?? []).map(k => eff(k, ctx)).filter(k => !k.hidden && !k.abs)
export const absKids: Kids = (n, ctx) =>
  (n.children ?? []).map(k => eff(k, ctx)).filter(k => !k.hidden && k.abs).sort((a, b) => (a.z ?? 0) - (b.z ?? 0))
