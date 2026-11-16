<script setup lang="ts">
import { TtCol, TtRow, type TtColor } from '@teletext/ui'

defineProps<{ label: string; page: number; fg: TtColor; numberBg?: TtColor }>()
</script>

<template>
  <TtRow :fg="fg">
    <TtCol :w="2" />
    <TtCol :link="page">{{ label }}</TtCol>
    <TtCol :w="6" :px="1" :bg="numberBg" :link="page">{{ page }}</TtCol>
  </TtRow>
</template>
