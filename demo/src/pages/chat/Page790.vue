<script setup lang="ts">
import { TeletextPage, TtCol } from '@teletext/ui'
import ChatComposer from './components/ChatComposer.vue'
import ChatFooter from './components/ChatFooter.vue'
import ChatHeader from './components/ChatHeader.vue'
import ChatMessage from './components/ChatMessage.vue'
import ChatToolbar from './components/ChatToolbar.vue'
import { messages } from './messages'
</script>

<template>
  <TeletextPage :number="790">
    <ChatHeader title="Kocsma 6/38" clock="3:19" />
    <ChatComposer />
    <ChatToolbar refreshed="18:27:10" />
    <!-- newest first; messages that no longer fit are left out -->
    <TtCol grow clip>
      <ChatMessage v-for="(message, i) in messages" :key="i" v-bind="message" />
    </TtCol>
    <ChatFooter />
  </TeletextPage>
</template>
