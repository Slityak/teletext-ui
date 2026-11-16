<script setup lang="ts">
import { TtCol, type TtColor } from '@teletext/ui'

withDefaults(defineProps<{ bg?: TtColor; fg?: TtColor }>(), { bg: 'yellow', fg: 'black' })
</script>

<template>
  <TtCol :bg="bg" :fg="fg" :px="1"><slot /></TtCol>
</template>
