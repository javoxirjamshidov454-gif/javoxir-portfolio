<script setup>
import { useI18n } from '@/i18n'
import { navIndex } from '@/data/navigation'
import PageHero from '@/components/sections/PageHero.vue'
import GitHubSection from '@/components/sections/GitHubSection.vue'

const { t } = useI18n()
</script>

<template>
  <div>
    <PageHero
      :index="navIndex('github')"
      :eyebrow="t('nav.github')"
      :title="t('pages.github.title')"
      :lead="t('pages.github.lead')"
    />
    <GitHubSection />
  </div>
</template>
