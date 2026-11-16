<script setup lang="ts">
import { TeletextPage, TtCol, TtRow } from '@teletext/ui'
import BackLink from '@/shared/components/BackLink.vue'
import TitleBar from '@/shared/components/TitleBar.vue'
</script>

<template>
  <TeletextPage :number="110">
    <TtCol :h="1" />
    <TitleBar title="SPRÁVY" :number="110" />
    <TtCol :h="2" />
    <TtRow :px="1">
      <TtCol :link="112">Slováci by nemali byť na palube</TtCol>
      <TtCol :w="5" fg="yellow" align="right" :link="112">&gt;112</TtCol>
    </TtRow>
    <TtCol :h="1" />
    <TtRow :px="1">
      <TtCol :link="136">Zrútilo sa egyptské lietadlo</TtCol>
      <TtCol :w="5" fg="yellow" align="right" :link="136">&gt;136</TtCol>
    </TtRow>
    <TtCol grow />
    <BackLink :to="100" label="100 Obsah" />
    <TtCol :h="1" />
  </TeletextPage>
</template>
