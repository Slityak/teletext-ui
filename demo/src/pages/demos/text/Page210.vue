<script setup lang="ts">
import { TtCol } from '@teletext/ui'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="210" title="SORKIZÁRÁS, NAGYBETŰ">
    <DemoLabel>align=justify</DemoLabel>
    <TtCol align="justify" bg="blue" :px="1">A teletext oldal negyven oszlopból és huszonöt sorból áll, a szöveg a doboz szélességéhez igazodik. A teletext oldal negyven oszlopból és huszonöt sorból áll, a szöveg a doboz szélességéhez igazodik.</TtCol>
    <DemoLabel>upper</DemoLabel>
    <TtCol upper>árvíztűrő tükörfúrógép</TtCol>
  </DemoPage>
</template>
