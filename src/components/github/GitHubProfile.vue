<script setup>
// Profile card — every value comes from the GitHub API response.
import { computed } from 'vue'
import { useI18n } from '@/i18n'
import { formatDate, formatNumber } from '@/utils/format'
import BaseButton from '@/components/ui/BaseButton.vue'

const props = defineProps({
  profile: { type: Object, required: true }
})

const { t, locale } = useI18n()

const stats = computed(() => [
  { label: t('github.repos'), value: props.profile.publicRepos },
  { label: t('github.followers'), value: props.profile.followers },
  { label: t('github.following'), value: props.profile.following }
])

const blogUrl = computed(() => {
  const blog = props.profile.blog
  if (!blog) return ''
  return /^https?:\/\//.test(blog) ? blog : `https://${blog}`
})
</script>

<template>
  <div class="profile">
    <div class="profile__head">
      <img
        class="profile__avatar"
        :src="profile.avatar"
        :alt="profile.name"
        width="88"
        height="88"
        loading="lazy"
      />
      <div class="profile__id">
        <p class="t-h3">{{ profile.name }}</p>
        <a :href="profile.url" target="_blank" rel="noopener noreferrer" class="t-mono t-muted">@{{ profile.login }}</a>
      </div>
    </div>

    <p v-if="profile.bio" class="profile__bio">{{ profile.bio }}</p>

    <dl class="profile__stats">
      <div v-for="stat in stats" :key="stat.label" class="profile__stat">
        <dd class="profile__value">{{ formatNumber(stat.value, locale) }}</dd>
        <dt class="t-eyebrow">{{ stat.label }}</dt>
      </div>
    </dl>

    <ul class="profile__info t-small t-muted">
      <li v-if="profile.location">{{ profile.location }}</li>
      <li v-if="blogUrl">
        <a :href="blogUrl" target="_blank" rel="noopener noreferrer" class="profile__link">{{ profile.blog }}</a>
      </li>
      <li v-if="profile.createdAt">{{ t('github.joined', { date: formatDate(profile.createdAt, locale) }) }}</li>
    </ul>

    <BaseButton :href="profile.url" variant="secondary" arrow="up-right" class="profile__cta">
      {{ t('github.viewProfile') }}
    </BaseButton>
  </div>
</template>

<style scoped>
.profile {
  display: grid;
  gap: var(--space-6);
  padding: var(--space-6);
  background-color: var(--color-surface);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-md);
}

.profile__head {
  display: flex;
  align-items: center;
  gap: var(--space-4);
}

.profile__avatar {
  width: 4.5rem;
  height: 4.5rem;
  border-radius: 50%;
  border: var(--border-width) solid var(--color-border);
  background-color: var(--color-surface-muted);
  object-fit: cover;
}

.profile__id {
  display: grid;
  gap: var(--space-1);
  min-width: 0;
}

.profile__id a:hover {
  color: var(--color-text);
}

.profile__bio {
  line-height: var(--leading-relaxed);
}

.profile__stats {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  border-block: var(--border-width) solid var(--color-border);
}

.profile__stat {
  display: flex;
  flex-direction: column-reverse;
  gap: var(--space-2);
  padding-block: var(--space-4);
}

.profile__stat + .profile__stat {
  padding-left: var(--space-4);
  border-left: var(--border-width) solid var(--color-border);
}

.profile__value {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  line-height: 1;
}

.profile__stat .t-eyebrow {
  font-size: var(--text-2xs);
  overflow: hidden;
  text-overflow: ellipsis;
}

.profile__info {
  display: grid;
  gap: var(--space-2);
}

.profile__link {
  text-decoration: underline;
  text-underline-offset: 3px;
}

.profile__cta {
  justify-self: start;
}
</style>
