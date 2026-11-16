<script setup lang="ts">
import { TtMosaic } from '@teletext/ui'

// sixel art: 2 characters per cell wide, 3 lines per row high
const m = [
  '',
  '',
  '...##########',
  '...##..##..##',
  '...##..##..##',
  '...##..##..##',
  '...##..##..##',
]
const text = [
  '',
  '....##...............##',
  '...####..###..##.##.####',
  '....##..##.##..###...##.',
  '....##..#####...#....##.',
  '....##..##.....###...##.',
  '....###..####.##.##..###',
]
</script>

<template>
  <TtMosaic :x="0" :y="1" fg="yellow" :rows="m" />
  <TtMosaic :x="8" :y="1" fg="blue" :rows="text" />
</template>
