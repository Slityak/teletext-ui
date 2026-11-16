<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'
import DemoLabel from '@/shared/components/DemoLabel.vue'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="214" title="HOVER ÉS FÓKUSZ">
    <DemoLabel>hover: egér alatt más szín</DemoLabel>
    <TtRow :gap="1">
      <TtCol :link="100" bg="blue" align="center" :py="1" :hover="{ bg: 'yellow', fg: 'black' }" :focus="{ bg: 'white', fg: 'red' }">100</TtCol>
      <TtCol :link="110" bg="blue" align="center" :py="1" :hover="{ bg: 'yellow', fg: 'black' }" :focus="{ bg: 'white', fg: 'red' }">110</TtCol>
      <TtCol :link="120" bg="blue" align="center" :py="1" :hover="{ bg: 'yellow', fg: 'black' }" :focus="{ bg: 'white', fg: 'red' }">120</TtCol>
      <TtCol :link="199" bg="blue" align="center" :py="1" :hover="{ bg: 'yellow', fg: 'black' }" :focus="{ bg: 'white', fg: 'red' }">199</TtCol>
    </TtRow>
    <TtCol>Vidd az egeret egy gomb fölé, vagy lépkedj a Tab billentyűvel. Az Enter megnyitja a kijelölt oldalt.</TtCol>
    <DemoLabel>focus nélkül az alap kiemelés fehér</DemoLabel>
    <TtRow :gap="1">
      <TtCol :link="201">201</TtCol>
      <TtCol :link="202">202</TtCol>
      <TtCol :link="203">203</TtCol>
    </TtRow>
  </DemoPage>
</template>
