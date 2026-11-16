<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="205" title="ARÁNYOS GROW, TÖRTEK">
    <DemoLabel>grow=1 / grow=2 / grow=3</DemoLabel>
    <TtRow>
      <TtCol :grow="1" bg="red" align="center">1</TtCol>
      <TtCol :grow="2" bg="green" fg="black" align="center">2</TtCol>
      <TtCol :grow="3" bg="cyan" fg="black" align="center">3</TtCol>
    </TtRow>
    <DemoLabel>w=1/3 és w=2/3</DemoLabel>
    <TtRow>
      <TtCol w="1/3" bg="magenta" align="center">1/3</TtCol>
      <TtCol w="2/3" bg="yellow" fg="black" align="center">2/3</TtCol>
    </TtRow>
    <DemoLabel>w=1/4, w=1/2, a maradék grow</DemoLabel>
    <TtRow>
      <TtCol w="1/4" bg="red" align="center">1/4</TtCol>
      <TtCol w="1/2" bg="white" fg="black" align="center">1/2</TtCol>
      <TtCol bg="blue" align="center">grow</TtCol>
    </TtRow>
  </DemoPage>
</template>
