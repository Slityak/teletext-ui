<script setup lang="ts">
import { TtRow, type Size, type TtColor } from '@teletext/ui'
import ChannelCell from './ChannelCell.vue'

interface Channel { name: string; page: number; bg: TtColor; nameFg: TtColor; pageFg: TtColor; nameW: number; w?: Size }

// the last channel has no width: it takes what is left
const channels: Channel[] = [
  { name: 'U.N.A.S.', page: 370, bg: 'red', nameFg: 'yellow', pageFg: 'white', nameW: 9, w: '39%' },
  { name: 'DAJTO', page: 600, bg: 'cyan', nameFg: 'blue', pageFg: 'black', nameW: 6, w: '32%' },
  { name: 'DOMA', page: 800, bg: 'magenta', nameFg: 'blue', pageFg: 'white', nameW: 5 },
]
</script>

<template>
  <TtRow :h="1">
    <ChannelCell v-for="channel in channels" :key="channel.page" v-bind="channel" />
  </TtRow>
</template>
