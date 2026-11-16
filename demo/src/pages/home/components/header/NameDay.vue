<script setup lang="ts">
import { TtCol } from '@teletext/ui'

defineProps<{ name: string }>()
</script>

<template>
  <TtCol grow bg="red" :py="0.67">
    <TtCol align="center">Meniny má</TtCol>
    <TtCol align="center" fg="yellow">{{ name }}</TtCol>
  </TtCol>
</template>
