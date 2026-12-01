<script setup>
// Editorial section header:
//   01 — EYEBROW ─────────────────────────────
//   Large serif title                [actions]
//   Optional description
defineProps({
  index: { type: String, default: '' },
  eyebrow: { type: String, default: '' },
  title: { type: String, required: true },
  description: { type: String, default: '' },
  as: { type: String, default: 'h2' }
})
</script>

<template>
  <header class="section-heading">
    <div v-if="index || eyebrow" class="section-heading__meta">
      <span v-if="index" class="t-mono">{{ index }}</span>
      <span v-if="eyebrow" class="t-eyebrow">{{ eyebrow }}</span>
      <span class="section-heading__rule" aria-hidden="true" />
    </div>

    <div class="section-heading__body">
      <div class="section-heading__text">
        <component :is="as" class="t-h2">
          <slot name="title">{{ title }}</slot>
        </component>
        <p v-if="description" class="t-lead">{{ description }}</p>
      </div>

      <div v-if="$slots.actions" class="section-heading__actions">
        <slot name="actions" />
      </div>
    </div>
  </header>
</template>

<style scoped>
.section-heading {
  display: grid;
  gap: var(--space-8);
  margin-bottom: clamp(var(--space-12), 6vw, var(--space-20));
}

.section-heading__meta {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.section-heading__rule {
  flex: 1;
  height: var(--border-width);
  background-color: var(--color-border);
}

.section-heading__body {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-8);
}

.section-heading__text {
  display: grid;
  gap: var(--space-6);
  max-width: 52rem;
}
</style>
