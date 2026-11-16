<script setup lang="ts">
import { computed, onMounted, onUnmounted, provide, ref, toRef, type Component } from 'vue'
import { isTypingTarget, usePageRoll } from '../../composables'
import { VIEWER_KEY } from './context'

const props = withDefaults(defineProps<{
  pages: Record<number, Component>
  /** grid size handed down to the pages */
  cols?: number
  rows?: number
  /** page counter speed while searching, pages per second */
  rollSpeed?: number
}>(), { rollSpeed: 60 })
const page = defineModel<number>('page', { default: 100 })

const input = ref('')
const { shown, roll } = usePageRoll(page, n => n in props.pages, () => props.rollSpeed)
const label = computed(() => (input.value ? input.value.padEnd(3, '-') : String(roll.value ?? page.value).padStart(3, '0')))
const searching = computed(() => !input.value && roll.value !== null)

function go(n: number) {
  input.value = ''
  page.value = n
}

function step(dir: 1 | -1) {
  const nums = Object.keys(props.pages).map(Number).sort((a, b) => a - b)
  go(nums[(nums.indexOf(shown.value) + dir + nums.length) % nums.length])
}

function onKey(e: KeyboardEvent) {
  if (isTypingTarget(e)) return
  if (/^[0-9]$/.test(e.key)) {
    if (!input.value && !/[1-8]/.test(e.key)) return
    input.value += e.key
    if (input.value.length === 3) go(Number(input.value))
  } else if (e.key === 'ArrowUp' || e.key === 'PageUp') step(1)
  else if (e.key === 'ArrowDown' || e.key === 'PageDown') step(-1)
  else if (e.key === 'Escape' && input.value) input.value = ''
  else return
  e.preventDefault()
}
onMounted(() => window.addEventListener('keydown', onKey))
onUnmounted(() => window.removeEventListener('keydown', onKey))

provide(VIEWER_KEY, { label, searching, go, cols: toRef(props, 'cols'), rows: toRef(props, 'rows') })
</script>

<template>
  <component :is="pages[shown]" :key="shown" />
</template>
