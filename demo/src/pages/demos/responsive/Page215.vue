<script setup lang="ts">
import { TtCol } from '@teletext/ui'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="215" title="ELREJTÉS">
    <TtCol>Ez a sor mindig látszik.</TtCol>
    <TtCol hidden>hidden: ez nem látszik</TtCol>
    <TtCol hidden bg="green" fg="black" :at="{ 60: { hidden: false } }">Csak 60 oszloptól látszik.</TtCol>
    <TtCol bg="red" :at="{ 60: { hidden: true } }">Csak 60 oszlop alatt látszik.</TtCol>
    <TtCol>Az elrejtett dobozok helyet sem foglalnak.</TtCol>
  </DemoPage>
</template>
