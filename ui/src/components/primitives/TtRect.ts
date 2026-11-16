import { defineComponent } from 'vue'
import type { Op } from '../../core'
import { cell, requiredColor } from './props'
import { useOp } from './useOp'

/** Filled block at page coordinates. x/w accept ½ cells, y/h accept ⅓ rows (drawn with mosaic sixels). */
export const TtRect = defineComponent({
  name: 'TtRect',
  props: { x: cell, y: cell, w: cell, h: cell, color: requiredColor },
  setup(p) {
    useOp((): Op => ({ t: 'rect', x: p.x, y: p.y, w: p.w, h: p.h, color: p.color }))
    return () => null
  },
})
