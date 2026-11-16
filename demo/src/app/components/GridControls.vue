<script setup lang="ts">
const cols = defineModel<number>('cols', { required: true })
const rows = defineModel<number>('rows', { required: true })
</script>

<template>
  <form class="grid-controls" @submit.prevent>
    <label class="grid-controls__field">
      Oszlopok
      <input v-model.number="cols" class="grid-controls__input" type="number" min="20" max="120" />
    </label>
    <label class="grid-controls__field">
      Sorok
      <input v-model.number="rows" class="grid-controls__input" type="number" min="5" max="60" />
    </label>
    <p class="grid-controls__hint">Oldalszám: 3 számjegy · ↑ ↓ lapozás · Tab / Enter: linkek</p>
  </form>
</template>

<style scoped lang="scss">
@use '../../styles/variables' as *;

.grid-controls {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: center;
  gap: 12px 24px;
  font-size: 13px;

  &__field {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__input {
    width: 72px;
    height: 44px;
    padding: 0 8px;
    box-sizing: border-box;
    border: 0;
    background: #000000;
    color: $app-accent;
    font: inherit;
    font-size: 16px;
  }

  &__hint {
    flex-basis: 100%;
    margin: 0;
    text-align: center;
  }
}
</style>
