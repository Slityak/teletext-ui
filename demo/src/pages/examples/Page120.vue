<script setup lang="ts">
import { TeletextPage, TtCol, TtRow } from '@teletext/ui'
</script>

<template>
  <TeletextPage :number="120">
    <TtRow bg="blue" :px="1">
      <TtCol w="60%" fg="yellow" double>KÉTOSZLOPOS OLDAL</TtCol>
      <TtCol w="40%" align="right" double>60 / 40</TtCol>
    </TtRow>
    <TtCol :h="1" />
    <TtRow grow :gap="1">
      <TtCol w="60%" bg="blue" :px="1" :py="1" :gap="1">
        <TtCol fg="yellow">Bal oszlop - 60%</TtCol>
        <TtCol>A szöveg a doboz szélességéhez tördelődik. Állítsd át a cols és a rows értékét: az elrendezés követi a rács méretét.</TtCol>
      </TtCol>
      <TtCol bg="yellow" fg="black" :px="1" :py="1" :gap="1">
        <TtCol fg="blue">Jobb oszlop - 40%</TtCol>
        <TtCol>Kitölti a maradék szélességet.</TtCol>
        <TtCol grow />
        <TtCol bg="black" fg="yellow" align="center" :link="100">&gt;100 Obsah</TtCol>
      </TtCol>
    </TtRow>
    <TtCol :h="1" />
    <TtRow :h="1">
      <TtCol bg="red" fg="yellow" align="center" :link="100">100</TtCol>
      <TtCol bg="green" fg="black" align="center" :link="110">110</TtCol>
      <TtCol bg="cyan" fg="blue" align="center" :link="199">199</TtCol>
    </TtRow>
  </TeletextPage>
</template>
