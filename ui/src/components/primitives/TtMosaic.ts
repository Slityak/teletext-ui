import { defineComponent, type PropType } from 'vue'
import type { Op } from '../../core'
import { cell, color, requiredColor } from './props'
import { useOp } from './useOp'

/** 2×3 mosaic graphics from sixel art: 2 chars per cell wide, 3 lines per row high; '.' or ' ' = off. */
export const TtMosaic = defineComponent({
  name: 'TtMosaic',
  props: { x: cell, y: cell, rows: { type: Array as PropType<string[]>, required: true }, fg: requiredColor, bg: color },
  setup(p) {
    useOp((): Op => ({ t: 'mosaic', x: p.x, y: p.y, rows: p.rows, fg: p.fg, bg: p.bg }))
    return () => null
  },
})
