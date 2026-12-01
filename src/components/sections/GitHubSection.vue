<script setup>
// Live GitHub data (profile + public repositories) via the official REST API.
// Kept separate from the hand-curated projects in src/data/projects.js.
import { ref, computed, onMounted } from 'vue'
import { useI18n } from '@/i18n'
import { useGitHub } from '@/composables/useGitHub'
import { formatTime, formatRelative } from '@/utils/format'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import SearchField from '@/components/ui/SearchField.vue'
import FilterChips from '@/components/ui/FilterChips.vue'
import GitHubProfile from '@/components/github/GitHubProfile.vue'
import RepoCard from '@/components/github/RepoCard.vue'

const { t, tp, locale } = useI18n()
const { state, config, load, refresh } = useGitHub()

onMounted(() => load())

// ---- Filters ---------------------------------------------------------------
const query = ref('')
const language = ref('all')
const sort = ref('updated')

const languageOptions = computed(() => {
  const counts = {}
  state.repos.forEach((r) => r.language && (counts[r.language] = (counts[r.language] || 0) + 1))
  return [
    { value: 'all', label: t('github.allLanguages'), count: state.repos.length },
    ...Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([value, count]) => ({ value, label: value, count }))
  ]
})

const sorters = {
  updated: (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt),
  stars: (a, b) => b.stars - a.stars || new Date(b.updatedAt) - new Date(a.updatedAt),
  name: (a, b) => a.name.localeCompare(b.name)
}

const repos = computed(() => {
  const q = query.value.toLowerCase()
  return state.repos
    .filter((r) => language.value === 'all' || r.language === language.value)
    .filter(
      (r) =>
        !q ||
        r.name.toLowerCase().includes(q) ||
        (r.description || '').toLowerCase().includes(q) ||
        r.topics.some((topic) => topic.includes(q))
    )
    .slice()
    .sort(sorters[sort.value])
})

// ---- Messages ----------------------------------------------------------------
const errorMessage = computed(() => {
  const error = state.error
  if (!error) return ''
  switch (error.type) {
    case 'not-found':
      return t('github.errorNotFound')
    case 'rate-limit':
      return t('github.errorRateLimit', {
        time: error.resetAt ? formatTime(error.resetAt, locale.value) : '—'
      })
    case 'network':
      return t('github.errorNetwork')
    default:
      return t('github.errorGeneric')
  }
})

const updatedLabel = computed(() =>
  state.fetchedAt ? t('github.lastUpdated', { time: formatRelative(state.fetchedAt, locale.value) }) : ''
)
</script>

<template>
  <section id="github" class="section gh">
    <BaseContainer>
      <!-- Not configured -->
      <div v-if="state.status === 'unconfigured'" class="gh__notice">
        <p class="t-h4">{{ t('github.notConfigured') }}</p>
        <p class="t-muted t-small">{{ t('github.notConfiguredNote') }}</p>
      </div>

      <!-- Hard error (no cached data) -->
      <div v-else-if="state.status === 'error'" class="gh__notice" role="alert">
        <p class="t-h4">{{ errorMessage }}</p>
        <div class="gh__notice-actions">
          <BaseButton size="sm" @click="refresh">{{ t('github.retry') }}</BaseButton>
          <BaseButton :href="config.url" variant="secondary" size="sm" arrow="up-right">
            {{ t('github.openOnGitHub') }}
          </BaseButton>
        </div>
      </div>

      <!-- Loading -->
      <div v-else-if="state.status === 'loading' || state.status === 'idle'" class="gh__layout" aria-busy="true">
        <span class="sr-only">{{ t('github.loading') }}</span>
        <div class="gh__skeleton gh__skeleton--profile" />
        <div class="gh__grid">
          <div v-for="n in 6" :key="n" class="gh__skeleton" />
        </div>
      </div>

      <!-- Data -->
      <div v-else class="gh__layout">
        <aside class="gh__aside">
          <GitHubProfile v-if="state.profile" :profile="state.profile" />
        </aside>

        <div class="gh__main">
          <!-- Stale-data notice -->
          <div v-if="state.stale" class="gh__banner" role="status">
            <span>{{ t('github.cached') }} · {{ errorMessage }}</span>
            <button type="button" class="gh__banner-btn" @click="refresh">{{ t('github.retry') }}</button>
          </div>

          <header class="gh__head">
            <div>
              <h2 class="t-h3">{{ t('github.reposTitle') }}</h2>
              <p class="t-small t-muted">{{ t('github.reposNote') }}</p>
            </div>
            <label class="gh__sort">
              <span class="t-eyebrow">{{ t('github.sortLabel') }}</span>
              <span class="gh__select-wrap">
                <select v-model="sort" class="gh__select">
                  <option value="updated">{{ t('github.sort.updated') }}</option>
                  <option value="stars">{{ t('github.sort.stars') }}</option>
                  <option value="name">{{ t('github.sort.name') }}</option>
                </select>
                <svg class="gh__chevron" viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true">
                  <path d="m2 4 4 4 4-4" />
                </svg>
              </span>
            </label>
          </header>

          <div class="gh__toolbar">
            <SearchField
              v-model="query"
              :label="t('github.searchLabel')"
              :placeholder="t('github.searchPlaceholder')"
              :clear-label="t('common.clear')"
            />
            <FilterChips
              v-if="languageOptions.length > 2"
              v-model="language"
              :options="languageOptions"
              :label="t('github.allLanguages')"
            />
          </div>

          <p class="gh__count" aria-live="polite">
            <span class="t-mono">{{ tp('github.repoCount', repos.length) }}</span>
            <span class="t-mono t-subtle">{{ updatedLabel }}</span>
          </p>

          <ul v-if="repos.length" class="gh__grid">
            <li v-for="repo in repos" :key="repo.id"><RepoCard :repo="repo" /></li>
          </ul>
          <p v-else class="gh__empty t-muted">{{ t('github.emptyRepos') }}</p>
        </div>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.gh {
  padding-top: var(--section-space-sm);
}

