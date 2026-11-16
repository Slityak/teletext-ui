<script setup lang="ts">
import { TtCol } from '@teletext/ui'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="211" title="NOWRAP ÉS PRE">
    <DemoLabel>nowrap, w=20: a szöveg kilóg a dobozból</DemoLabel>
    <TtCol nowrap :w="20" bg="blue">Ez a sor nem törik meg soha</TtCol>
    <DemoLabel>pre: a szóközök és sortörések megmaradnak</DemoLabel>
    <TtCol pre bg="blue" :text="'Mark     10:50\nDoma     11:10\n  Dajto  11:00'" />
  </DemoPage>
</template>
