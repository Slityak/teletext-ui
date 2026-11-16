<script setup lang="ts">
import { TtCol } from '@teletext/ui'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="209" title="CSONKÍTÁS">
    <DemoLabel>truncate</DemoLabel>
    <TtCol truncate>A teletext oldal negyven oszlopból és huszonöt sorból áll, a szöveg a doboz szélességéhez igazodik.</TtCol>
    <DemoLabel>clamp=2</DemoLabel>
    <TtCol :clamp="2">A teletext oldal negyven oszlopból és huszonöt sorból áll, a szöveg a doboz szélességéhez igazodik.</TtCol>
    <DemoLabel>clamp=3, w=24</DemoLabel>
    <TtCol :clamp="3" :w="24" bg="blue">A teletext oldal negyven oszlopból és huszonöt sorból áll, a szöveg a doboz szélességéhez igazodik.</TtCol>
  </DemoPage>
</template>
