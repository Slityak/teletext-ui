<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="213" title="KONTÉNER-LEKÉRDEZÉS">
    <DemoLabel>cq: a doboz saját szélessége dönt</DemoLabel>
    <TtRow :gap="1">
      <TtCol w="30%" bg="blue" :gap="1" :cq="{ 20: { dir: 'row' } }">
        <TtCol bg="yellow" fg="black" align="center" :py="1">KÉP</TtCol>
        <TtCol>Keskeny kártya: egymás alatt</TtCol>
      </TtCol>
      <TtCol bg="blue" :gap="1" :cq="{ 20: { dir: 'row' } }">
        <TtCol bg="yellow" fg="black" align="center" :py="1" :w="9">KÉP</TtCol>
        <TtCol>Széles kártya: a kép és a szöveg egymás mellett</TtCol>
      </TtCol>
    </TtRow>
    <TtCol>Ugyanaz a komponens kétszer; 20 cella szélességtől sorba rendeződik.</TtCol>
  </DemoPage>
</template>
