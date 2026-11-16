<script setup lang="ts">
import { TtCol } from '@teletext/ui'

defineProps<{ to: number; label: string }>()
</script>

<template>
  <TtCol bg="yellow" fg="blue" :px="1" :link="to">{{ label }}</TtCol>
</template>
