<script setup>
import { useI18n } from '@/i18n'

defineProps({
  open: { type: Boolean, default: false },
  controls: { type: String, required: true }
})
defineEmits(['toggle'])

const { t } = useI18n()
</script>

<template>
  <button
    class="menu-toggle"
    :class="{ 'is-open': open }"
    type="button"
    :aria-expanded="open"
    :aria-controls="controls"
    @click="$emit('toggle')"
  >
    <span class="sr-only">{{ open ? t('nav.close') : t('nav.menu') }}</span>
    <span class="menu-toggle__label t-mono" aria-hidden="true">{{ open ? t('nav.close') : t('nav.menu') }}</span>
    <span class="menu-toggle__icon" aria-hidden="true">
      <span />
      <span />
    </span>
  </button>
</template>

<style scoped>
.menu-toggle {
  display: inline-flex;
  align-items: center;
  gap: var(--space-3);
  height: 2.75rem;
  padding-inline: var(--space-1);
}

.menu-toggle__label {
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
}

.menu-toggle__icon {
  position: relative;
  width: 1.5rem;
  height: 0.625rem;
}

.menu-toggle__icon span {
  position: absolute;
  left: 0;
  width: 100%;
  height: 1px;
  background-color: currentColor;
  transition:
    transform var(--dur-base) var(--ease-out),
    top var(--dur-base) var(--ease-out);
}

.menu-toggle__icon span:first-child { top: 0; }
.menu-toggle__icon span:last-child { top: 100%; }

.is-open .menu-toggle__icon span:first-child {
  top: 50%;
  transform: rotate(45deg);
}
.is-open .menu-toggle__icon span:last-child {
  top: 50%;
  transform: rotate(-45deg);
}
</style>
