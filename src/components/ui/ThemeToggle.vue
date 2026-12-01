<script setup>
import { computed } from 'vue'
import { useTheme } from '@/composables/useTheme'
import { useI18n } from '@/i18n'

const { theme, toggleTheme } = useTheme()
const { t } = useI18n()

const isDark = computed(() => theme.value === 'dark')
const label = computed(() => (isDark.value ? t('common.themeToLight') : t('common.themeToDark')))
</script>

<template>
  <button type="button" class="theme-toggle" :aria-label="label" :title="label" @click="toggleTheme">
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
      <!-- Sun: visible in dark mode (action = go light) -->
      <g class="theme-toggle__sun" :class="{ 'is-on': isDark }">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
      </g>
      <!-- Moon: visible in light mode (action = go dark) -->
      <path
        class="theme-toggle__moon"
        :class="{ 'is-on': !isDark }"
        d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z"
        stroke-linejoin="round"
      />
    </svg>
  </button>
</template>

<style scoped>
.theme-toggle {
  display: grid;
  place-items: center;
  width: 2.5rem;
  height: 2.5rem;
  border-radius: var(--radius-full);
  color: var(--color-text-muted);
  transition:
    color var(--dur-base) var(--ease-out),
    background-color var(--dur-base) var(--ease-out);
}

.theme-toggle:hover {
  color: var(--color-text);
  background-color: var(--color-surface-muted);
}

.theme-toggle svg {
  overflow: visible;
}

.theme-toggle__sun,
.theme-toggle__moon {
  transform-origin: 12px 12px;
  transition:
    opacity var(--dur-base) var(--ease-out),
    transform var(--dur-slow) var(--ease-out);
}

.theme-toggle__sun:not(.is-on) {
  opacity: 0;
  transform: rotate(-90deg) scale(0.6);
}

.theme-toggle__moon:not(.is-on) {
  opacity: 0;
  transform: rotate(90deg) scale(0.6);
}
</style>
