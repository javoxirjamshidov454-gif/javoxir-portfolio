<script setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { navigation } from '@/data/navigation'
import { site } from '@/data/site'
import { useScrollState } from '@/composables/useScrollState'
import { useMediaQuery } from '@/composables/useMediaQuery'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import MenuToggle from './MenuToggle.vue'
import MobileMenu from './MobileMenu.vue'
import LanguageSwitch from '@/components/ui/LanguageSwitch.vue'
import ThemeToggle from '@/components/ui/ThemeToggle.vue'
import { useI18n } from '@/i18n'

const route = useRoute()
const { t } = useI18n()
const menuOpen = ref(false)
const { scrolled, hidden } = useScrollState()
const isDesktop = useMediaQuery('(min-width: 1024px)')

// Primary nav excludes Contact — it's the CTA button
const links = navigation.filter((item) => item.name !== 'contact')

const closeMenu = () => (menuOpen.value = false)

watch(() => route.fullPath, closeMenu)
watch(isDesktop, (desktop) => desktop && closeMenu())
</script>

<template>
  <header
    class="header"
    :class="{
      'is-scrolled': scrolled || menuOpen,
      'is-hidden': hidden && !menuOpen
    }"
  >
    <BaseContainer class="header__inner">
      <RouterLink :to="{ name: 'home' }" class="header__logo" :aria-label="`${site.name} — ${t('nav.home')}`">
        {{ site.name }}<span class="header__logo-dot">.</span>
      </RouterLink>

      <nav class="header__nav" :aria-label="t('nav.menu')">
        <ul class="header__list">
          <li v-for="item in links" :key="item.name">
            <RouterLink
              :to="{ name: item.name }"
              class="header__link"
              :class="{ 'router-link-active': route.meta.section === item.name }"
            >
              <span class="header__index t-mono">{{ item.index }}</span>
              <span class="header__label">{{ t(`nav.${item.name}`) }}</span>
            </RouterLink>
          </li>
        </ul>
      </nav>

      <div class="header__actions">
        <LanguageSwitch class="header__lang" />
        <ThemeToggle />
        <BaseButton :to="{ name: 'contact' }" variant="secondary" size="sm" class="header__cta">
          {{ t('nav.cta') }}
        </BaseButton>
        <MenuToggle
          class="header__toggle"
          :open="menuOpen"
          controls="mobile-menu"
          @toggle="menuOpen = !menuOpen"
        />
      </div>
    </BaseContainer>
  </header>

  <MobileMenu id="mobile-menu" :open="menuOpen" @close="closeMenu" />
</template>

<style scoped>
.header {
  position: fixed;
  inset: 0 0 auto;
  z-index: var(--z-header);
  height: var(--header-h);
  border-bottom: var(--border-width) solid transparent;
  transition:
    transform var(--dur-slow) var(--ease-out),
    background-color var(--dur-base) var(--ease-standard),
    border-color var(--dur-base) var(--ease-standard);
}

.header.is-scrolled {
  background-color: color-mix(in srgb, var(--color-bg) 86%, transparent);
  backdrop-filter: saturate(140%) blur(14px);
  -webkit-backdrop-filter: saturate(140%) blur(14px);
  border-bottom-color: var(--color-border);
}

.header.is-hidden {
  transform: translateY(-100%);
}

.header__inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-8);
  height: 100%;
}

.header__logo {
  font-family: var(--font-display);
  font-size: 1.625rem;
  line-height: 1;
  letter-spacing: var(--tracking-tight);
}

.header__logo-dot {
  display: inline-block;
  transition: transform var(--dur-slow) var(--ease-out);
}

.header__logo:hover .header__logo-dot {
  transform: translateX(4px);
}

/* Desktop navigation */
.header__nav {
  display: none;
}

.header__list {
  display: flex;
  align-items: center;
  gap: clamp(var(--space-6), 2.4vw, var(--space-10));
}

.header__link {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: var(--space-2);
  padding-block: var(--space-2);
  font-size: var(--text-sm);
  color: var(--color-text-muted);
  transition: color var(--dur-base) var(--ease-out);
}

.header__index {
  font-size: var(--text-2xs);
  color: var(--color-text-subtle);
}

.header__label {
  position: relative;
}

.header__label::after {
  content: '';
  position: absolute;
  left: 0;
  bottom: -3px;
  width: 100%;
  height: 1px;
  background-color: currentColor;
  transform: scaleX(0);
  transform-origin: right;
  transition: transform var(--dur-slow) var(--ease-out);
}

.header__link:hover,
.header__link.router-link-active {
  color: var(--color-text);
}

.header__link:hover .header__label::after,
.header__link.router-link-active .header__label::after {
  transform: scaleX(1);
  transform-origin: left;
}

.header__actions {
  display: flex;
  align-items: center;
  gap: var(--space-2);
}

.header__cta {
  margin-left: var(--space-2);
}

/* Very small phones: language switch moves into the mobile menu */
@media (max-width: 419px) {
  .header__lang {
    display: none;
  }
}

.header__cta {
  display: none;
}

@media (min-width: 640px) {
  .header__cta {
    display: inline-flex;
  }
}

@media (min-width: 1024px) {
  .header__nav {
    display: block;
  }
  .header__toggle {
    display: none;
  }
}
</style>
