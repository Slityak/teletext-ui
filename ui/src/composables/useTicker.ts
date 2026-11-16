import { onMounted, onUnmounted, ref } from 'vue'

/** Half-second tick: drives the clock and the flash phase. */
export function useTicker(interval = 500) {
  const now = ref(new Date())
  const flashOn = ref(true)
  let timer = 0
  onMounted(() => {
    timer = window.setInterval(() => {
      flashOn.value = !flashOn.value
      now.value = new Date()
    }, interval)
  })
  onUnmounted(() => window.clearInterval(timer))
  return { now, flashOn }
}
