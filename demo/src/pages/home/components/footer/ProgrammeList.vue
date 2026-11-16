<script setup lang="ts">
import type { TtColor } from '@teletext/ui'
import ProgrammeRow from './ProgrammeRow.vue'

interface Programme { channel: string; time: string; title: string; fg: TtColor; page?: number }

const programmes: Programme[] = [
  { channel: 'Mark', time: '10:50', title: 'Rodinné prípady', fg: 'yellow', page: 365 },
  { channel: 'Doma', time: '11:10', title: 'Kúsok zo mňa', fg: 'magenta', page: 831 },
  { channel: 'Dajto', time: '11:00', title: 'Aj múdry schybí', fg: 'cyan' },
]
</script>

<template>
  <ProgrammeRow v-for="item in programmes" :key="item.channel" v-bind="item" />
</template>
