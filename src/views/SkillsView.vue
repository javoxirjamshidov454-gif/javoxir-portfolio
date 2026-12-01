<script setup>
import { useI18n } from '@/i18n'
import { navIndex } from '@/data/navigation'
import PageHero from '@/components/sections/PageHero.vue'
import TechStackSection from '@/components/sections/TechStackSection.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <PageHero
      :index="navIndex('skills')"
      :eyebrow="t('nav.skills')"
      :title="t('pages.skills.title')"
      :lead="t('pages.skills.lead')"
    />
    <TechStackSection headless />
  </div>
</template>
