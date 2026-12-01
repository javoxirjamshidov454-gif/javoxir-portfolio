<script setup>
defineProps({
  tone: {
    type: String,
    default: 'available',
    validator: (v) => ['available', 'busy'].includes(v)
  }
})
</script>

<template>
  <span class="status" :class="`status--${tone}`">
    <span class="status__dot" aria-hidden="true" />
    <span class="status__text"><slot /></span>
  </span>
</template>

<style scoped>
.status {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  height: 2rem;
  padding-inline: var(--space-3) var(--space-4);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-full);
  background-color: var(--color-surface);
}

.status__dot {
  position: relative;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: var(--status-color);
}

.status__dot::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-color: var(--status-color);
  animation: status-pulse 2.4s var(--ease-out) infinite;
}

.status--available { --status-color: var(--color-success); }
.status--busy { --status-color: var(--gray-400); }

@keyframes status-pulse {
  0% { transform: scale(1); opacity: 0.6; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .status__dot::after { animation: none; }
}
</style>
