<script setup>
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { pad } from '@/utils/format'
import BaseTag from '@/components/ui/BaseTag.vue'
import ProjectCover from './ProjectCover.vue'
import ProjectActions from './ProjectActions.vue'

const props = defineProps({
  project: { type: Object, required: true },
  index: { type: Number, default: 0 },
  ratio: { type: String, default: '16 / 10' }
})

const { t, tm } = useI18n()

const detailRoute = computed(() => ({ name: 'project', params: { slug: props.project.slug } }))
const categoryLabel = computed(() => t(`projects.categories.${props.project.categories[0] || 'other'}`))
</script>

<template>
  <article class="project-card">
    <RouterLink :to="detailRoute" class="project-card__media" tabindex="-1" aria-hidden="true">
      <ProjectCover :project="project" :index="index" :label="categoryLabel" :ratio="ratio" />
    </RouterLink>

    <div class="project-card__body">
      <div class="project-card__meta t-mono">
        <span>{{ pad(index + 1) }}</span>
        <span class="project-card__dash" aria-hidden="true" />
        <span>{{ categoryLabel }}</span>
        <BaseTag v-if="project.status" variant="muted" class="project-card__status">
          {{ t(`projects.status.${project.status}`) }}
        </BaseTag>
      </div>

      <h3 class="project-card__title t-h3">
        <RouterLink :to="detailRoute">{{ project.title }}</RouterLink>
      </h3>

      <p class="project-card__desc">{{ tm(project.description) }}</p>

      <ul v-if="project.technologies?.length" class="project-card__tags">
        <li v-for="tag in project.technologies" :key="tag"><BaseTag>{{ tag }}</BaseTag></li>
      </ul>

      <ProjectActions :project="project" class="project-card__actions" />
    </div>
  </article>
</template>

<style scoped>
.project-card {
  display: flex;
  flex-direction: column;
  gap: var(--space-6);
  height: 100%;
}

.project-card__media {
  display: block;
  border-radius: var(--radius-md);
}

.project-card__media :deep(.cover__img),
.project-card__media :deep(.cover__placeholder) {
  will-change: transform;
}

@media (hover: hover) {
  .project-card:hover .project-card__media :deep(.cover__img),
  .project-card:hover .project-card__media :deep(.cover__placeholder) {
    transform: scale(1.03);
  }
}

.project-card__body {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  flex: 1;
}

.project-card__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: var(--space-3);
  font-size: var(--text-2xs);
  color: var(--color-text-subtle);
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
}

.project-card__dash {
  width: 1.5rem;
  height: var(--border-width);
  background-color: currentColor;
}

.project-card__status {
  margin-left: auto;
  text-transform: none;
}

.project-card__title a {
  background: linear-gradient(currentColor, currentColor) 0 100% / 0 1px no-repeat;
  transition: background-size var(--dur-slow) var(--ease-out);
}

.project-card__title a:hover {
  background-size: 100% 1px;
}

.project-card__desc {
  max-width: 46ch;
  color: var(--color-text-muted);
  line-height: var(--leading-relaxed);
}

.project-card__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.project-card__actions {
  margin-top: auto;
  padding-top: var(--space-2);
}
</style>
