<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'

defineProps<{ nick: string }>()
</script>

<template>
  <TtRow justify="start" :gap="1">
    <TtCol>te:</TtCol>
    <TtCol fg="yellow">{{ nick }}</TtCol>
    <TtCol bg="blue" :px="1">szobák</TtCol>
  </TtRow>
</template>
