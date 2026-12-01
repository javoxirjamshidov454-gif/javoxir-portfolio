<script setup>
import { ref, computed } from 'vue'
import { site } from '@/data/site'
import { useI18n } from '@/i18n'
import { useReveal } from '@/composables/useReveal'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import IconArrow from '@/components/ui/IconArrow.vue'

defineProps({
  index: { type: String, default: '02' },
  headless: { type: Boolean, default: false }
})

const { t } = useI18n()
const root = ref(null)
useReveal(root)

const meta = computed(() => [
  { label: t('about.meta.name'), value: site.name },
  { label: t('about.meta.role'), value: t('hero.role') },
  { label: t('about.meta.location'), value: t('hero.location') },
  { label: t('about.meta.focus'), value: t('about.meta.focusValue') }
])

// No space before closing punctuation (e.g. RU/EN end the sentence right after <em>)
const leadGap = computed(() => (/^[.,!?…]/.test(t('about.leadEnd')) ? '' : ' '))
const pad = (n) => String(n).padStart(2, '0')
</script>

<template>
  <section id="about" ref="root" class="section about">
    <BaseContainer>
      <SectionHeading v-if="!headless" :index="index" :eyebrow="t('about.eyebrow')" :title="t('about.leadEm')">
        <template #title>
          {{ t('about.leadStart') }} <em>{{ t('about.leadEm') }}</em>{{ leadGap }}{{ t('about.leadEnd') }}
        </template>
      </SectionHeading>

      <div class="about__grid">
        <!-- Meta column -->
        <aside class="about__aside">
          <dl class="about__meta" data-reveal>
            <div v-for="item in meta" :key="item.label" class="about__meta-row">
              <dt class="t-eyebrow">{{ item.label }}</dt>
              <dd>{{ item.value }}</dd>
            </div>
          </dl>
        </aside>

        <!-- Story -->
        <div class="about__main">
          <div class="about__story">
            <p
              v-for="(paragraph, i) in t('about.paragraphs')"
              :key="i"
              class="about__paragraph"
              :class="{ 'about__paragraph--first': i === 0 }"
              data-reveal
            >
              {{ paragraph }}
            </p>
          </div>

          <!-- Interests -->
          <div class="about__block">
            <h3 class="t-eyebrow about__block-title" data-reveal>{{ t('about.focusTitle') }}</h3>
            <ol class="about__focus">
              <li v-for="(item, i) in t('about.focus')" :key="i" class="about__focus-item" data-reveal>
                <span class="t-mono t-subtle">{{ pad(i + 1) }}</span>
                <h4 class="t-h4">{{ item.title }}</h4>
                <p class="t-small t-muted">{{ item.text }}</p>
              </li>
            </ol>
          </div>

          <!-- Goals -->
          <div class="about__block">
            <h3 class="t-eyebrow about__block-title" data-reveal>{{ t('about.goalsTitle') }}</h3>
            <ul class="about__goals">
              <li v-for="(goal, i) in t('about.goals')" :key="i" class="about__goal" data-reveal>
                <IconArrow class="about__goal-icon" />
                <span>{{ goal }}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.about__grid {
  display: grid;
  gap: var(--space-12);
}

/* Meta ------------------------------------------------------------------- */
.about__meta {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-6) var(--space-4);
  padding-top: var(--space-5);
  border-top: var(--border-width) solid var(--color-border-strong);
}

.about__meta-row {
  display: grid;
  gap: var(--space-2);
  font-size: var(--text-sm);
}

/* Story ------------------------------------------------------------------ */
.about__main {
  display: grid;
  gap: clamp(var(--space-12), 6vw, var(--space-20));
}

.about__story {
  display: grid;
  gap: var(--space-6);
  max-width: 40rem;
}

.about__paragraph {
  font-size: var(--text-md);
  line-height: var(--leading-relaxed);
  color: var(--color-text-muted);
}

.about__paragraph--first {
  font-size: var(--text-lg);
  line-height: var(--leading-snug);
  color: var(--color-text);
}

/* Blocks ----------------------------------------------------------------- */
.about__block {
  display: grid;
  gap: var(--space-6);
}

.about__focus {
  display: grid;
  gap: var(--space-8);
}

.about__focus-item {
  display: grid;
  align-content: start;
  gap: var(--space-3);
  padding-top: var(--space-5);
  border-top: var(--border-width) solid var(--color-border);
  transition: border-color var(--dur-base) var(--ease-out);
}

.about__focus-item:hover {
  border-top-color: var(--color-border-strong);
}

.about__goals {
  border-top: var(--border-width) solid var(--color-border);
}

.about__goal {
  display: flex;
  align-items: baseline;
  gap: var(--space-4);
  padding-block: var(--space-4);
  border-bottom: var(--border-width) solid var(--color-border);
  transition: padding var(--dur-slow) var(--ease-out);
}

.about__goal-icon {
  position: relative;
  top: 0.15em;
  color: var(--color-text-subtle);
}

@media (hover: hover) {
  .about__goal:hover {
    padding-left: var(--space-2);
  }
  .about__goal:hover .about__goal-icon {
    color: var(--color-text);
  }
}

/* Layout ------------------------------------------------------------------ */
@media (min-width: 768px) {
  .about__focus {
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: var(--grid-gap);
  }
}

@media (min-width: 1024px) {
  .about__grid {
    grid-template-columns: minmax(0, 3fr) minmax(0, 9fr);
    gap: var(--grid-gap);
  }

  .about__aside {
    position: relative;
  }

  .about__meta {
    position: sticky;
    top: calc(var(--header-h) + var(--space-6));
    grid-template-columns: minmax(0, 1fr);
  }

  .about__main {
    padding-left: clamp(0px, 4vw, var(--space-16));
  }
}
</style>
