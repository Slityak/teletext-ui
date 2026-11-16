<script setup lang="ts">
import { TtCol } from '@teletext/ui'
import DemoChip from '@/shared/components/DemoChip.vue'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="217" title="TÉMA" :theme="{ accent: 'yellow', surface: 'blue', ink: 'white', alert: 'red' }">
    <DemoLabel>theme: saját színnevek az oldalon</DemoLabel>
    <TtCol fg="accent">fg=accent</TtCol>
    <TtCol bg="surface" fg="ink" :px="1" :py="1">bg=surface fg=ink</TtCol>
    <DemoChip bg="alert" fg="ink">bg=alert</DemoChip>
    <TtCol>A neveket a TeletextPage theme propja oldja fel a nyolc alapszínre vagy tetszőleges CSS színre.</TtCol>
  </DemoPage>
</template>
