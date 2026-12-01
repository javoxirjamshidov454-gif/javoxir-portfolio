<script setup>
// Three-segment meter: learning (1) · familiar (2) · proficient (3)
import { computed } from 'vue'
import { LEVELS } from '@/data/techStack'

const props = defineProps({
  level: {
    type: String,
    required: true,
    validator: (v) => LEVELS.includes(v)
  },
  label: { type: String, default: '' },
  showLabel: { type: Boolean, default: true }
})

const filled = computed(() => LEVELS.indexOf(props.level) + 1)
</script>

<template>
  <span class="level" :class="`level--${level}`">
    <span class="level__bars" aria-hidden="true">
      <span v-for="n in LEVELS.length" :key="n" class="level__bar" :class="{ 'is-on': n <= filled }" />
    </span>
    <span :class="showLabel ? 'level__label t-mono' : 'sr-only'">{{ label }}</span>
  </span>
</template>

<style scoped>
.level {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.level__bars {
  display: inline-flex;
  gap: 3px;
}

.level__bar {
  width: 0.875rem;
  height: 3px;
  border-radius: 1px;
  background-color: var(--color-border);
  transition: background-color var(--dur-base) var(--ease-out);
}

.level__bar.is-on {
  background-color: var(--color-text);
}

.level__label {
  font-size: var(--text-2xs);
  color: var(--color-text-subtle);
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
  line-height: 1;
}
</style>
