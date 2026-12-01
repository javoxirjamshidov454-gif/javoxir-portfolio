<script setup>
// Live Preview · GitHub · Details.
// Missing URLs render as clearly unavailable — never as working buttons.
import { useI18n } from '@/i18n'
import { usePreview } from '@/composables/usePreview'
import BaseButton from '@/components/ui/BaseButton.vue'

defineProps({
  project: { type: Object, required: true },
  showDetails: { type: Boolean, default: true },
  size: { type: String, default: 'sm' }
})

const { t } = useI18n()
const preview = usePreview()
</script>

<template>
  <div class="actions">
    <BaseButton
      v-if="project.liveUrl"
      :size="size"
      class="actions__preview"
      aria-haspopup="dialog"
      @click="preview.open(project)"
    >
      <span class="actions__live" aria-hidden="true" />
      {{ t('preview.button') }}
    </BaseButton>
    <BaseButton v-else :size="size" variant="secondary" disabled>
      {{ t('preview.unavailable') }}
    </BaseButton>

    <BaseButton
      :href="project.repoUrl || null"
      :disabled="!project.repoUrl"
      :title="project.repoUrl ? null : t('projects.unavailable')"
      variant="secondary"
      :size="size"
      arrow="up-right"
    >
      {{ t('projects.repo') }}
    </BaseButton>

    <BaseButton
      v-if="showDetails"
      :to="{ name: 'project', params: { slug: project.slug } }"
      variant="ghost"
      :size="size"
      arrow
    >
      {{ t('projects.details') }}
    </BaseButton>
  </div>
</template>

<style scoped>
.actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: var(--space-2) var(--space-3);
}

/* Small pulsing dot = "live" */
.actions__live {
  position: relative;
  width: 0.4375rem;
  height: 0.4375rem;
  border-radius: 50%;
  background-color: var(--color-success);
}

.actions__live::after {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background-color: inherit;
  animation: live-pulse 2.2s var(--ease-out) infinite;
}

@keyframes live-pulse {
  0% { transform: scale(1); opacity: 0.7; }
  70%, 100% { transform: scale(2.6); opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .actions__live::after { animation: none; }
}
</style>
