<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'

const shortcuts = [
  { label: 'Z domova', page: 110 },
  { label: 'Zo sveta', page: 135 },
]
</script>

<template>
  <TtCol :w="14" :h="2.33" bg="black" :px="1">
    <TtRow v-for="item in shortcuts" :key="item.page">
      <TtCol :w="9" fg="cyan" :link="item.page">{{ item.label }}</TtCol>
      <TtCol fg="yellow" :link="item.page">{{ item.page }}</TtCol>
    </TtRow>
  </TtCol>
</template>
