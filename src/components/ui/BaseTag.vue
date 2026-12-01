<script setup>
defineProps({
  variant: {
    type: String,
    default: 'outline',
    validator: (v) => ['outline', 'solid', 'muted'].includes(v)
  }
})
</script>

<template>
  <span class="tag" :class="`tag--${variant}`"><slot /></span>
</template>

<style scoped>
.tag {
  display: inline-flex;
  align-items: center;
  height: 1.75rem;
  padding-inline: var(--space-3);
  font-family: var(--font-mono);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-wide);
  line-height: 1;
  white-space: nowrap;
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-full);
  color: var(--color-text-muted);
  transition:
    color var(--dur-base) var(--ease-out),
    border-color var(--dur-base) var(--ease-out);
}

.tag--outline:hover {
  color: var(--color-text);
  border-color: var(--color-border-strong);
}

.tag--solid {
  background-color: var(--color-text);
  border-color: var(--color-text);
  color: var(--color-bg);
}

.tag--muted {
  background-color: var(--color-surface-muted, var(--gray-100));
  border-color: transparent;
}
</style>
