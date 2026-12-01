<script setup>
import { useI18n } from '@/i18n'

const { locale, locales, setLocale } = useI18n()
</script>

<template>
  <div class="lang" role="group" aria-label="Language">
    <button
      v-for="item in locales"
      :key="item.code"
      type="button"
      class="lang__btn t-mono"
      :class="{ 'is-active': locale === item.code }"
      :aria-pressed="locale === item.code"
      :lang="item.code"
      :title="item.name"
      @click="setLocale(item.code)"
    >
      {{ item.label }}
    </button>
  </div>
</template>

<style scoped>
.lang {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
}

.lang__btn {
  position: relative;
  padding: var(--space-2) var(--space-1);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-widest);
  color: var(--color-text-subtle);
  transition: color var(--dur-base) var(--ease-out);
}

.lang__btn + .lang__btn::before {
  content: '/';
  margin-right: var(--space-1);
  color: var(--color-border);
}

.lang__btn:hover,
.lang__btn.is-active {
  color: var(--color-text);
}
</style>
