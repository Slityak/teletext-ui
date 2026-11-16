<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'

defineProps<{ refreshed: string }>()

const buttons = ['szobák', 'raktár', ':)']
</script>

<template>
  <TtRow justify="start" :gap="1">
    <TtCol bg="blue" :px="1">{{ refreshed }}</TtCol>
    <TtCol v-for="label in buttons" :key="label" bg="blue" :px="1">{{ label }}</TtCol>
  </TtRow>
</template>
