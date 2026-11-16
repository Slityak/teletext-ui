<script setup lang="ts">
import { TtCol } from '@teletext/ui'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="212" title="TÖRÉSPONTOK">
    <DemoLabel>at: 60 oszloptól egymás mellett</DemoLabel>
    <TtCol :gap="1" :at="{ 60: { dir: 'row' } }">
      <TtCol bg="red" :px="1" :py="1">Egy</TtCol>
      <TtCol bg="green" fg="black" :px="1" :py="1">Kettő</TtCol>
      <TtCol bg="cyan" fg="black" :px="1" :py="1">Három</TtCol>
    </TtCol>
    <TtCol>Állítsd a cols értékét 60 fölé: a három doboz egy sorba kerül.</TtCol>
    <TtCol :at="{ 80: { bg: 'yellow', fg: 'black' } }">80 oszloptól ez a sor sárga hátteret kap.</TtCol>
  </DemoPage>
</template>
