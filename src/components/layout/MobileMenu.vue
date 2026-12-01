<script setup>
import { ref, watch, nextTick, onBeforeUnmount, toRef } from 'vue'
import { navigation } from '@/data/navigation'
import { contact, socials } from '@/data/site'
import { useScrollLock } from '@/composables/useScrollLock'
import TextLink from '@/components/ui/TextLink.vue'
import LanguageSwitch from '@/components/ui/LanguageSwitch.vue'
import { useI18n } from '@/i18n'
import { useRoute } from 'vue-router'

const route = useRoute()

const { t } = useI18n()

// Attributes (like id) are bound to the panel, not the Teleport root
defineOptions({ inheritAttrs: false })

const props = defineProps({
  open: { type: Boolean, default: false }
})
const emit = defineEmits(['close'])

const panel = ref(null)
useScrollLock(toRef(props, 'open'))

const onKeydown = (event) => {
  if (event.key === 'Escape') emit('close')
}

watch(
  () => props.open,
  async (open) => {
    if (open) {
      document.addEventListener('keydown', onKeydown)
      await nextTick()
      panel.value?.querySelector('a')?.focus({ preventScroll: true })
    } else {
      document.removeEventListener('keydown', onKeydown)
    }
  }
)

onBeforeUnmount(() => document.removeEventListener('keydown', onKeydown))
</script>

<template>
  <Teleport to="body">
    <Transition name="menu">
      <div
        v-if="open"
        ref="panel"
        class="mobile-menu"
        v-bind="$attrs"
        role="dialog"
        aria-modal="true"
        :aria-label="t('nav.menu')"
      >
        <nav class="mobile-menu__nav container" :aria-label="t('nav.menu')">
          <ul class="mobile-menu__list">
            <li
              v-for="(item, i) in navigation"
              :key="item.name"
              class="mobile-menu__item"
              :style="{ '--i': i }"
            >
              <RouterLink
                :to="{ name: item.name }"
                class="mobile-menu__link"
                :class="{ 'router-link-active': route.meta.section === item.name }"
              >
                <span class="t-mono t-subtle">{{ item.index }}</span>
                <span class="mobile-menu__label">{{ t(`nav.${item.name}`) }}</span>
              </RouterLink>
            </li>
          </ul>
        </nav>

        <div class="mobile-menu__footer container">
          <LanguageSwitch class="mobile-menu__lang" />
          <TextLink v-if="contact.email" :href="`mailto:${contact.email}`" class="t-small">{{ contact.email }}</TextLink>
          <ul class="mobile-menu__socials">
            <li v-for="social in socials" :key="social.label">
              <TextLink :href="social.href" class="t-small t-muted">{{ social.label }}</TextLink>
            </li>
          </ul>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.mobile-menu {
  position: fixed;
  inset: 0;
  z-index: var(--z-menu);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding-top: calc(var(--header-h) + var(--space-8));
  padding-bottom: var(--space-8);
  background-color: var(--color-bg);
  overflow-y: auto;
}

.mobile-menu__list {
  border-top: var(--border-width) solid var(--color-border);
}

.mobile-menu__item {
  border-bottom: var(--border-width) solid var(--color-border);
}

.mobile-menu__link {
  display: flex;
  align-items: baseline;
  gap: var(--space-4);
  padding-block: var(--space-4);
}

.mobile-menu__label {
  font-family: var(--font-display);
  font-size: clamp(2.25rem, 1.5rem + 4vw, 3.5rem);
  line-height: 1;
  letter-spacing: var(--tracking-tight);
  transition: transform var(--dur-slow) var(--ease-out);
}

.mobile-menu__link:hover .mobile-menu__label,
.mobile-menu__link.router-link-active .mobile-menu__label {
  font-style: italic;
  transform: translateX(var(--space-2));
}

.mobile-menu__footer {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: var(--space-4);
  padding-top: var(--space-10);
}

.mobile-menu__lang {
  flex-basis: 100%;
}

.mobile-menu__socials {
  display: flex;
  gap: var(--space-6);
}

/* Enter / leave */
.menu-enter-active,
.menu-leave-active {
  transition: opacity var(--dur-base) var(--ease-standard);
}
.menu-enter-from,
.menu-leave-to {
  opacity: 0;
}

.menu-enter-active .mobile-menu__item {
  transition:
    opacity var(--dur-slow) var(--ease-out),
    transform var(--dur-slow) var(--ease-out);
  transition-delay: calc(60ms + var(--i) * 45ms);
}
.menu-enter-from .mobile-menu__item {
  opacity: 0;
  transform: translateY(16px);
}
</style>
