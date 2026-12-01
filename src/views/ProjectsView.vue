<script setup>
import { computed } from 'vue'
import { projects, projectCategories } from '@/data/projects'
import { useI18n } from '@/i18n'
import { navIndex } from '@/data/navigation'
import { useProjectFilters } from '@/composables/useProjectFilters'
import PageHero from '@/components/sections/PageHero.vue'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import FilterChips from '@/components/ui/FilterChips.vue'
import SearchField from '@/components/ui/SearchField.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import ProjectCard from '@/components/projects/ProjectCard.vue'

const { t, tp } = useI18n()
const { category, query, filtered, counts, total, reset } = useProjectFilters()

const options = computed(() =>
  projectCategories.map((value) => ({
    value,
    label: t(`projects.categories.${value}`),
    count: counts.value[value]
  }))
)

const isFiltered = computed(() => category.value !== 'all' || query.value !== '')
</script>

<template>
  <div>
    <PageHero
      :index="navIndex('projects')"
      :eyebrow="t('nav.projects')"
      :title="t('pages.projects.title')"
      :lead="t('pages.projects.lead')"
    />

    <section class="section projects">
      <BaseContainer>
        <!-- Toolbar -->
        <div class="projects__toolbar">
          <FilterChips v-model="category" :options="options" :label="t('projects.filterLabel')" />
          <SearchField
            v-model="query"
            class="projects__search"
            :label="t('projects.searchLabel')"
            :placeholder="t('projects.searchPlaceholder')"
            :clear-label="t('common.clear')"
          />
        </div>

        <!-- Count -->
        <p class="projects__count" aria-live="polite">
          <span class="t-h4">{{ tp('projects.count', filtered.length) }}</span>
          <span v-if="isFiltered" class="t-mono t-subtle">{{ t('projects.of', { total }) }}</span>
        </p>

        <!-- Grid -->
        <TransitionGroup v-if="filtered.length" tag="ul" name="grid" class="projects__grid">
          <li v-for="project in filtered" :key="project.slug" class="projects__item">
            <ProjectCard :project="project" :index="projects.indexOf(project)" />
          </li>
        </TransitionGroup>

        <!-- Empty -->
        <div v-else class="projects__empty">
          <p class="t-h3">{{ t('projects.empty') }}</p>
          <p class="t-muted">{{ t('projects.emptyNote') }}</p>
          <BaseButton variant="secondary" size="sm" @click="reset">{{ t('projects.reset') }}</BaseButton>
        </div>
      </BaseContainer>
    </section>
  </div>
</template>

<style scoped>
.projects {
  padding-top: var(--section-space-sm);
}

.projects__toolbar {
  display: grid;
  gap: var(--space-6);
  align-items: end;
}

@media (min-width: 1024px) {
  .projects__toolbar {
    grid-template-columns: 1fr minmax(16rem, 22rem);
    gap: var(--space-10);
  }
}

.projects__count {
  display: flex;
  align-items: baseline;
  gap: var(--space-3);
  padding-block: var(--space-10) var(--space-8);
  margin-bottom: var(--space-10);
  border-bottom: var(--border-width) solid var(--color-border);
}

.projects__grid {
  position: relative;
  display: grid;
  gap: clamp(var(--space-16), 7vw, var(--space-24)) var(--grid-gap);
}

@media (min-width: 768px) {
  .projects__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.projects__empty {
  display: grid;
  justify-items: center;
  gap: var(--space-4);
  padding: var(--space-20) var(--space-6);
  text-align: center;
  border: var(--border-width) dashed var(--color-border);
  border-radius: var(--radius-md);
}

/* Filter transitions */
.grid-move,
.grid-enter-active,
.grid-leave-active {
  transition:
    opacity var(--dur-base) var(--ease-out),
    transform var(--dur-slow) var(--ease-out);
}

.grid-enter-from,
.grid-leave-to {
  opacity: 0;
  transform: translateY(16px);
}

.grid-leave-active {
  position: absolute;
  opacity: 0;
}
</style>
