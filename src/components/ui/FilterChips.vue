<script setup>
// Single-select chip group. options: [{ value, label, count? }]
const model = defineModel({ type: String, required: true })

defineProps({
  options: { type: Array, required: true },
  label: { type: String, required: true }
})
</script>

<template>
  <div class="chips" role="group" :aria-label="label">
    <button
      v-for="option in options"
      :key="option.value"
      type="button"
      class="chip"
      :class="{ 'is-active': model === option.value }"
      :aria-pressed="model === option.value"
      @click="model = option.value"
    >
      <span>{{ option.label }}</span>
      <span v-if="option.count != null" class="chip__count t-mono">{{ option.count }}</span>
    </button>
  </div>
</template>

<style scoped>
.chips {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.chip {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  height: 2.375rem;
  padding-inline: var(--space-4);
  font-size: var(--text-sm);
  white-space: nowrap;
  color: var(--color-text-muted);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-full);
  transition:
    color var(--dur-base) var(--ease-out),
    background-color var(--dur-base) var(--ease-out),
    border-color var(--dur-base) var(--ease-out);
}

.chip:hover {
  color: var(--color-text);
  border-color: var(--color-border-strong);
}

.chip.is-active {
  color: var(--color-bg);
  background-color: var(--color-text);
  border-color: var(--color-text);
}

.chip__count {
  font-size: var(--text-2xs);
  opacity: 0.6;
}

/* Mobile: single scrollable row instead of tall wrapping */
@media (max-width: 767px) {
  .chips {
    flex-wrap: nowrap;
    overflow-x: auto;
    margin-inline: calc(var(--container-pad) * -1);
    padding-inline: var(--container-pad);
    scrollbar-width: none;
  }
  .chips::-webkit-scrollbar {
    display: none;
  }
}
</style>
