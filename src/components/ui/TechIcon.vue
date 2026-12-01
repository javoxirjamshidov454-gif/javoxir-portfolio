<script setup>
// Renders an official brand mark (simple-icons object: { path, hex, title })
// or a neutral line glyph for concepts without a logo.
import { computed } from 'vue'

const props = defineProps({
  logo: { type: Object, default: null },
  glyph: {
    type: String,
    default: null,
    validator: (v) => ['responsive', 'api', 'editor'].includes(v)
  },
  size: { type: String, default: '1.75rem' }
})

// Near-black brand marks (GitHub, Express, Three.js) would vanish in dark mode,
// so they take the current text color instead of their brand hex.
const brand = computed(() => {
  if (!props.logo) return 'currentColor'
  const hex = props.logo.hex
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b
  return luminance < 0.15 ? 'var(--color-text)' : `#${hex}`
})
</script>

<template>
  <span
    class="tech-icon"
    :style="{ '--icon-size': size, '--brand': brand }"
    aria-hidden="true"
  >
    <svg v-if="logo" viewBox="0 0 24 24" fill="currentColor" focusable="false">
      <path :d="logo.path" />
    </svg>

    <svg
      v-else
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="1.5"
      stroke-linecap="round"
      stroke-linejoin="round"
      focusable="false"
    >
      <!-- Responsive: desktop + phone -->
      <template v-if="glyph === 'responsive'">
        <rect x="1.75" y="4" width="14.5" height="10.5" rx="1" />
        <path d="M6.5 18.5h5M9 14.5v4" />
        <rect x="17.5" y="9" width="4.75" height="10.5" rx="1" />
        <path d="M19.6 17.4h.6" />
      </template>

      <!-- API: request / response -->
      <template v-else-if="glyph === 'api'">
        <path d="M3 8.5h15M14.5 5l3.5 3.5-3.5 3.5" />
        <path d="M21 15.5H6M9.5 12 6 15.5 9.5 19" />
      </template>

      <!-- Code editor -->
      <template v-else-if="glyph === 'editor'">
        <rect x="2.5" y="3.5" width="19" height="17" rx="1.5" />
        <path d="M2.5 7.5h19" />
        <path d="M10 11.5 7.5 14l2.5 2.5M14 11.5l2.5 2.5-2.5 2.5" />
      </template>
    </svg>
  </span>
</template>

<style scoped>
.tech-icon {
  display: inline-grid;
  place-items: center;
  width: var(--icon-size);
  height: var(--icon-size);
  color: var(--color-text);
  transition: color var(--dur-base) var(--ease-out);
}

.tech-icon svg {
  width: 100%;
  height: 100%;
}
</style>
