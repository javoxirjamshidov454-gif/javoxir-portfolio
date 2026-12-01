<script setup>
// Live preview of a deployed project inside an iframe.
//
// Honesty rules:
//  • Only projects with a real `liveUrl` can open this modal.
//  • Sites known to forbid embedding (X-Frame-Options / CSP frame-ancestors,
//    detected by scripts/check-previews.mjs, or `embed: false`) are never loaded
//    into the iframe — a clear fallback with an "Open live website" button is shown.
//  • If a site doesn't finish loading in time, the iframe is replaced by a fallback.
//  • Browser security is never bypassed: no proxies, no header stripping.
import { ref, computed, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'
import previewStatus from '@/data/preview-status.json'
import { usePreview } from '@/composables/usePreview'
import { useScrollLock } from '@/composables/useScrollLock'
import { useI18n } from '@/i18n'
import BaseButton from '@/components/ui/BaseButton.vue'
import IconArrow from '@/components/ui/IconArrow.vue'

const LOAD_TIMEOUT_MS = 15000
const DEVICES = ['desktop', 'tablet', 'mobile']

const { t } = useI18n()
const { state, close } = usePreview()

const project = computed(() => state.project)
const isOpen = computed(() => Boolean(state.project))
useScrollLock(isOpen)

const panel = ref(null)
const phase = ref('loading') // loading | ready | blocked | timeout
const device = ref('desktop')
const frameKey = ref(0)
const isFullscreen = ref(false)
const expanded = ref(false) // CSS fallback where the Fullscreen API is unavailable (iOS)

const fullscreenSupported = typeof document !== 'undefined' && Boolean(document.fullscreenEnabled)

// Embed check result — only trusted when it was made for the URL currently configured
const check = computed(() => {
  const result = project.value && previewStatus[project.value.slug]
  return result && result.url === project.value.liveUrl ? result : null
})
const blocked = computed(() => project.value?.embed === false || check.value?.embeddable === false)
// Bundled demos (public/demos) are served by this site, so they can always be framed
const verified = computed(
  () => project.value?.liveUrl?.startsWith('/') || check.value?.embeddable === true
)

const host = computed(() => {
  try {
    return new URL(project.value.liveUrl, window.location.origin).host
  } catch {
    return project.value?.liveUrl || ''
  }
})

// ---- Loading lifecycle --------------------------------------------------------
let timer
function startLoad() {
  clearTimeout(timer)
  if (blocked.value) {
    phase.value = 'blocked'
    return
  }
  phase.value = 'loading'
  timer = setTimeout(() => {
    if (phase.value === 'loading') phase.value = 'timeout'
  }, LOAD_TIMEOUT_MS)
}

function onFrameLoad() {
  if (phase.value !== 'loading') return
  clearTimeout(timer)
  phase.value = 'ready'
}

function reload() {
  frameKey.value++
  startLoad()
}

// ---- Fullscreen -----------------------------------------------------------------
async function toggleFullscreen() {
  if (!fullscreenSupported) {
    expanded.value = !expanded.value
    return
  }
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await panel.value?.requestFullscreen()
  } catch {
    expanded.value = !expanded.value // request refused → CSS fallback
  }
}

const onFullscreenChange = () => {
  isFullscreen.value = document.fullscreenElement === panel.value
}

const fullscreenActive = computed(() => isFullscreen.value || expanded.value)

// ---- Keyboard: Esc + focus containment ------------------------------------------
// Key events inside the iframe never reach this page, so focus is contained with
//  • `inert` on the page behind the modal, and
//  • two sentinels that wrap focus around when tabbing past either end (incl. out of the iframe).
function onKeydown(event) {
  if (event.key !== 'Escape') return
  if (document.fullscreenElement) return // the browser exits fullscreen first
  if (expanded.value) expanded.value = false
  else close()
}

const focusables = () =>
  [...(panel.value?.querySelectorAll('a[href], button:not([disabled]), iframe') || [])].filter(
    (el) => el.getClientRects().length
  )

const focusFirst = () => focusables()[0]?.focus()
const focusLast = () => focusables().at(-1)?.focus()

function setBackgroundInert(value) {
  const app = document.getElementById('app')
  if (app) app.inert = value
}

watch(project, async (value) => {
  if (value) {
    device.value = 'desktop'
    expanded.value = false
    frameKey.value++
    startLoad()
    document.addEventListener('keydown', onKeydown)
    setBackgroundInert(true)
    await nextTick()
    panel.value?.querySelector('[data-autofocus]')?.focus()
  } else {
    clearTimeout(timer)
    document.removeEventListener('keydown', onKeydown)
    setBackgroundInert(false)
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {})
    expanded.value = false
  }
})

