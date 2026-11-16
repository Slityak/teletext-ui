import { onMounted, onUnmounted, ref } from 'vue'
import { isTypingTarget } from './dom'

/** Keyboard focus over the page's links: Tab / Shift+Tab move, Enter activates, Escape clears. */
export function useLinkFocus(links: () => number[], activate: (link: number) => void) {
  const focus = ref<number | null>(null)

  function onKey(e: KeyboardEvent) {
    if (isTypingTarget(e)) return
    const list = links()
    if (e.key === 'Tab' && list.length) {
      const from = focus.value ?? (e.shiftKey ? 0 : -1)
      focus.value = (from + (e.shiftKey ? -1 : 1) + list.length) % list.length
    } else if (e.key === 'Enter' && focus.value !== null && list[focus.value]) activate(list[focus.value])
    else if (e.key === 'Escape' && focus.value !== null) focus.value = null
    else return
    e.preventDefault()
  }

  onMounted(() => window.addEventListener('keydown', onKey))
  onUnmounted(() => window.removeEventListener('keydown', onKey))
  return { focus }
}
