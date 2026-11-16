<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'

defineProps<{ title: string; page: number }>()
</script>

<template>
  <TtCol :link="page">{{ title }}</TtCol>
  <TtRow>
    <TtCol />
    <TtCol :w="5" bg="black" fg="yellow" :px="1" :link="page">{{ page }}</TtCol>
    <TtCol :w="1" />
  </TtRow>
</template>