onMounted(() => document.addEventListener('fullscreenchange', onFullscreenChange))
onBeforeUnmount(() => {
  clearTimeout(timer)
  setBackgroundInert(false)
  document.removeEventListener('keydown', onKeydown)
  document.removeEventListener('fullscreenchange', onFullscreenChange)
})
</script>

<template>
  <Teleport to="body">
    <Transition name="preview">
      <div v-if="project" class="preview" @click.self="close">
        <div
          ref="panel"
          class="preview__panel"
          :class="{ 'is-expanded': expanded }"
          role="dialog"
          aria-modal="true"
          :aria-label="t('preview.dialogLabel', { title: project.title })"
        >
          <span class="sr-only" tabindex="0" @focus="focusLast" />
          <!-- Toolbar ---------------------------------------------------------- -->
          <header class="preview__bar">
            <div class="preview__id">
              <span class="preview__dot" :class="{ 'is-live': phase === 'ready' && verified }" aria-hidden="true" />
              <div class="preview__id-text">
                <p class="preview__title">{{ project.title }}</p>
                <a :href="project.liveUrl" target="_blank" rel="noopener noreferrer" class="preview__url t-mono">
                  {{ host }}
                </a>
              </div>
            </div>

            <div v-if="!blocked" class="preview__devices" role="group" :aria-label="t('preview.devices')">
              <button
                v-for="item in DEVICES"
                :key="item"
                type="button"
                class="preview__device-btn"
                :class="{ 'is-active': device === item }"
                :aria-pressed="device === item"
                :title="t(`preview.${item}`)"
                @click="device = item"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true">
                  <template v-if="item === 'desktop'"><rect x="2.5" y="4" width="19" height="12.5" rx="1" /><path d="M8.5 20h7M12 16.5V20" /></template>
                  <rect v-else-if="item === 'tablet'" x="5" y="2.5" width="14" height="19" rx="1.5" />
                  <rect v-else x="7.5" y="2.5" width="9" height="19" rx="1.5" />
                </svg>
                <span class="sr-only">{{ t(`preview.${item}`) }}</span>
              </button>
            </div>

            <div class="preview__tools">
              <button
                v-if="!blocked"
                type="button"
                class="preview__icon-btn"
                :title="t('preview.reload')"
                :aria-label="t('preview.reload')"
                @click="reload"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M20 12a8 8 0 1 1-2.34-5.66M20 4v4.5h-4.5" />
                </svg>
              </button>

              <button
                type="button"
                class="preview__icon-btn"
                :title="fullscreenActive ? t('preview.exitFullscreen') : t('preview.fullscreen')"
                :aria-label="fullscreenActive ? t('preview.exitFullscreen') : t('preview.fullscreen')"
                :aria-pressed="fullscreenActive"
                @click="toggleFullscreen"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path v-if="!fullscreenActive" d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5" />
                  <path v-else d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5" />
                </svg>
              </button>

              <a
                :href="project.liveUrl"
                target="_blank"
                rel="noopener noreferrer"
                class="preview__open"
                :aria-label="t('preview.openNewTab')"
              >
                <span class="preview__open-label">{{ t('preview.openNewTab') }}</span>
                <IconArrow direction="up-right" />
              </a>

              <button
                type="button"
                class="preview__icon-btn preview__close"
                :title="t('preview.close')"
                :aria-label="t('preview.close')"
                data-autofocus
                @click="close"
              >
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6 6 18" />
                </svg>
              </button>
            </div>
          </header>

          <!-- Stage ------------------------------------------------------------- -->
          <div class="preview__stage" :class="`is-${device}`">
            <div v-if="phase === 'loading' || phase === 'ready'" class="preview__device">
              <!--
                sandbox: scripts/forms/popups needed for real sites to work.
                allow-same-origin lets the site use its own storage; note that a project
                hosted on the SAME origin as this portfolio could then reach the parent page —
                fine for your own projects, never embed third-party code on the same origin.
              -->
              <iframe
                :key="frameKey"
                class="preview__frame"
                :class="{ 'is-ready': phase === 'ready' }"
                :src="project.liveUrl"
                :title="t('preview.frameTitle', { title: project.title })"
                sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
                allow="fullscreen"
                referrerpolicy="strict-origin-when-cross-origin"
                @load="onFrameLoad"
              />

              <div v-if="phase === 'loading'" class="preview__state" role="status">
                <span class="preview__spinner" aria-hidden="true" />
                <span class="t-small t-muted">{{ t('preview.loading') }}</span>
              </div>
            </div>

            <!-- Fallback: blocked by the site, or did not load -->
            <div v-else class="preview__fallback" role="alert">
              <span class="preview__fallback-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linejoin="round">
                  <rect x="2.5" y="4" width="19" height="16" rx="1.5" /><path d="M2.5 8h19M9 12.5l6 4.5M15 12.5 9 17" />
                </svg>
              </span>
              <p class="t-h4">{{ phase === 'blocked' ? t('preview.blockedTitle') : t('preview.timeoutTitle') }}</p>
              <p class="t-small t-muted preview__fallback-text">
                {{ phase === 'blocked' ? t('preview.blockedText') : t('preview.timeoutText') }}
              </p>
              <div class="preview__fallback-actions">
                <BaseButton :href="project.liveUrl" arrow="up-right">{{ t('preview.openLive') }}</BaseButton>
                <BaseButton v-if="phase === 'timeout'" variant="secondary" @click="reload">{{ t('preview.retry') }}</BaseButton>
              </div>
            </div>
          </div>

          <!-- Shown until the embed check has confirmed this URL can be framed -->
          <p v-if="phase === 'ready' && !verified" class="preview__note">{{ t('preview.unverified') }}</p>

          <span class="sr-only" tabindex="0" @focus="focusFirst" />
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<style scoped>
.preview {
  position: fixed;
  inset: 0;
  z-index: var(--z-modal);
  display: grid;
  place-items: center;
  padding: clamp(0px, 2.5vw, var(--space-8));
  background-color: rgb(0 0 0 / 0.55);
  backdrop-filter: blur(6px);
  -webkit-backdrop-filter: blur(6px);
}

