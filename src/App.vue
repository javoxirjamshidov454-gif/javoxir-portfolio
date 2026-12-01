<script setup>
import { watchEffect } from 'vue'
import { useRoute } from 'vue-router'
import { site } from '@/data/site'
import { useI18n } from '@/i18n'
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import PreviewModal from '@/components/projects/PreviewModal.vue'

const route = useRoute()
const { t } = useI18n()

// Translated <title> and meta description for every page (re-runs on language change)
const metaDescription = document.querySelector('meta[name="description"]')

watchEffect(() => {
  const page = route.meta.page
  if (!page || route.meta.manualTitle) return

  if (page === 'home') {
    document.title = `${site.name} — ${t('hero.role')}`
    metaDescription?.setAttribute('content', t('meta.home'))
    return
  }

  const title = page === 'notFound' ? t('notFound.eyebrow') : t(`nav.${page}`)
  document.title = `${title} — ${site.name}`
  const lead = t(`pages.${page}.lead`)
  metaDescription?.setAttribute('content', lead.startsWith('pages.') ? t('meta.home') : lead)
})
</script>

<template>
  <a class="skip-link" href="#main">{{ t('common.skip') }}</a>

  <AppHeader />

  <main id="main" class="main" tabindex="-1">
    <RouterView v-slot="{ Component, route: current }">
      <Transition name="page" mode="out-in">
        <component :is="Component" :key="current.path" />
      </Transition>
    </RouterView>
  </main>

  <AppFooter />

  <PreviewModal />
</template>
