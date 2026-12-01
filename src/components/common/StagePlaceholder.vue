<script setup>
// Temporary block for sections that will be built in upcoming stages.
// Delete once every page has real content.
import BaseContainer from '@/components/ui/BaseContainer.vue'
import { useI18n } from '@/i18n'

const { t } = useI18n()

defineProps({
  label: { type: String, default: '' },
  note: { type: String, default: '' }
})
</script>

<template>
  <section class="section">
    <BaseContainer>
      <div class="placeholder">
        <span class="t-eyebrow">{{ label || t('placeholder.label') }}</span>
        <p class="t-muted t-small">{{ note || t('placeholder.note') }}</p>
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.placeholder {
  display: grid;
  place-items: center;
  gap: var(--space-3);
  min-height: 18rem;
  padding: var(--space-10);
  text-align: center;
  border: var(--border-width) dashed var(--color-border);
}
</style>
