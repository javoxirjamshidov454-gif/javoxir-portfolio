<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import Swiper from 'swiper'
import { Navigation, Keyboard, A11y } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/a11y'

import { projects, featuredProjects } from '@/data/projects'
import { useI18n } from '@/i18n'
import { pad } from '@/utils/format'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import IconArrow from '@/components/ui/IconArrow.vue'
import ProjectCard from '@/components/projects/ProjectCard.vue'
import { useReveal } from '@/composables/useReveal'

defineProps({
  index: { type: String, default: '04' }
})

const { t } = useI18n()

const el = ref(null)
const root = ref(null)
useReveal(root)
const prevBtn = ref(null)
const nextBtn = ref(null)
const active = ref(0)
const progress = ref(0)
let swiper = null

const total = featuredProjects.length

// With several slides visible, the last ones are reached together —
// at the end the counter shows the final slide and the bar is full.
function sync(s) {
  active.value = s.isEnd ? total - 1 : s.activeIndex
  progress.value = total > 1 ? Math.max(1 / total, s.progress) : 1
}

onMounted(() => {
  if (!el.value) return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  swiper = new Swiper(el.value, {
    modules: [Navigation, Keyboard, A11y],
    slidesPerView: 1.06,
    spaceBetween: 16,
    speed: reduce ? 0 : 750,
    grabCursor: true,
    watchSlidesProgress: true,
    keyboard: { enabled: true, onlyInViewport: true },
    navigation: { prevEl: prevBtn.value, nextEl: nextBtn.value, disabledClass: 'is-disabled' },
    a11y: {
      prevSlideMessage: t('projects.detail.prev'),
      nextSlideMessage: t('projects.detail.next')
    },
    breakpoints: {
      768: { slidesPerView: 1.5, spaceBetween: 24 },
      1280: { slidesPerView: 2.15, spaceBetween: 32 }
    },
    on: {
      init: sync,
      slideChange: sync,
      progress: sync,
      resize: sync
    }
  })
})

onBeforeUnmount(() => swiper?.destroy(true, true))
</script>

<template>
  <section v-if="total" id="featured" ref="root" class="section featured">
    <BaseContainer>
      <SectionHeading
        :index="index"
        :eyebrow="t('projects.eyebrow')"
        :title="t('projects.featuredTitle')"
        :description="t('projects.featuredDescription')"
      >
        <template #actions>
          <BaseButton :to="{ name: 'projects' }" variant="ghost" arrow>
            {{ t('projects.viewAll') }}
          </BaseButton>
        </template>
      </SectionHeading>

      <div ref="el" class="swiper featured__swiper" data-reveal>
        <div class="swiper-wrapper">
          <div v-for="project in featuredProjects" :key="project.slug" class="swiper-slide featured__slide">
            <ProjectCard :project="project" :index="projects.indexOf(project)" ratio="16 / 10" />
          </div>
        </div>
      </div>

      <div class="featured__controls" data-reveal>
        <span class="featured__counter t-mono">
          {{ pad(active + 1) }} <span class="t-subtle">/ {{ pad(total) }}</span>
        </span>

        <span class="featured__progress" aria-hidden="true">
          <span class="featured__progress-bar" :style="{ transform: `scaleX(${progress})` }" />
        </span>

        <div class="featured__nav">
          <button ref="prevBtn" type="button" class="featured__btn" :aria-label="t('projects.detail.prev')">
            <IconArrow direction="left" />
          </button>
          <button ref="nextBtn" type="button" class="featured__btn" :aria-label="t('projects.detail.next')">
            <IconArrow />
          </button>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.featured__swiper {
  overflow: visible;
}

/* Clip the overflowing slides at the viewport, not at the container */
.featured {
  overflow: hidden;
}

.featured__slide {
  height: auto;
}

.featured__slide:not(.swiper-slide-active):not(.swiper-slide-visible) {
  opacity: 0.45;
}

.featured__slide {
  transition: opacity var(--dur-slow) var(--ease-out);
}

.featured__controls {
  display: flex;
  align-items: center;
  gap: var(--space-6);
  margin-top: clamp(var(--space-10), 5vw, var(--space-16));
}

.featured__counter {
  font-size: var(--text-sm);
  white-space: nowrap;
}

.featured__progress {
  flex: 1;
  height: var(--border-width);
  background-color: var(--color-border);
  overflow: hidden;
}

.featured__progress-bar {
  display: block;
  height: 100%;
  background-color: var(--color-text);
  transform-origin: left;
  transition: transform var(--dur-slow) var(--ease-out);
}

.featured__nav {
  display: flex;
  gap: var(--space-2);
}

.featured__btn {
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  font-size: 1.125rem;
  border: var(--border-width) solid var(--color-border-strong);
  border-radius: var(--radius-full);
  transition:
    background-color var(--dur-base) var(--ease-out),
    color var(--dur-base) var(--ease-out),
    opacity var(--dur-base) var(--ease-out);
}

.featured__btn:hover:not(.is-disabled) {
  background-color: var(--color-text);
  color: var(--color-bg);
}

.featured__btn.is-disabled {
  opacity: 0.3;
  cursor: default;
}
</style>
