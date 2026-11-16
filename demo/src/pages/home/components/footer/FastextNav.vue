<script setup lang="ts">
import { TtCol, TtRow, type TtColor } from '@teletext/ui'

interface NavLink { label: string; page: number; fg: TtColor }

const links: NavLink[] = [
  { label: '110', page: 110, fg: 'red' },
  { label: '135', page: 135, fg: 'green' },
  { label: 'šport', page: 200, fg: 'yellow' },
  { label: 'vysielame', page: 333, fg: 'cyan' },
]
</script>

<template>
  <TtRow :h="1">
    <TtCol v-for="item in links" :key="item.label" w="25%" :fg="item.fg" align="center" :link="item.page">{{ item.label }}</TtCol>
  </TtRow>
</template>
