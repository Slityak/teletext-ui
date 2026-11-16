<script setup lang="ts">
import { TtCol } from '@teletext/ui'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="206" title="MIN ÉS MAX MÉRET">
    <DemoLabel>max-w=24</DemoLabel>
    <TtCol :max-w="24" bg="blue">Legfeljebb huszonnégy cella széles.</TtCol>
    <DemoLabel>w=10% min-w=16</DemoLabel>
    <TtCol w="10%" :min-w="16" bg="red">legalább 16</TtCol>
    <DemoLabel>min-h=3</DemoLabel>
    <TtCol :min-h="3" bg="green" fg="black" :px="1">rövid</TtCol>
    <DemoLabel>max-h=2</DemoLabel>
    <TtCol :max-h="2" bg="magenta">A teletext oldal negyven oszlopból és huszonöt sorból áll, a szöveg a doboz szélességéhez igazodik.</TtCol>
  </DemoPage>
</template>
