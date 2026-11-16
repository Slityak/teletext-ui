<script setup lang="ts">
import { TtCol, TtGrid } from '@teletext/ui'
import DemoChip from '@/shared/components/DemoChip.vue'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="202" title="GRID">
    <DemoLabel>cols=3 gap=1, span=2 és span=3</DemoLabel>
    <TtGrid :cols="3" :gap="1">
      <DemoChip bg="red" fg="white">1</DemoChip>
      <DemoChip bg="green">2</DemoChip>
      <DemoChip bg="cyan">3</DemoChip>
      <TtCol :span="2" bg="yellow" fg="black" :px="1">span=2</TtCol>
      <DemoChip bg="magenta" fg="white">6</DemoChip>
      <TtCol :span="3" bg="white" fg="black" :px="1" align="center">span=3</TtCol>
    </TtGrid>
    <DemoLabel>cols=4, két soros cellák</DemoLabel>
    <TtGrid :cols="4">
      <TtCol bg="red" align="center" :py="1">A</TtCol>
      <TtCol bg="blue" align="center" :py="1">B</TtCol>
      <TtCol bg="red" align="center" :py="1">C</TtCol>
      <TtCol bg="blue" align="center" :py="1">D</TtCol>
      <TtCol bg="red" align="center" :py="1">E</TtCol>
      <TtCol bg="blue" align="center" :py="1">F</TtCol>
      <TtCol bg="red" align="center" :py="1">G</TtCol>
      <TtCol bg="blue" align="center" :py="1">H</TtCol>
    </TtGrid>
  </DemoPage>
</template>
