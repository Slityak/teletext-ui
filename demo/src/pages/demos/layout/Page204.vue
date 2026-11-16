<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'
import DemoChip from '@/shared/components/DemoChip.vue'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="204" title="ITEMS ÉS SELF">
    <DemoLabel>sor, h=5: self=start / center / end / stretch</DemoLabel>
    <TtRow :h="5" bg="blue" :gap="1" :px="1">
      <TtCol self="start" bg="red" fg="white" align="center">start</TtCol>
      <TtCol self="center" bg="green" fg="black" align="center">center</TtCol>
      <TtCol self="end" bg="cyan" fg="black" align="center">end</TtCol>
      <TtCol self="stretch" bg="yellow" fg="black" align="center">stretch</TtCol>
    </TtRow>
    <DemoLabel>oszlop, items=center, egy elem self=end</DemoLabel>
    <TtCol items="center" bg="blue">
      <DemoChip>items=center</DemoChip>
      <DemoChip bg="cyan">ez is</DemoChip>
      <TtCol self="end" bg="green" fg="black" :px="1">self=end</TtCol>
    </TtCol>
  </DemoPage>
</template>