/* Notices -------------------------------------------------------------------- */
.gh__notice {
  display: grid;
  justify-items: center;
  gap: var(--space-4);
  padding: var(--space-16) var(--space-6);
  text-align: center;
  border: var(--border-width) dashed var(--color-border);
  border-radius: var(--radius-md);
}

.gh__notice-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
  margin-top: var(--space-2);
}

.gh__banner {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-3);
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  background-color: var(--color-surface-muted);
  border-radius: var(--radius-md);
}

.gh__banner-btn {
  font-weight: var(--weight-medium);
  color: var(--color-text);
  text-decoration: underline;
  text-underline-offset: 3px;
}

/* Layout ---------------------------------------------------------------------- */
.gh__layout {
  display: grid;
  gap: var(--space-12);
}

@media (min-width: 1024px) {
  .gh__layout {
    grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
    gap: var(--space-12);
    align-items: start;
  }
  .gh__aside {
    position: sticky;
    top: calc(var(--header-h) + var(--space-6));
  }
}

.gh__main {
  display: grid;
  gap: var(--space-6);
  min-width: 0;
}

.gh__head {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-4);
}

.gh__head > div {
  display: grid;
  gap: var(--space-2);
}

.gh__sort {
  display: grid;
  gap: var(--space-2);
}

.gh__select {
  height: 2.5rem;
  padding: 0 2.25rem 0 var(--space-3);
  font-size: var(--text-sm);
  background-color: var(--color-surface);
  color: var(--color-text);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-full);
  appearance: none;
  cursor: pointer;
}

.gh__select-wrap {
  position: relative;
  display: inline-flex;
}

.gh__chevron {
  position: absolute;
  top: 50%;
  right: 0.875rem;
  transform: translateY(-50%);
  pointer-events: none;
}

.gh__select:hover,
.gh__select:focus-visible {
  border-color: var(--color-border-strong);
}

.gh__toolbar {
  display: grid;
  gap: var(--space-5);
}

.gh__count {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-2);
  font-size: var(--text-xs);
  padding-bottom: var(--space-3);
  border-bottom: var(--border-width) solid var(--color-border);
}

.gh__grid {
  display: grid;
  gap: var(--space-4);
}

@media (min-width: 640px) {
  .gh__grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

.gh__empty {
  padding-block: var(--space-12);
  text-align: center;
}

/* Skeletons -------------------------------------------------------------------- */
.gh__skeleton {
  min-height: 12rem;
  border-radius: var(--radius-md);
  background: linear-gradient(90deg, var(--skeleton-a) 0%, var(--skeleton-b) 50%, var(--skeleton-a) 100%);
  background-size: 200% 100%;
  animation: shimmer 1.6s linear infinite;
}

.gh__skeleton--profile {
  min-height: 24rem;
}

@keyframes shimmer {
  from { background-position: 200% 0; }
  to { background-position: -200% 0; }
}

@media (prefers-reduced-motion: reduce) {
  .gh__skeleton { animation: none; }
}
</style>
