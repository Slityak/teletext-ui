<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'
import type { AnonMessageData } from '../anonMessages'

defineProps<AnonMessageData>()
</script>

<template>
  <!-- time and name keep their content width, the text takes the rest and wraps -->
  <TtRow justify="start" :gap="1">
    <TtCol :w="5" fg="green">{{ time }}</TtCol>
    <TtCol fg="yellow">{{ name }}:</TtCol>
    <TtCol grow>{{ text }}</TtCol>
  </TtRow>
</template>
