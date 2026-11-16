<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="216" title="KERET ÉS ELVÁLASZTÓ">
    <TtCol border="yellow" :px="1">border=yellow</TtCol>
    <TtCol border="white" divide="cyan" :gap="1" :px="1" bg="blue">
      <TtCol>Správy</TtCol>
      <TtCol>Počasie</TtCol>
      <TtCol>Šport</TtCol>
    </TtCol>
    <TtRow divide="red" :gap="1">
      <TtCol align="center">egy</TtCol>
      <TtCol align="center">kettő</TtCol>
      <TtCol align="center">három</TtCol>
    </TtRow>
  </DemoPage>
</template>
