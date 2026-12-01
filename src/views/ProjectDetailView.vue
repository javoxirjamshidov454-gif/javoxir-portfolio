<script setup>
import { computed, watchEffect } from 'vue'
import { projects, getProjectBySlug } from '@/data/projects'
import { site } from '@/data/site'
import { useI18n } from '@/i18n'
import { pad } from '@/utils/format'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import BaseTag from '@/components/ui/BaseTag.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import TextLink from '@/components/ui/TextLink.vue'
import IconArrow from '@/components/ui/IconArrow.vue'
import ProjectCover from '@/components/projects/ProjectCover.vue'
import ProjectActions from '@/components/projects/ProjectActions.vue'

const props = defineProps({
  slug: { type: String, required: true }
})

const { t, tm } = useI18n()

const project = computed(() => getProjectBySlug(props.slug))
const position = computed(() => projects.indexOf(project.value))

const prev = computed(() => projects[(position.value - 1 + projects.length) % projects.length])
const next = computed(() => projects[(position.value + 1) % projects.length])

const categories = computed(() =>
  (project.value?.categories || []).map((c) => t(`projects.categories.${c}`)).join(', ')
)
const features = computed(() => tm(project.value?.features) || [])

watchEffect(() => {
  document.title = `${project.value ? project.value.title : t('projects.detail.notFound')} — ${site.name}`
  document
    .querySelector('meta[name="description"]')
    ?.setAttribute('content', project.value ? tm(project.value.description) : t('projects.detail.notFoundNote'))
})
</script>

<template>
  <!-- Not found -->
  <section v-if="!project" class="detail detail--missing">
    <BaseContainer>
      <p class="t-mono t-subtle">404</p>
      <h1 class="t-h1">{{ t('projects.detail.notFound') }}</h1>
      <p class="t-lead">{{ t('projects.detail.notFoundNote') }}</p>
      <BaseButton :to="{ name: 'projects' }" arrow="left">{{ t('projects.detail.back') }}</BaseButton>
    </BaseContainer>
  </section>

  <article v-else :key="project.slug" class="detail">
    <!-- Header -->
    <header class="detail__header">
      <BaseContainer>
        <TextLink :to="{ name: 'projects' }" class="detail__back t-mono">
          <IconArrow direction="left" /> {{ t('projects.detail.back') }}
        </TextLink>

        <div class="detail__meta t-mono">
          <span>{{ pad(position + 1) }}</span>
          <span class="detail__dash" aria-hidden="true" />
          <span>{{ categories }}</span>
          <BaseTag v-if="project.status" variant="muted">{{ t(`projects.status.${project.status}`) }}</BaseTag>
        </div>

        <h1 class="detail__title t-h1">{{ project.title }}</h1>

        <div class="detail__intro">
          <p class="t-lead">{{ tm(project.description) }}</p>
          <ProjectActions :project="project" :show-details="false" size="md" />
        </div>
      </BaseContainer>
    </header>

    <!-- Cover -->
    <BaseContainer>
      <ProjectCover :project="project" :index="position" ratio="16 / 8" class="detail__cover" />
    </BaseContainer>

    <!-- Body -->
    <section class="section">
      <BaseContainer class="detail__grid">
        <div class="detail__content">
          <h2 class="t-eyebrow">{{ t('projects.detail.overview') }}</h2>
          <p class="detail__overview">{{ tm(project.description) }}</p>

          <template v-if="features.length">
            <h2 class="t-eyebrow detail__features-title">{{ t('projects.detail.features') }}</h2>
            <ul class="detail__features">
              <li v-for="(feature, i) in features" :key="i">
                <span class="t-mono t-subtle">{{ pad(i + 1) }}</span>
                <span>{{ feature }}</span>
              </li>
            </ul>
          </template>
        </div>

        <aside class="detail__aside">
          <dl class="detail__facts">
            <div>
              <dt class="t-eyebrow">{{ t('projects.detail.category') }}</dt>
              <dd>{{ categories }}</dd>
            </div>
            <div v-if="project.status">
              <dt class="t-eyebrow">{{ t('projects.detail.status') }}</dt>
              <dd>{{ t(`projects.status.${project.status}`) }}</dd>
            </div>
            <div v-if="project.year">
              <dt class="t-eyebrow">{{ t('projects.detail.year') }}</dt>
              <dd>{{ project.year }}</dd>
            </div>
            <div v-if="project.technologies?.length">
              <dt class="t-eyebrow">{{ t('projects.detail.stack') }}</dt>
              <dd class="detail__tags">
                <BaseTag v-for="tag in project.technologies" :key="tag">{{ tag }}</BaseTag>
              </dd>
            </div>
            <div>
              <dt class="t-eyebrow">{{ t('projects.detail.links') }}</dt>
              <dd class="detail__links">
                <TextLink v-if="project.liveUrl" :href="project.liveUrl" underline>{{ t('preview.openLive') }}</TextLink>
                <span v-else class="t-subtle">{{ t('preview.unavailable') }}</span>
                <TextLink v-if="project.repoUrl" :href="project.repoUrl" underline>{{ t('projects.repo') }}</TextLink>
                <span v-else class="t-subtle">{{ t('projects.repo') }} — {{ t('projects.unavailable') }}</span>
              </dd>
            </div>
          </dl>
        </aside>
      </BaseContainer>
    </section>

    <!-- Prev / next -->
    <nav v-if="projects.length > 1" class="detail__pager" aria-label="Projects">
      <BaseContainer class="detail__pager-inner">
        <RouterLink :to="{ name: 'project', params: { slug: prev.slug } }" class="detail__pager-link">
          <span class="t-eyebrow"><IconArrow direction="left" /> {{ t('projects.detail.prev') }}</span>
          <span class="t-h3">{{ prev.title }}</span>
        </RouterLink>
        <RouterLink :to="{ name: 'project', params: { slug: next.slug } }" class="detail__pager-link detail__pager-link--next">
          <span class="t-eyebrow">{{ t('projects.detail.next') }} <IconArrow /></span>
          <span class="t-h3">{{ next.title }}</span>
        </RouterLink>
      </BaseContainer>
    </nav>
  </article>
