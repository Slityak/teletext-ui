import type { InjectionKey } from 'vue'
import type { BoxNode } from '../../core'

/** One layout box in the tree built by <TtRow> / <TtCol> / <TtGrid>. */
export interface BoxEntry { node(): BoxNode; children: BoxEntry[] }
/** The children list of the enclosing box (or of the page). */
export const BOX_KEY: InjectionKey<BoxEntry[]> = Symbol('tt-box')
