import { onUnmounted, ref, watch, type Ref } from 'vue'

/**
 * Teletext page search: after a new page is requested the counter rolls upward (…999 → 001…)
 * and the shown page switches when the counter reaches the requested number.
 */
export function usePageRoll(page: Ref<number>, exists: (n: number) => boolean, speed: () => number) {
  const shown = ref(page.value)
  const roll = ref<number | null>(null)
  let timer = 0

  watch(page, n => {
    window.clearInterval(timer)
    if (n === shown.value) {
      roll.value = null
      return
    }
    if (roll.value === null) roll.value = shown.value
    timer = window.setInterval(() => {
      roll.value = ((roll.value ?? 0) % 999) + 1
      if (roll.value === page.value && exists(page.value)) {
        window.clearInterval(timer)
        shown.value = page.value
        roll.value = null
      }
    }, 1000 / speed())
  })
  onUnmounted(() => window.clearInterval(timer))

  return { shown, roll }
}
