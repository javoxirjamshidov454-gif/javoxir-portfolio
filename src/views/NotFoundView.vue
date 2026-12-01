<script setup>
import { useI18n } from '@/i18n'
import PageHero from '@/components/sections/PageHero.vue'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()
</script>

<template>
  <PageHero index="404" :eyebrow="t('notFound.eyebrow')" :title="t('notFound.title')">
    <p class="t-lead">{{ t('notFound.lead') }}</p>
    <BaseButton :to="{ name: 'home' }" arrow="left">{{ t('notFound.back') }}</BaseButton>
  </PageHero>
</template>
