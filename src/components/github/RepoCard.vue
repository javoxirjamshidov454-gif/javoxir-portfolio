<script setup>
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { formatRelative, formatNumber, languageColor } from '@/utils/format'
import BaseTag from '@/components/ui/BaseTag.vue'
import IconArrow from '@/components/ui/IconArrow.vue'

const props = defineProps({
  repo: { type: Object, required: true }
})

const { t, locale } = useI18n()

const homepage = computed(() => {
  const url = props.repo.homepage
  if (!url) return ''
  return /^https?:\/\//.test(url) ? url : `https://${url}`
})
</script>

<template>
  <article class="repo">
    <header class="repo__head">
      <svg class="repo__icon" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
        <path d="M5 4.5A1.5 1.5 0 0 1 6.5 3H19v15H6.5A1.5 1.5 0 0 0 5 19.5v-15Z" />
        <path d="M5 19.5A1.5 1.5 0 0 0 6.5 21H19v-3M9 7h6" />
      </svg>
      <h3 class="repo__name">
        <a :href="repo.url" target="_blank" rel="noopener noreferrer" class="repo__link">{{ repo.name }}</a>
      </h3>
      <BaseTag v-if="repo.archived" variant="muted">{{ t('github.archived') }}</BaseTag>
    </header>

    <p class="repo__desc" :class="{ 'is-empty': !repo.description }">
      {{ repo.description || t('github.noDescription') }}
    </p>

    <ul v-if="repo.topics.length" class="repo__topics">
      <li v-for="topic in repo.topics.slice(0, 4)" :key="topic"><BaseTag>{{ topic }}</BaseTag></li>
    </ul>

    <footer class="repo__foot">
      <ul class="repo__stats t-mono">
        <li v-if="repo.language" class="repo__lang">
          <span class="repo__dot" :style="{ backgroundColor: languageColor(repo.language) }" aria-hidden="true" />
          {{ repo.language }}
        </li>
        <li :title="t('github.stars')">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8L12 3Z" stroke-linejoin="round" />
          </svg>
          <span class="sr-only">{{ t('github.stars') }}:</span>{{ formatNumber(repo.stars, locale) }}
        </li>
        <li :title="t('github.forks')">
          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
            <circle cx="6" cy="5" r="2" /><circle cx="18" cy="5" r="2" /><circle cx="12" cy="19" r="2" />
            <path d="M6 7v2a3 3 0 0 0 3 3h6a3 3 0 0 0 3-3V7M12 12v5" />
          </svg>
          <span class="sr-only">{{ t('github.forks') }}:</span>{{ formatNumber(repo.forks, locale) }}
        </li>
      </ul>

      <p class="repo__updated t-mono">{{ t('github.updated', { time: formatRelative(repo.updatedAt, locale) }) }}</p>

      <div class="repo__links">
        <a :href="repo.url" target="_blank" rel="noopener noreferrer" class="repo__action">
          {{ t('github.source') }} <IconArrow direction="up-right" />
        </a>
        <a v-if="homepage" :href="homepage" target="_blank" rel="noopener noreferrer" class="repo__action">
          {{ t('github.homepage') }} <IconArrow direction="up-right" />
        </a>
      </div>
    </footer>
  </article>
</template>

<style scoped>
.repo {
  display: flex;
  flex-direction: column;
  gap: var(--space-4);
  height: 100%;
  padding: var(--space-5);
  background-color: var(--color-surface);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-md);
  transition:
    border-color var(--dur-base) var(--ease-out),
    transform var(--dur-slow) var(--ease-out);
}

@media (hover: hover) {
  .repo:hover {
    border-color: var(--color-border-strong);
    transform: translateY(-2px);
  }
}

.repo__head {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-width: 0;
}

.repo__icon {
  flex-shrink: 0;
  color: var(--color-text-subtle);
}

.repo__name {
  min-width: 0;
  font-size: var(--text-base);
  font-weight: var(--weight-medium);
  letter-spacing: var(--tracking-tight);
  overflow-wrap: anywhere;
}

.repo__link:hover {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.repo__desc {
  font-size: var(--text-sm);
  line-height: var(--leading-relaxed);
  color: var(--color-text-muted);
}

.repo__desc.is-empty {
  color: var(--color-text-subtle);
  font-style: italic;
}

.repo__topics {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2);
}

.repo__foot {
  display: grid;
  gap: var(--space-3);
  margin-top: auto;
  padding-top: var(--space-4);
  border-top: var(--border-width) solid var(--color-border);
}

.repo__stats {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-2) var(--space-5);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
}

.repo__stats li {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
}

.repo__dot {
  width: 0.625rem;
  height: 0.625rem;
  border-radius: 50%;
}

.repo__updated {
  font-size: var(--text-2xs);
  color: var(--color-text-subtle);
}

.repo__links {
  display: flex;
  gap: var(--space-5);
}

.repo__action {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
}

.repo__action:hover :deep(.icon-arrow) {
  transform: rotate(-45deg) translateX(2px);
}
</style>
