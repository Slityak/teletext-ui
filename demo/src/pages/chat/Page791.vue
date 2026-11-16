<script setup lang="ts">
import { TeletextPage, TtCol } from '@teletext/ui'
import { anonMessages } from './anonMessages'
import AnonMessage from './components/AnonMessage.vue'
import AnonToolbar from './components/AnonToolbar.vue'
import ChatComposer from './components/ChatComposer.vue'
import ChatHeader from './components/ChatHeader.vue'
</script>

<template>
  <TeletextPage :number="791">
    <ChatHeader title="Anonim" clock="4:15" />
    <ChatComposer :avatar="false" />
    <AnonToolbar nick="fas" />
    <!-- newest first; messages that no longer fit are left out -->
    <TtCol grow clip>
      <AnonMessage v-for="(message, i) in anonMessages" :key="i" v-bind="message" />
    </TtCol>
  </TeletextPage>
</template>
