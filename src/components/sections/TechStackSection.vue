<script setup>
import { ref } from 'vue'
import { techStack, LEVELS } from '@/data/techStack'
import { useI18n } from '@/i18n'
import { useReveal } from '@/composables/useReveal'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import TechCard from '@/components/ui/TechCard.vue'
import LevelIndicator from '@/components/ui/LevelIndicator.vue'

defineProps({
  index: { type: String, default: '03' },
  headless: { type: Boolean, default: false } // hide heading when the page hero already titles it
})

const { t } = useI18n()
const root = ref(null)
useReveal(root)

const pad = (n) => String(n).padStart(2, '0')
</script>

<template>
  <section id="tech-stack" ref="root" class="section tech">
    <BaseContainer>
      <SectionHeading
        v-if="!headless"
        :index="index"
        :eyebrow="t('tech.eyebrow')"
        :title="t('tech.title')"
        :description="t('tech.description')"
      />

      <!-- Legend -->
      <div class="tech__legend" data-reveal>
        <p class="t-eyebrow">{{ t('tech.legendTitle') }}</p>
        <dl class="tech__legend-list">
          <div v-for="level in LEVELS" :key="level" class="tech__legend-item">
            <dt><LevelIndicator :level="level" :label="t(`tech.levels.${level}`)" /></dt>
            <dd class="t-small t-muted">{{ t(`tech.levelNotes.${level}`) }}</dd>
          </div>
        </dl>
      </div>

      <!-- Categories -->
      <div class="tech__groups">
        <div v-for="(group, gi) in techStack" :key="group.id" class="tech__group">
          <header class="tech__group-head" data-reveal>
            <span class="t-mono t-subtle">{{ pad(gi + 1) }}</span>
            <h3 class="tech__group-title t-h4">{{ t(`tech.categories.${group.id}`) }}</h3>
            <span class="t-mono t-subtle">({{ group.items.length }})</span>
          </header>

          <ul class="tech__grid">
            <li v-for="item in group.items" :key="item.id" data-reveal>
              <TechCard
                :name="item.name"
                :description="t(`tech.items.${item.id}`)"
                :logo="item.logo"
                :glyph="item.glyph"
                :level="item.level"
                :level-label="t(`tech.levels.${item.level}`)"
              />
            </li>
          </ul>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
/* Legend ------------------------------------------------------------------ */
.tech__legend {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-4) var(--space-10);
  padding-block: var(--space-5);
  margin-bottom: clamp(var(--space-10), 5vw, var(--space-16));
  border-block: var(--border-width) solid var(--color-border);
}

.tech__legend-list {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-4) var(--space-10);
}

.tech__legend-item {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2) var(--space-3);
}

/* Groups ------------------------------------------------------------------ */
.tech__groups {
  display: grid;
  gap: clamp(var(--space-12), 6vw, var(--space-20));
}

.tech__group {
  display: grid;
  gap: var(--space-6);
}

.tech__group-head {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  gap: var(--space-2) var(--space-3);
}

.tech__group-title {
  flex: 0 1 auto;
  min-width: 0;
}

.tech__grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-3);
}

@media (min-width: 640px) {
  .tech__grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--space-4);
  }
}

@media (min-width: 1024px) {
  .tech__group {
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
    gap: var(--grid-gap);
    align-items: start;
  }

  .tech__group-head {
    position: sticky;
    top: calc(var(--header-h) + var(--space-6));
    flex-wrap: wrap;
  }

  .tech__group-title {
    flex: 1 1 100%;
    order: -1;
    max-width: 14ch;
  }
}

@media (min-width: 1280px) {
  .tech__grid {
    grid-template-columns: repeat(4, minmax(0, 1fr));
  }
}

/* Tiny phones: narrower card padding is handled by the card itself */
@media (max-width: 379px) {
  .tech__grid {
    grid-template-columns: minmax(0, 1fr);
  }
}
</style>
