import { defineComponent, inject, onUnmounted, provide, ref, shallowReactive } from 'vue'
import type { BoxNode } from '../../core'
import { slotText } from '../shared/slotText'
import { BOX_KEY, type BoxEntry } from './context'
import { boxProps } from './props'

/**
 * A layout box component. It renders nothing itself: it adds a node to the enclosing box
 * (or page) and hands its own children list down, so the component tree becomes the layout tree.
 */
export function createBox(name: string, dir: NonNullable<BoxNode['dir']>) {
  return defineComponent({
    name,
    props: boxProps,
    setup(p, { slots }) {
      const siblings = inject(BOX_KEY)
      if (!siblings) throw new Error(`<${name}> must be used inside <TeletextPage>`)
      const slotted = ref('')
      const children = shallowReactive<BoxEntry[]>([])
      const entry: BoxEntry = {
        children,
        node: (): BoxNode => ({ ...p, dir, text: p.text ?? slotted.value, children: children.map(c => c.node()) }),
      }
      siblings.push(entry)
      onUnmounted(() => {
        const i = siblings.indexOf(entry)
        if (i >= 0) siblings.splice(i, 1)
      })
      provide(BOX_KEY, children)
      return () => {
        const nodes = slots.default?.() ?? []
        slotted.value = slotText(nodes)
        return nodes
      }
    },
  })
}
