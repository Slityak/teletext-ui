<script setup lang="ts">
import { TtCol, TtRow } from '@teletext/ui'

/** `avatar`: show the user's avatar box before the input field */
withDefaults(defineProps<{ avatar?: boolean }>(), { avatar: true })
</script>

<template>
  <TtRow :gap="1">
    <TtCol v-if="avatar" :w="3" bg="cyan" fg="black" align="center">A</TtCol>
    <!-- empty input field -->
    <TtCol bg="white" />
    <TtCol :w="8" bg="yellow" fg="black" align="center">Küldés</TtCol>
  </TtRow>
</template>
