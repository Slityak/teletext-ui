<script setup lang="ts">
import { TtCol } from '@teletext/ui'
import NewsItem from './NewsItem.vue'
import NewsShortcuts from './NewsShortcuts.vue'

const headlines = [
  { title: 'Slováci by nemali byť na palube', page: 112 },
  { title: 'Zrútilo sa egyptské lietadlo', page: 136 },
]
</script>

<template>
  <TtCol>
    <TtCol :h="1" />
    <NewsItem v-for="item in headlines" :key="item.page" :title="item.title" :page="item.page" />
    <NewsShortcuts />
  </TtCol>
</template>
