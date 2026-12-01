<script setup>
import { ref } from 'vue'
import { navigation } from '@/data/navigation'
import { useReveal } from '@/composables/useReveal'
import { useI18n } from '@/i18n'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import IconArrow from '@/components/ui/IconArrow.vue'
import HeroSection from '@/components/sections/home/HeroSection.vue'
import AboutSection from '@/components/sections/AboutSection.vue'
import TechStackSection from '@/components/sections/TechStackSection.vue'
import FeaturedProjects from '@/components/sections/FeaturedProjects.vue'

const { t } = useI18n()
const sections = navigation.filter((item) => item.name !== 'home')

const indexRoot = ref(null)
useReveal(indexRoot)
</script>

<template>
  <div class="home">
    <HeroSection />
    <AboutSection index="02" />
    <TechStackSection index="03" />
    <FeaturedProjects index="04" />

    <!-- Site index — editorial table of contents -->
    <section id="explore" ref="indexRoot" class="section">
      <BaseContainer>
        <SectionHeading index="05" :eyebrow="t('home.indexEyebrow')" :title="t('home.indexTitle')" />

        <ol class="index-list">
          <li v-for="item in sections" :key="item.name" data-reveal>
            <RouterLink :to="{ name: item.name }" class="index-list__row">
              <span class="t-mono t-subtle">{{ item.index }}</span>
              <span class="index-list__title t-h3">{{ t(`nav.${item.name}`) }}</span>
              <span class="index-list__summary t-small t-muted">{{ t(`summary.${item.name}`) }}</span>
              <IconArrow direction="up-right" class="index-list__icon" />
            </RouterLink>
          </li>
        </ol>
      </BaseContainer>
    </section>
  </div>
</template>

<style scoped>
.index-list {
  border-top: var(--border-width) solid var(--color-border-strong);
}

.index-list li {
  border-bottom: var(--border-width) solid var(--color-border);
}

.index-list__row {
  display: grid;
  grid-template-columns: 2.5rem 1fr auto;
  align-items: center;
  gap: var(--space-4);
  padding-block: clamp(var(--space-5), 2.5vw, var(--space-8));
}

.index-list__summary {
  display: none;
}

.index-list__icon {
  font-size: 1.25rem;
  color: var(--color-text-subtle);
}

.index-list__title {
  transition: transform var(--dur-slow) var(--ease-out);
}

.index-list__row:hover .index-list__title {
  font-style: italic;
  transform: translateX(var(--space-3));
}

.index-list__row:hover .index-list__icon {
  color: var(--color-text);
  transform: rotate(0deg);
}

@media (min-width: 768px) {
  .index-list__row {
    grid-template-columns: 4rem 1fr 1fr auto;
  }
  .index-list__summary {
    display: block;
  }
}
</style>
