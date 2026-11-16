<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'

defineProps<{ page: number; title: string }>()
</script>

<template>
  <TtRow>
    <TtCol :w="5" fg="yellow" :link="page" :hover="{ fg: 'cyan' }">{{ page }}</TtCol>
    <TtCol :link="page" :hover="{ fg: 'cyan' }">{{ title }}</TtCol>
  </TtRow>
</template>
