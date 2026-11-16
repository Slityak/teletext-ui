<script setup lang="ts">
import { TtCol } from '@teletext/ui'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="208" title="ABSZOLÚT POZÍCIÓ">
    <DemoLabel>abs + left/right/top/bottom + z</DemoLabel>
    <TtCol :h="10" bg="blue" :px="1" :py="1">
      <TtCol>Szülő doboz</TtCol>
      <TtCol abs :right="1" :top="0" bg="red" fg="yellow" :px="1" flash>ÚJ</TtCol>
      <TtCol abs :left="4" :top="3" :w="14" :h="3" bg="yellow" fg="black" :px="1" :z="1">z=1</TtCol>
      <TtCol abs :left="10" :top="4" :w="14" :h="3" bg="cyan" fg="black" :px="1" :z="2">z=2</TtCol>
      <TtCol abs :left="0" :right="0" :bottom="0" bg="green" fg="black" align="center">left=0 right=0 bottom=0</TtCol>
    </TtCol>
  </DemoPage>
</template>
