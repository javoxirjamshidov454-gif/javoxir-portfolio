<script setup>
import { ref } from 'vue'

const model = defineModel({ type: String, default: '' })

defineProps({
  label: { type: String, required: true },
  placeholder: { type: String, default: '' },
  clearLabel: { type: String, default: 'Clear' }
})

const input = ref(null)
const clear = () => {
  model.value = ''
  input.value?.focus()
}
</script>

<template>
  <label class="search">
    <span class="sr-only">{{ label }}</span>
    <svg class="search__icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" />
      <path d="m16 16 4.5 4.5" stroke-linecap="round" />
    </svg>
    <input
      ref="input"
      v-model.trim="model"
      class="search__input"
      type="search"
      :placeholder="placeholder"
      autocomplete="off"
      spellcheck="false"
    />
    <button v-if="model" type="button" class="search__clear" :aria-label="clearLabel" @click="clear">
      <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path d="M6 6l12 12M18 6 6 18" />
      </svg>
    </button>
  </label>
</template>

<style scoped>
.search {
  position: relative;
  display: flex;
  align-items: center;
  width: 100%;
  border-bottom: var(--border-width) solid var(--color-border);
  transition: border-color var(--dur-base) var(--ease-out);
}

.search:focus-within {
  border-color: var(--color-border-strong);
}

.search__icon {
  flex-shrink: 0;
  color: var(--color-text-subtle);
}

.search__input {
  flex: 1;
  min-width: 0;
  height: 3rem;
  padding-inline: var(--space-3);
  font-size: var(--text-base);
  background: transparent;
  border: 0;
  outline: none;
}

.search__input::placeholder {
  color: var(--color-text-subtle);
}

.search__input::-webkit-search-cancel-button {
  display: none;
}

.search__clear {
  display: grid;
  place-items: center;
  width: 2rem;
  height: 2rem;
  color: var(--color-text-muted);
  border-radius: var(--radius-full);
  transition: background-color var(--dur-fast) var(--ease-out);
}

.search__clear:hover {
  background-color: var(--color-surface-muted);
  color: var(--color-text);
}
</style>