</template>

<style scoped>
.detail__header,
.detail--missing {
  padding-top: calc(var(--header-h) + clamp(var(--space-12), 8vw, var(--space-24)));
  padding-bottom: clamp(var(--space-10), 5vw, var(--space-16));
}

.detail--missing .container {
  display: grid;
  justify-items: start;
  gap: var(--space-6);
  padding-bottom: var(--section-space);
}

.detail__back {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  margin-bottom: clamp(var(--space-10), 5vw, var(--space-16));
  font-size: var(--text-xs);
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
  color: var(--color-text-muted);
}

.detail__meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-3);
  margin-bottom: var(--space-6);
  font-size: var(--text-2xs);
  color: var(--color-text-subtle);
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
}

.detail__dash {
  width: 1.5rem;
  height: var(--border-width);
  background-color: currentColor;
}

.detail__intro {
  display: grid;
  gap: var(--space-8);
  margin-top: clamp(var(--space-8), 4vw, var(--space-12));
}

@media (min-width: 1024px) {
  .detail__intro {
    grid-template-columns: 1fr auto;
    align-items: end;
  }
}

/* Body ---------------------------------------------------------------------- */
.detail__grid {
  display: grid;
  gap: var(--space-16);
}

@media (min-width: 1024px) {
  .detail__grid {
    grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
    gap: var(--space-24);
  }
}

.detail__content {
  display: grid;
  align-content: start;
  gap: var(--space-6);
}

.detail__overview {
  max-width: 40rem;
  font-size: var(--text-lg);
  line-height: var(--leading-snug);
}

.detail__features-title {
  margin-top: var(--space-8);
}

.detail__features {
  border-top: var(--border-width) solid var(--color-border);
}

.detail__features li {
  display: flex;
  align-items: baseline;
  gap: var(--space-4);
  padding-block: var(--space-4);
  border-bottom: var(--border-width) solid var(--color-border);
}

.detail__facts {
  display: grid;
  gap: var(--space-6);
  padding-top: var(--space-5);
  border-top: var(--border-width) solid var(--color-border-strong);
}

@media (min-width: 1024px) {
  .detail__facts {
    position: sticky;
    top: calc(var(--header-h) + var(--space-6));
  }
}

.detail__facts > div {
  display: grid;
  gap: var(--space-2);
}

.detail__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.detail__links {
  display: grid;
  justify-items: start;
  gap: var(--space-2);
  font-size: var(--text-sm);
}

/* Pager ---------------------------------------------------------------------- */
.detail__pager {
  border-top: var(--border-width) solid var(--color-border);
}

.detail__pager-inner {
  display: grid;
  grid-template-columns: 1fr 1fr;
}

.detail__pager-link {
  display: grid;
  gap: var(--space-3);
  padding-block: var(--space-12);
  transition: opacity var(--dur-base) var(--ease-out);
}

.detail__pager-link .t-eyebrow {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.detail__pager-link {
  padding-right: var(--space-6);
}

.detail__pager-link--next {
  padding-right: 0;
  padding-left: var(--space-6);
  justify-items: end;
  text-align: right;
  border-left: var(--border-width) solid var(--color-border);
}

.detail__pager-link:hover .t-h3 {
  font-style: italic;
}
</style>
