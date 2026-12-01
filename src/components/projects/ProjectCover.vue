<script setup>
// Project preview. Shows `project.image` when provided, otherwise a
// typographic placeholder (no stock or generated imagery).
import { ref, watch } from 'vue'
import { pad } from '@/utils/format'
import { asset } from '@/utils/asset'

const props = defineProps({
  project: { type: Object, required: true },
  index: { type: Number, default: 0 },
  label: { type: String, default: '' }, // e.g. category name
  ratio: { type: String, default: '16 / 10' }
})

const failed = ref(false)
watch(
  () => props.project.image,
  () => (failed.value = false)
)
</script>

<template>
  <div
    class="cover"
    :class="`cover--${project.coverTone || 'light'}`"
    :style="{ aspectRatio: ratio }"
  >
    <img
      v-if="project.image && !failed"
      class="cover__img"
      :src="asset(project.image)"
      :alt="project.title"
      loading="lazy"
      decoding="async"
      @error="failed = true"
    />

    <div v-else class="cover__placeholder" aria-hidden="true">
      <span class="cover__index t-mono">{{ pad(index + 1) }}</span>
      <span v-if="label" class="cover__label t-mono">{{ label }}</span>
      <span class="cover__title">{{ project.title }}</span>
    </div>
  </div>
</template>

<style scoped>
.cover {
  position: relative;
  width: 100%;
  overflow: hidden;
  border-radius: var(--radius-md);
  isolation: isolate;
}

.cover__img,
.cover__placeholder {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  transition: transform var(--dur-slower) var(--ease-out);
}

.cover__img {
  object-fit: cover;
}

/* Placeholder ------------------------------------------------------------- */
.cover__placeholder {
  display: grid;
  place-items: center;
  padding: var(--space-5);
  background-size: 48px 48px;
}

.cover--light {
  --c-bg: var(--cover-light-bg);
  --c-fg: var(--cover-light-fg);
  --c-grid: var(--cover-light-grid);
}

.cover--dark {
  --c-bg: var(--cover-dark-bg);
  --c-fg: var(--cover-dark-fg);
  --c-grid: var(--cover-dark-grid);
}

.cover__placeholder {
  color: var(--c-fg);
  background-color: var(--c-bg);
  background-image:
    linear-gradient(to right, var(--c-grid) 1px, transparent 1px),
    linear-gradient(to bottom, var(--c-grid) 1px, transparent 1px);
}

.cover__title {
  font-family: var(--font-display);
  font-style: italic;
  font-size: clamp(2.25rem, 1.2rem + 4vw, 4.5rem);
  line-height: 1;
  letter-spacing: var(--tracking-tight);
  text-align: center;
}

.cover__index,
.cover__label {
  position: absolute;
  top: var(--space-4);
  font-size: var(--text-2xs);
  letter-spacing: var(--tracking-widest);
  text-transform: uppercase;
  opacity: 0.55;
}

.cover__index { left: var(--space-4); }
.cover__label { right: var(--space-4); }
</style>
