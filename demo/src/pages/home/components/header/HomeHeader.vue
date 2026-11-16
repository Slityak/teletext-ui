<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'
import NameDay from './NameDay.vue'
</script>

<template>
  <TtRow :h="5" :gap="1">
    <TtCol w="55%">
      <!-- logo boxes; the lettering comes from MtextLogo -->
      <TtRow :h="2.33">
        <TtCol :w="8" bg="blue" />
        <TtCol bg="yellow" />
      </TtRow>
      <TtCol :h="0.67" />
      <TtCol :link="333">práve vysielame &gt; 333</TtCol>
      <TtCol :h="0.33" />
      <TtCol :h="0.67" bg="yellow" />
    </TtCol>
    <TtCol>
      <TtRow>
        <TtCol :w="1" />
        <TtCol :w="7" fg="red" :link="200">OBSAH</TtCol>
        <TtCol>101-106</TtCol>
      </TtRow>
      <TtCol :h="0.33" />
      <NameDay name="GERTRÚDA" />
    </TtCol>
  </TtRow>
</template>
