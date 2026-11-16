<script setup lang="ts">
import { TeletextPage, TtCol, TtMosaic, TtRow } from '@teletext/ui'
import BackLink from '@/shared/components/BackLink.vue'
</script>

<template>
  <TeletextPage :number="199">
    <TtCol :h="1" />
    <TtCol :px="1" fg="yellow" double>TESZTOLDAL</TtCol>
    <TtCol :h="1" />
    <TtRow :h="2">
      <TtCol bg="black" />
      <TtCol bg="red" />
      <TtCol bg="green" />
      <TtCol bg="yellow" />
      <TtCol bg="blue" />
      <TtCol bg="magenta" />
      <TtCol bg="cyan" />
      <TtCol bg="white" />
    </TtRow>
    <TtCol :h="1" />
    <TtCol :px="1" :gap="1">
      <TtCol>áéíóöőúüű ÁÉÍÓÖŐÚÜŰ</TtCol>
      <TtCol fg="cyan">ľščťžýäôňďŕĺ ĽŠČŤŽÝ</TtCol>
      <TtCol fg="green" double>DUPLA MAGASSÁG</TtCol>
      <TtCol :w="16" bg="yellow" fg="red" align="center" flash>VILLOGÓ SZÖVEG</TtCol>
    </TtCol>
    <TtCol :h="2" />
    <TtRow :h="2">
      <TtCol :w="12.5" />
      <TtCol :w="8" :h="1.33" bg="cyan" />
    </TtRow>
    <TtCol grow />
    <BackLink :to="100" label="100 Obsah" />
    <TtCol :h="1" />

    <!-- absolutely positioned mosaic art -->
    <TtMosaic :x="1" :y="17" fg="magenta"
      :rows="[
        '#.#.#.#.#.#.#.#.',
        '.#.#.#.#.#.#.#.#',
        '#.#.#.#.#.#.#.#.',
        '.#.#.#.#.#.#.#.#',
        '#.#.#.#.#.#.#.#.',
        '.#.#.#.#.#.#.#.#',
      ]" />
  </TeletextPage>
</template>
