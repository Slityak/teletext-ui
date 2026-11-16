<script setup lang="ts">
import { TtCol, type TtColor } from '@teletext/ui'
import MenuItem from './MenuItem.vue'

interface Item { label: string; page: number; fg: TtColor; numberBg?: TtColor }

const items: Item[] = [
  { label: 'Počasie', page: 160, fg: 'blue' },
  { label: 'Šport', page: 200, fg: 'black' },
  { label: 'Markíza', page: 300, fg: 'blue', numberBg: 'white' },
  { label: 'Ekonomika', page: 500, fg: 'black' },
  { label: 'Trh práce', page: 550, fg: 'blue' },
  { label: 'TOP ASTRO', page: 660, fg: 'red' },
  { label: 'Relax', page: 750, fg: 'magenta' },
  { label: 'Chat24', page: 790, fg: 'red' },
]
</script>

<template>
  <TtCol w="44%">
    <MenuItem label="Správy" :page="110" fg="white" />
    <TtCol grow bg="yellow">
      <MenuItem v-for="item in items" :key="item.page" v-bind="item" />
    </TtCol>
    <TtCol :h="0.33" />
  </TtCol>
</template>
