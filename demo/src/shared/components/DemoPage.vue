<script setup lang="ts">
import { TeletextPage, TtCol } from '@teletext/ui'
import BackLink from './BackLink.vue'
import TitleBar from './TitleBar.vue'

withDefaults(defineProps<{
  number: number
  title: string
  theme?: Record<string, string>
  back?: number
  backLabel?: string
}>(), { back: 200, backLabel: '200 Demók' })
</script>

<template>
  <TeletextPage :number="number" :theme="theme">
    <TtCol :h="1" />
    <TitleBar :title="title" :number="number" />
    <TtCol :h="1" />
    <TtCol :px="1" :gap="1">
      <slot />
    </TtCol>
    <TtCol grow />
    <BackLink :to="back" :label="backLabel" />
    <TtCol :h="1" />
  </TeletextPage>
</template>
