<script setup lang="ts">
import { TtCol, TtRow, type TtColor } from '@teletext/ui'

defineProps<{ channel: string; time: string; title: string; fg: TtColor; page?: number }>()
</script>

<template>
  <TtRow>
    <TtCol :w="6">{{ channel }}</TtCol>
    <TtCol :w="6" :fg="fg">{{ time }}</TtCol>
    <TtCol>{{ title }}</TtCol>
    <TtCol v-if="page" :w="5" :fg="fg" :link="page">&gt;{{ page }}</TtCol>
  </TtRow>
</template>
