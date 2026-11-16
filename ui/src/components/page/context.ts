import type { InjectionKey } from 'vue'
import type { Op } from '../../core'

/** Lets absolutely positioned primitives register their draw operation with the page. */
export interface PageContext { register(get: () => Op): () => void }
export const PAGE_KEY: InjectionKey<PageContext> = Symbol('tt-page')