.preview__panel {
  display: flex;
  flex-direction: column;
  width: min(1480px, 100%);
  height: 100%;
  overflow: hidden;
  color: var(--color-text);
  background-color: var(--color-bg);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-md);
  box-shadow: 0 40px 80px -30px rgb(0 0 0 / 0.6);
}

.preview__panel:fullscreen,
.preview__panel.is-expanded {
  width: 100vw;
  height: 100vh;
  height: 100dvh;
  border: 0;
  border-radius: 0;
}

.preview__panel.is-expanded {
  position: fixed;
  inset: 0;
}

/* Toolbar ---------------------------------------------------------------------- */
.preview__bar {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
  align-items: center;
  gap: var(--space-4);
  padding: var(--space-3) var(--space-4);
  border-bottom: var(--border-width) solid var(--color-border);
}

.preview__id {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  min-width: 0;
}

.preview__dot {
  flex-shrink: 0;
  width: 0.5rem;
  height: 0.5rem;
  border-radius: 50%;
  background-color: var(--color-text-subtle);
  transition: background-color var(--dur-base) var(--ease-out);
}

.preview__dot.is-live {
  background-color: var(--color-success);
}

.preview__id-text {
  display: grid;
  min-width: 0;
}

.preview__title {
  font-family: var(--font-display);
  font-size: var(--text-lg);
  line-height: 1.1;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.preview__url {
  font-size: var(--text-2xs);
  color: var(--color-text-subtle);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.preview__url:hover {
  color: var(--color-text);
  text-decoration: underline;
  text-underline-offset: 3px;
}

.preview__devices {
  grid-column: 2;
  display: inline-flex;
  padding: 3px;
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-full);
}

.preview__device-btn,
.preview__icon-btn {
  display: grid;
  place-items: center;
  width: 2.25rem;
  height: 2.25rem;
  color: var(--color-text-muted);
  border-radius: var(--radius-full);
  transition:
    color var(--dur-base) var(--ease-out),
    background-color var(--dur-base) var(--ease-out);
}

.preview__device-btn:hover,
.preview__icon-btn:hover {
  color: var(--color-text);
  background-color: var(--color-surface-muted);
}

.preview__device-btn.is-active {
  color: var(--color-bg);
  background-color: var(--color-text);
}

.preview__tools {
  grid-column: -2 / -1; /* stays right-aligned even when the device switcher is hidden */
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--space-1);
}

