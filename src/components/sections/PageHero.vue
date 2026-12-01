<script setup>
// Opening block used at the top of every inner page.
import BaseContainer from '@/components/ui/BaseContainer.vue'

defineProps({
  index: { type: String, default: '' },
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  lead: { type: String, default: '' }
})
</script>

<template>
  <section class="page-hero">
    <BaseContainer>
      <div class="page-hero__meta">
        <span v-if="index" class="t-mono">{{ index }}</span>
        <span v-if="eyebrow" class="t-eyebrow">{{ eyebrow }}</span>
      </div>

      <h1 class="page-hero__title t-h1">
        <slot name="title">{{ title }}</slot>
      </h1>

      <div v-if="lead || $slots.default" class="page-hero__footer">
        <p v-if="lead" class="t-lead">{{ lead }}</p>
        <slot />
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.page-hero {
  padding-top: calc(var(--header-h) + clamp(var(--space-16), 10vw, var(--space-32)));
  padding-bottom: var(--section-space-sm);
  border-bottom: var(--border-width) solid var(--color-border);
}

.page-hero__meta {
  display: flex;
  align-items: center;
  gap: var(--space-4);
  margin-bottom: var(--space-8);
}

.page-hero__title {
  max-width: 14ch;
}

.page-hero__footer {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-8);
  margin-top: clamp(var(--space-10), 6vw, var(--space-20));
}
</style>
