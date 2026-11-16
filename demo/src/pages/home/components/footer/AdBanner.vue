<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'

const page = 552
</script>

<template>
  <TtRow :h="2" fg="green">
    <TtCol :w="1" />
    <TtCol :w="9" double :link="page">EDYMAX</TtCol>
    <TtCol :w="4" double :link="page">-</TtCol>
    <TtCol double :link="page">OKAMŽITÁ PRÁCA</TtCol>
    <TtCol :w="9" bg="green" fg="black" align="center" double :link="page">{{ page }}</TtCol>
  </TtRow>
</template>
