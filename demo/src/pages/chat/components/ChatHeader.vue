<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'

defineProps<{ title: string; clock: string }>()
</script>

<template>
  <TtRow bg="blue" :px="1">
    <TtCol fg="yellow">{{ title }}</TtCol>
    <TtCol :w="6" align="right">{{ clock }}</TtCol>
  </TtRow>
</template>
