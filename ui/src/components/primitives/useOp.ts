import { inject, onUnmounted } from 'vue'
import type { Op } from '../../core'
import { PAGE_KEY } from '../page/context'

/** Registers a draw operation with the enclosing <TeletextPage>. Paint order = component tree order. */
export function useOp(get: () => Op): void {
  const page = inject(PAGE_KEY)
  if (!page) throw new Error('TtRect / TtText / TtMosaic must be used inside <TeletextPage>')
  onUnmounted(page.register(get))
}
