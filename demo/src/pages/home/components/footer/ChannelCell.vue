<script setup lang="ts">
import { TtCol, TtRow, type Size, type TtColor } from '@teletext/ui'

defineProps<{ name: string; page: number; bg: TtColor; nameFg: TtColor; pageFg: TtColor; nameW: number; w?: Size }>()
</script>

<template>
  <TtRow :w="w" :bg="bg">
    <TtCol :w="2" />
    <TtCol :w="nameW" :fg="nameFg" :link="page">{{ name }}</TtCol>
    <TtCol :fg="pageFg" :link="page">{{ page }}</TtCol>
  </TtRow>
</template>
