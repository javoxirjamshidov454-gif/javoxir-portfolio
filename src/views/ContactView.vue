<script setup>
import { ref } from 'vue'
import { useI18n } from '@/i18n'
import { navIndex } from '@/data/navigation'
import { useReveal } from '@/composables/useReveal'
import PageHero from '@/components/sections/PageHero.vue'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import ContactChannels from '@/components/contact/ContactChannels.vue'
import ContactForm from '@/components/contact/ContactForm.vue'

const { t } = useI18n()
const root = ref(null)
useReveal(root)
</script>

<template>
  <div>
    <PageHero
      :index="navIndex('contact')"
      :eyebrow="t('nav.contact')"
      :title="t('pages.contact.title')"
      :lead="t('pages.contact.lead')"
    />

    <section ref="root" class="section contact">
      <BaseContainer class="contact__grid">
        <ContactChannels data-reveal />
        <ContactForm data-reveal />
      </BaseContainer>
    </section>
  </div>
</template>

<style scoped>
.contact {
  padding-top: var(--section-space-sm);
}

.contact__grid {
  display: grid;
  gap: var(--space-16);
}

@media (min-width: 1024px) {
  .contact__grid {
    grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
    gap: var(--space-24);
    align-items: start;
  }
}
</style>