.preview__open {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  height: 2.25rem;
  margin-inline: var(--space-1);
  padding-inline: var(--space-4);
  font-size: var(--text-xs);
  font-weight: var(--weight-medium);
  white-space: nowrap;
  border: var(--border-width) solid var(--color-border-strong);
  border-radius: var(--radius-full);
  transition:
    color var(--dur-base) var(--ease-out),
    background-color var(--dur-base) var(--ease-out);
}

.preview__open:hover {
  color: var(--color-bg);
  background-color: var(--color-text);
}

.preview__close {
  border: var(--border-width) solid var(--color-border);
}

/* Stage ------------------------------------------------------------------------ */
.preview__stage {
  position: relative;
  display: flex;
  justify-content: center;
  flex: 1;
  min-height: 0;
  background-color: var(--color-surface-muted);
  transition: padding var(--dur-slow) var(--ease-out);
}

.preview__device {
  position: relative;
  width: 100%;
  height: 100%;
  overflow: hidden;
  background-color: #fff;
  transition:
    width var(--dur-slow) var(--ease-out),
    border-radius var(--dur-slow) var(--ease-out);
}

.preview__stage.is-tablet,
.preview__stage.is-mobile {
  padding: var(--space-6);
}

.preview__stage.is-tablet .preview__device,
.preview__stage.is-mobile .preview__device {
  border: var(--border-width) solid var(--color-border);
  border-radius: 18px;
  box-shadow: var(--shadow-card);
}

.preview__stage.is-tablet .preview__device { width: min(820px, 100%); }
.preview__stage.is-mobile .preview__device { width: min(390px, 100%); }

.preview__frame {
  display: block;
  width: 100%;
  height: 100%;
  border: 0;
  opacity: 0;
  transition: opacity var(--dur-slow) var(--ease-out);
}

.preview__frame.is-ready {
  opacity: 1;
}

.preview__state {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: var(--space-4);
  background-color: var(--color-surface-muted);
}

.preview__spinner {
  width: 1.75rem;
  height: 1.75rem;
  border: 1.5px solid var(--color-border);
  border-top-color: var(--color-text);
  border-radius: 50%;
  animation: spin 0.9s linear infinite;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}

.preview__fallback {
  align-self: center;
  display: grid;
  justify-items: center;
  gap: var(--space-4);
  max-width: 34rem;
  padding: var(--space-10) var(--space-6);
  text-align: center;
}

.preview__fallback-icon {
  display: grid;
  place-items: center;
  width: 4rem;
  height: 4rem;
  margin-bottom: var(--space-2);
  color: var(--color-text-muted);
  border: var(--border-width) solid var(--color-border);
  border-radius: 50%;
}

.preview__fallback-text {
  line-height: var(--leading-relaxed);
}

.preview__fallback-actions {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: var(--space-2);
  margin-top: var(--space-2);
}

.preview__note {
  padding: var(--space-2) var(--space-4);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  border-top: var(--border-width) solid var(--color-border);
}

/* Small screens: full-screen sheet, no device switcher (the screen *is* the device) */
@media (max-width: 899px) {
  .preview__devices {
    display: none;
  }
  .preview__bar {
    grid-template-columns: minmax(0, 1fr) auto;
  }
  .preview__stage.is-tablet,
  .preview__stage.is-mobile {
    padding: 0;
  }
  .preview__stage .preview__device {
    width: 100% !important;
    border: 0 !important;
    border-radius: 0 !important;
    box-shadow: none !important;
  }
}

@media (max-width: 767px) {
  .preview {
    padding: 0;
  }
  .preview__panel {
    border: 0;
    border-radius: 0;
  }
  .preview__open {
    width: 2.25rem;
    margin: 0;
    padding: 0;
    justify-content: center;
  }
  .preview__open-label {
    display: none;
  }
  .preview__bar {
    padding: var(--space-2) var(--space-3);
    gap: var(--space-2);
  }
}

/* Enter / leave ----------------------------------------------------------------- */
.preview-enter-active,
.preview-leave-active {
  transition: opacity var(--dur-base) var(--ease-standard);
}

.preview-enter-active .preview__panel,
.preview-leave-active .preview__panel {
  transition: transform var(--dur-slow) var(--ease-out);
}

.preview-enter-from,
.preview-leave-to {
  opacity: 0;
}

.preview-enter-from .preview__panel {
  transform: translateY(24px) scale(0.985);
}

@media (prefers-reduced-motion: reduce) {
  .preview__spinner {
    animation-duration: 2.5s;
  }
  .preview-enter-from .preview__panel {
    transform: none;
  }
}
</style>
