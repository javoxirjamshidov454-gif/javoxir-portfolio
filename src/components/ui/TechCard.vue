<script setup>
import TechIcon from './TechIcon.vue'
import LevelIndicator from './LevelIndicator.vue'

defineProps({
  name: { type: String, required: true },
  description: { type: String, default: '' },
  logo: { type: Object, default: null },
  glyph: { type: String, default: null },
  level: { type: String, required: true },
  levelLabel: { type: String, default: '' }
})
</script>

<template>
  <article class="tech-card">
    <div class="tech-card__top">
      <TechIcon :logo="logo" :glyph="glyph" class="tech-card__icon" />
      <LevelIndicator :level="level" :label="levelLabel" :show-label="false" />
    </div>

    <div class="tech-card__body">
      <h4 class="tech-card__name">{{ name }}</h4>
      <p v-if="description" class="tech-card__desc">{{ description }}</p>
    </div>

    <span class="tech-card__level t-mono">{{ levelLabel }}</span>
  </article>
</template>

<style scoped>
.tech-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  height: 100%;
  padding: var(--space-5);
  background-color: var(--color-surface);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-md);
  transition:
    border-color var(--dur-base) var(--ease-out),
    transform var(--dur-slow) var(--ease-out),
    box-shadow var(--dur-slow) var(--ease-out);
}

.tech-card__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-3);
}

.tech-card__icon {
  transition:
    color var(--dur-base) var(--ease-out),
    transform var(--dur-slow) var(--ease-out);
}

.tech-card__body {
  display: grid;
  gap: var(--space-1);
  margin-top: auto;
}

.tech-card__name {
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  line-height: var(--leading-snug);
  letter-spacing: var(--tracking-tight);
}

.tech-card__desc {
  font-size: var(--text-sm);
  line-height: var(--leading-snug);
  color: var(--color-text-muted);
}

.tech-card__level {
  font-size: var(--text-2xs);
  color: var(--color-text-subtle);
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
}

/* Hover — the mark takes its brand color, the card lifts slightly */
@media (hover: hover) {
  .tech-card:hover {
    border-color: var(--color-border-strong);
    transform: translateY(-3px);
    box-shadow: var(--shadow-card);
  }

  .tech-card:hover .tech-card__icon {
    color: var(--brand);
    transform: scale(1.06);
  }
}
</style>
