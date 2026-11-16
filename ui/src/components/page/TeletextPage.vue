<script setup lang="ts">
import { computed, inject, provide, ref, shallowReactive, useSSRContext, watchEffect } from 'vue'
import { useLinkFocus, useTicker } from '../../composables'
import { COLS, OSD_ROWS, ROWS, compose, layout, osdOps, paint, type Cell, type LayoutCtx, type LayoutResult, type Op } from '../../core'
import { BOX_KEY, type BoxEntry } from '../layout/context'
import { VIEWER_KEY } from '../viewer/context'
import { PAGE_KEY, type PageSnapshot } from './context'

const props = withDefaults(defineProps<{
  number: number
  /** drawable area in cells; falls back to the enclosing TeletextViewer, then 40×25 */
  cols?: number
  rows?: number
  /** custom colour names, e.g. { accent: 'yellow', surface: '#102080' } */
  theme?: Record<string, string>
  /** clock + page number overlay above the page */
  osd?: boolean
  bold?: boolean
  grid?: boolean
  /** canvas pixels per unit (cell = 12×20 units) */
  scale?: number
  /** displayed cell width / height */
  cellAspect?: number
}>(), { osd: true, bold: true, grid: false, scale: 2, cellAspect: 14.18 / 21.7 })

const emit = defineEmits<{ navigate: [page: number] }>()
const viewer = inject(VIEWER_KEY, null)

const gridCols = computed(() => props.cols ?? viewer?.cols.value ?? COLS)
const gridRows = computed(() => props.rows ?? viewer?.rows.value ?? ROWS)
const oy = computed(() => (props.osd ? OSD_ROWS : 0))
const totalRows = computed(() => gridRows.value + oy.value)

// absolutely positioned primitives
const getters = shallowReactive<(() => Op)[]>([])
provide(PAGE_KEY, {
  register(get) {
    getters.push(get)
    return () => {
      const i = getters.indexOf(get)
      if (i >= 0) getters.splice(i, 1)
    }
  },
})

// top-level layout boxes
const boxes = shallowReactive<BoxEntry[]>([])
provide(BOX_KEY, boxes)

const canvas = ref<HTMLCanvasElement>()
const hover = ref<{ x: number; y: number } | null>(null)
const { now, flashOn } = useTicker()
let cells: Cell[][] = []
let links: number[] = []

function navigate(link: number) {
  emit('navigate', link)
  viewer?.go(link)
}
const { focus } = useLinkFocus(() => links, navigate)

/** The page as draw operations: layout boxes first, absolutely positioned primitives on top. */
function draw(hv: LayoutCtx['hover'] = null, fc: LayoutCtx['focus'] = null): LayoutResult {
  const res = layout(boxes.map(b => b.node()), { cols: gridCols.value, rows: gridRows.value, hover: hv, focus: fc })
  return { ops: [...res.ops, ...getters.map(get => get())], links: res.links }
}

// server rendering: hand the page to the caller through the SSR context (used by the static export)
if (typeof window === 'undefined') {
  const ssr = useSSRContext()
  if (ssr) {
    const page: PageSnapshot = { number: props.number, cols: gridCols.value, rows: gridRows.value, osd: props.osd, bold: props.bold, theme: props.theme, draw: () => draw() }
    ssr.teletext = page
  }
}

watchEffect(() => {
  const el = canvas.value
  if (!el) return
  const res = draw(hover.value, focus.value)
  links = res.links
  const ops = res.ops
  if (props.osd) ops.push(...osdOps(now.value, viewer?.label.value || String(props.number), viewer?.searching.value ?? false, gridCols.value))
  cells = compose(ops, totalRows.value, oy.value, gridCols.value, props.theme)
  const w = gridCols.value * 12 * props.scale, h = totalRows.value * 20 * props.scale
  if (el.width !== w) el.width = w
  if (el.height !== h) el.height = h
  const ctx = el.getContext('2d')
  if (ctx) paint(ctx, cells, { scale: props.scale, bold: props.bold, grid: props.grid, flashOn: flashOn.value })
})

function cellAt(e: MouseEvent) {
  const r = (e.currentTarget as HTMLCanvasElement).getBoundingClientRect()
  return {
    x: Math.floor(((e.clientX - r.left) / r.width) * gridCols.value),
    y: Math.floor(((e.clientY - r.top) / r.height) * totalRows.value),
  }
}
function onMove(e: MouseEvent) {
  const c = cellAt(e), y = c.y - oy.value
  if (hover.value?.x !== c.x || hover.value?.y !== y) hover.value = { x: c.x, y }
}
function onClick(e: MouseEvent) {
  const c = cellAt(e)
  const link = cells[c.y]?.[c.x]?.link
  if (link) navigate(link)
}
</script>

<template>
  <div class="tt-screen" :style="{ aspectRatio: `${gridCols * cellAspect} / ${totalRows}`, '--tt-cols': gridCols }">
    <canvas ref="canvas" class="tt-screen__canvas" @click="onClick" @mousemove="onMove" @mouseleave="hover = null" />
    <!-- boxes and primitives render nothing; they only describe the page -->
    <div hidden><slot /></div>
  </div>
</template>

<style lang="scss">
@use '../../styles';
</style>
