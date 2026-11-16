<script setup lang="ts">
import { TtCol } from '@teletext/ui'
import DemoPage from '@/shared/components/DemoPage.vue'
</script>

<template>
  <DemoPage :number="201" title="PADDING ÉS MARGIN">
    <TtCol bg="blue" :pl="4">pl=4</TtCol>
    <TtCol bg="blue" :pr="4" align="right">pr=4</TtCol>
    <TtCol bg="red" :pt="1" :pb="1" :pl="2">pt=1 pb=1 pl=2</TtCol>
    <TtCol bg="green" fg="black" :ml="6" :mr="6">ml=6 mr=6</TtCol>
    <TtCol bg="magenta" :mt="1">mt=1</TtCol>
    <TtCol bg="yellow" fg="black" :w="20" mx="auto" align="center">w=20 mx=auto</TtCol>
  </DemoPage>
</template>
