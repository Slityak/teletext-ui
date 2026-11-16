<script setup lang="ts">
import { ref } from 'vue'
import { TeletextViewer } from '@teletext/ui'
import { pages } from '@/pages/registry'
import GridControls from './components/GridControls.vue'

const page = ref(100)
const cols = ref(40)
const rows = ref(25)
</script>

<template>
  <main class="app">
    <TeletextViewer v-model:page="page" :pages="pages" :cols="cols" :rows="rows" />
    <GridControls v-model:cols="cols" v-model:rows="rows" />
  </main>
</template>

<style lang="scss">
@use '../styles/app';
</style>
