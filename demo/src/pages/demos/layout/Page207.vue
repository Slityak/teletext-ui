<script setup lang="ts">
import { TtRow } from '@teletext/ui'
import DemoChip from '@/shared/components/DemoChip.vue'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="207" title="SORTÖRŐ SOR">
    <DemoLabel>wrap gap=1: ami nem fér ki, új sorba kerül</DemoLabel>
    <TtRow wrap :gap="1">
      <DemoChip>Správy</DemoChip>
      <DemoChip bg="cyan">Počasie</DemoChip>
      <DemoChip bg="green">Šport</DemoChip>
      <DemoChip bg="white">Markíza</DemoChip>
      <DemoChip>Ekonomika</DemoChip>
      <DemoChip bg="cyan">Trh práce</DemoChip>
      <DemoChip bg="green">TOP ASTRO</DemoChip>
      <DemoChip bg="white">Relax</DemoChip>
      <DemoChip>Chat24</DemoChip>
      <DemoChip bg="cyan">Doma</DemoChip>
      <DemoChip bg="green">Dajto</DemoChip>
      <DemoChip bg="white">Program</DemoChip>
    </TtRow>
    <DemoLabel>wrap + justify=center</DemoLabel>
    <TtRow wrap :gap="1" justify="center">
      <DemoChip bg="blue" fg="white">egy</DemoChip>
      <DemoChip bg="blue" fg="white">kettő</DemoChip>
      <DemoChip bg="blue" fg="white">három</DemoChip>
      <DemoChip bg="blue" fg="white">négy</DemoChip>
      <DemoChip bg="blue" fg="white">öt</DemoChip>
      <DemoChip bg="blue" fg="white">hat</DemoChip>
      <DemoChip bg="blue" fg="white">hét</DemoChip>
      <DemoChip bg="blue" fg="white">nyolc</DemoChip>
      <DemoChip bg="blue" fg="white">kilenc</DemoChip>
      <DemoChip bg="blue" fg="white">tíz</DemoChip>
    </TtRow>
  </DemoPage>
</template>
