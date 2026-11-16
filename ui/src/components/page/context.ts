import type { InjectionKey } from 'vue'
import type { LayoutResult, Op } from '../../core'

/** Lets absolutely positioned primitives register their draw operation with the page. */
export interface PageContext { register(get: () => Op): () => void }
export const PAGE_KEY: InjectionKey<PageContext> = Symbol('tt-page')

/** What a server-rendered <TeletextPage> leaves on the SSR context as `teletext`. */
export interface PageSnapshot {
  number: number
  cols: number
  rows: number
  /** whether the page wants the clock + page number overlay */
  osd: boolean
  /** thicker glyph strokes, as painted on the canvas */
  bold: boolean
  theme?: Record<string, string>
  /** draw operations and links of the finished page; call after rendering */
  draw(): LayoutResult
}
