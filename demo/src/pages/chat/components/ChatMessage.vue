<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'
import type { ChatMessageData } from '../messages'

defineProps<ChatMessageData>()
</script>

<template>
  <!-- justify="start": avatar and name keep their content width, the text takes the rest and wraps -->
  <TtRow justify="start" :gap="1">
    <TtCol v-if="avatar" :w="1" :bg="avatar" />
    <TtCol :fg="color">{{ name }}</TtCol>
    <TtCol grow>{{ text }}</TtCol>
    <TtCol :w="5" fg="green" align="right">{{ time }}</TtCol>
  </TtRow>
</template>
