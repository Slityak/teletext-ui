<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'

defineProps<{ title: string; number: number }>()
</script>

<template>
  <TtRow bg="blue" :px="1">
    <TtCol double>{{ title }}</TtCol>
    <TtCol :w="5" fg="yellow" align="right" double>{{ number }}</TtCol>
  </TtRow>
</template>
