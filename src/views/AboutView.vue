<script setup>
import { useI18n } from '@/i18n'
import { navIndex } from '@/data/navigation'
import PageHero from '@/components/sections/PageHero.vue'
import AboutSection from '@/components/sections/AboutSection.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <PageHero
      :index="navIndex('about')"
      :eyebrow="t('nav.about')"
      :title="t('pages.about.title')"
      :lead="t('pages.about.lead')"
    />
    <AboutSection headless />
  </div>
</template>
