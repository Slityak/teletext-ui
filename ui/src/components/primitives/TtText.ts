import { defineComponent, ref } from 'vue'
import type { Op } from '../../core'
import { slotText } from '../shared/slotText'
import { cell, color } from './props'
import { useOp } from './useOp'

/**
 * Text run at page coordinates: `<TtText :x="2" :y="7" fg="blue">Počasie</TtText>`
 * or `text="…"` (keeps leading/trailing spaces). Without `bg` the cells keep their background.
 */
export const TtText = defineComponent({
  name: 'TtText',
  props: { x: cell, y: cell, text: String, fg: color, bg: color, double: Boolean, flash: Boolean, link: Number },
  setup(p, { slots }) {
    const slotted = ref('')
    useOp((): Op => ({ t: 'text', x: p.x, y: p.y, text: p.text ?? slotted.value, fg: p.fg, bg: p.bg, double: p.double, flash: p.flash, link: p.link }))
    return () => {
      slotted.value = slotText(slots.default?.())
      return null
    }
  },
})
