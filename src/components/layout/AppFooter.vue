<script setup>
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { navigation } from '@/data/navigation'
import { site, contact, socials } from '@/data/site'
import { useI18n } from '@/i18n'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import TextLink from '@/components/ui/TextLink.vue'
import IconArrow from '@/components/ui/IconArrow.vue'

const { t } = useI18n()
const year = new Date().getFullYear()

// The big CTA writes an email when one is configured, otherwise opens the contact page
const ctaLink = computed(() =>
  contact.email ? { href: `mailto:${contact.email}` } : { to: { name: 'contact' } }
)

const scrollToTop = () => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<template>
  <footer class="footer is-inverse">
    <BaseContainer>
      <div class="footer__cta">
        <p class="t-eyebrow">{{ t('footer.eyebrow') }}</p>
        <component
          :is="ctaLink.to ? RouterLink : 'a'"
          v-bind="ctaLink"
          class="footer__email t-h1"
        >
          {{ t('footer.titleStart') }} <em>{{ t('footer.titleEm') }}</em> {{ t('footer.titleEnd') }}
          <IconArrow direction="up-right" class="footer__email-icon" />
        </component>
      </div>

      <div class="footer__grid">
        <div class="footer__col">
          <p class="t-eyebrow">{{ t('footer.contact') }}</p>
          <TextLink v-if="contact.email" :href="`mailto:${contact.email}`">{{ contact.email }}</TextLink>
          <TextLink v-else :to="{ name: 'contact' }">{{ t('nav.contact') }}</TextLink>
          <span class="t-muted">{{ t('hero.location') }}</span>
        </div>

        <nav class="footer__col" :aria-label="t('footer.navigate')">
          <p class="t-eyebrow">{{ t('footer.navigate') }}</p>
          <ul class="footer__list">
            <li v-for="item in navigation" :key="item.name">
              <TextLink :to="{ name: item.name }">{{ t(`nav.${item.name}`) }}</TextLink>
            </li>
          </ul>
        </nav>

        <div v-if="socials.length" class="footer__col">
          <p class="t-eyebrow">{{ t('footer.elsewhere') }}</p>
          <ul class="footer__list">
            <li v-for="social in socials" :key="social.label">
              <TextLink :href="social.href">{{ social.label }}</TextLink>
            </li>
          </ul>
        </div>
      </div>

      <div class="footer__bottom">
        <span class="t-mono t-subtle">© {{ year }} {{ site.name }}. {{ t('footer.rights') }}</span>
        <button type="button" class="footer__top t-mono" @click="scrollToTop">
          {{ t('footer.backToTop') }}
          <IconArrow direction="up" />
        </button>
      </div>
    </BaseContainer>
  </footer>
</template>

<style scoped>
.footer {
  padding-top: var(--section-space);
  padding-bottom: var(--space-8);
}

.footer__cta {
  display: grid;
  gap: var(--space-8);
  padding-bottom: var(--section-space-sm);
}

.footer__email {
  display: inline-block;
  max-width: 16ch;
  transition: opacity var(--dur-base) var(--ease-out);
}

.footer__email-icon {
  display: inline-block;
  width: 0.6em;
  height: 0.6em;
  margin-left: 0.15em;
  vertical-align: baseline;
  stroke-width: 1;
}

.footer__email:hover .footer__email-icon {
  transform: rotate(-45deg) translateX(6px);
}

.footer__grid {
  display: grid;
  gap: var(--space-12);
  padding-block: var(--space-12);
  border-top: var(--border-width) solid var(--color-border);
}

@media (min-width: 768px) {
  .footer__grid {
    grid-template-columns: 2fr 1fr 1fr;
  }
}

.footer__col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-3);
  font-size: var(--text-sm);
}

.footer__col .t-eyebrow {
  margin-bottom: var(--space-2);
}

.footer__list {
  display: grid;
  gap: var(--space-3);
}

.footer__bottom {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
  padding-top: var(--space-8);
  border-top: var(--border-width) solid var(--color-border);
}

.footer__top {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-text-muted);
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
  transition: color var(--dur-base) var(--ease-out);
}

.footer__top:hover {
  color: var(--color-text);
}
</style>
