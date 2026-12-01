<script setup>
// Email · Telegram · GitHub — built only from configured values in src/data/site.js.
// Unconfigured channels are hidden in production and shown as dashed hints in dev.
import { ref, computed } from 'vue'
import { contact, github, isDev } from '@/data/site'
import { useI18n } from '@/i18n'
import IconArrow from '@/components/ui/IconArrow.vue'

const { t } = useI18n()

const channels = computed(() =>
  [
    {
      id: 'email',
      label: t('contact.email'),
      value: contact.email,
      href: contact.email ? `mailto:${contact.email}` : '',
      action: t('contact.emailAction'),
      copy: contact.email,
      config: 'EMAIL'
    },
    {
      id: 'telegram',
      label: t('contact.telegram'),
      value: contact.telegram?.name || '',
      href: contact.telegram?.url || '',
      action: t('contact.telegramAction'),
      config: 'TELEGRAM_USERNAME'
    },
    {
      id: 'github',
      label: t('contact.github'),
      value: github.username ? `github.com/${github.username}` : '',
      href: github.url,
      action: t('contact.githubAction'),
      config: 'GITHUB_USERNAME'
    }
  ].filter((channel) => channel.href || isDev)
)

const copied = ref('')
let timer
async function copy(channel) {
  try {
    await navigator.clipboard.writeText(channel.copy)
    copied.value = channel.id
    clearTimeout(timer)
    timer = setTimeout(() => (copied.value = ''), 1800)
  } catch {
    /* clipboard unavailable — the mailto link still works */
  }
}
</script>

<template>
  <div v-if="channels.length" class="channels">
    <h2 class="t-eyebrow">{{ t('contact.channelsTitle') }}</h2>

    <ul class="channels__list">
      <li v-for="channel in channels" :key="channel.id" class="channel" :class="{ 'is-placeholder': !channel.href }">
        <span class="channel__label t-mono">{{ channel.label }}</span>

        <template v-if="channel.href">
          <a
            :href="channel.href"
            class="channel__link"
            :target="channel.id === 'email' ? null : '_blank'"
            :rel="channel.id === 'email' ? null : 'noopener noreferrer'"
          >
            <span class="channel__value">{{ channel.value }}</span>
            <span class="channel__action t-small">
              {{ channel.action }} <IconArrow direction="up-right" />
            </span>
          </a>
          <button
            v-if="channel.copy"
            type="button"
            class="channel__copy t-mono"
            :aria-label="`${t('contact.copy')}: ${channel.value}`"
            @click="copy(channel)"
          >
            {{ copied === channel.id ? t('contact.copied') : t('contact.copy') }}
          </button>
        </template>

        <!-- Development-only placeholder -->
        <p v-else class="channel__hint t-mono">
          {{ t('common.notConfigured') }} — {{ t('common.configHint', { field: channel.config }) }}
        </p>
      </li>
    </ul>
  </div>
</template>

<style scoped>
.channels {
  display: grid;
  gap: var(--space-6);
}

.channels__list {
  border-top: var(--border-width) solid var(--color-border-strong);
}

.channel {
  position: relative;
  display: grid;
  grid-template-columns: 1fr auto;
  align-items: center;
  gap: var(--space-2) var(--space-4);
  padding-block: var(--space-6);
  border-bottom: var(--border-width) solid var(--color-border);
}

.channel__label {
  grid-column: 1 / -1;
  font-size: var(--text-2xs);
  color: var(--color-text-subtle);
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
}

.channel__link {
  display: grid;
  gap: var(--space-2);
  min-width: 0;
}

.channel__value {
  font-family: var(--font-display);
  font-size: var(--text-xl);
  line-height: var(--leading-tight);
  letter-spacing: var(--tracking-tight);
  overflow-wrap: anywhere;
  transition: transform var(--dur-slow) var(--ease-out);
}

.channel__action {
  display: inline-flex;
  align-items: center;
  gap: var(--space-1);
  color: var(--color-text-muted);
  transition: color var(--dur-base) var(--ease-out);
}

@media (hover: hover) {
  .channel__link:hover .channel__value {
    font-style: italic;
    transform: translateX(var(--space-2));
  }
  .channel__link:hover .channel__action {
    color: var(--color-text);
  }
}

.channel__copy {
  align-self: start;
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-2xs);
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
  color: var(--color-text-muted);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-full);
  transition:
    color var(--dur-base) var(--ease-out),
    border-color var(--dur-base) var(--ease-out);
}

.channel__copy:hover {
  color: var(--color-text);
  border-color: var(--color-border-strong);
}

.channel__hint {
  grid-column: 1 / -1;
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  border: var(--border-width) dashed var(--color-text-subtle);
  border-radius: var(--radius-md);
}
</style>
