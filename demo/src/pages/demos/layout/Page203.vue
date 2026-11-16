<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'
import DemoChip from '@/shared/components/DemoChip.vue'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="203" title="JUSTIFY">
    <TtCol>
      <DemoLabel>justify=start</DemoLabel>
      <TtRow justify="start" bg="blue">
        <DemoChip>A</DemoChip>
        <DemoChip bg="cyan">B</DemoChip>
        <DemoChip bg="green">C</DemoChip>
      </TtRow>
    </TtCol>
    <TtCol>
      <DemoLabel>justify=center</DemoLabel>
      <TtRow justify="center" bg="blue">
        <DemoChip>A</DemoChip>
        <DemoChip bg="cyan">B</DemoChip>
        <DemoChip bg="green">C</DemoChip>
      </TtRow>
    </TtCol>
    <TtCol>
      <DemoLabel>justify=end</DemoLabel>
      <TtRow justify="end" bg="blue">
        <DemoChip>A</DemoChip>
        <DemoChip bg="cyan">B</DemoChip>
        <DemoChip bg="green">C</DemoChip>
      </TtRow>
    </TtCol>
    <TtCol>
      <DemoLabel>justify=between</DemoLabel>
      <TtRow justify="between" bg="blue">
        <DemoChip>A</DemoChip>
        <DemoChip bg="cyan">B</DemoChip>
        <DemoChip bg="green">C</DemoChip>
      </TtRow>
    </TtCol>
    <TtCol>
      <DemoLabel>justify=around</DemoLabel>
      <TtRow justify="around" bg="blue">
        <DemoChip>A</DemoChip>
        <DemoChip bg="cyan">B</DemoChip>
        <DemoChip bg="green">C</DemoChip>
      </TtRow>
    </TtCol>
  </DemoPage>
</template>
