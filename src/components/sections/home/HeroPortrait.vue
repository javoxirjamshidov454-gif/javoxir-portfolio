<script setup>
// Portrait frame for the hero. Expects a transparent cut-out (PNG/WebP);
// the subject sits on a soft neutral panel, anchored to the bottom edge.
// Falls back to a monogram placeholder until the image file exists.
import { ref } from 'vue'
import { asset } from '@/utils/asset'
import { isDev } from '@/data/site'

const props = defineProps({
  src: { type: String, default: '' },
  alt: { type: String, required: true },
  pendingLabel: { type: String, default: 'Portrait' },
  caption: { type: String, default: '' },
  fit: { type: String, default: 'photo' }, // 'photo' | 'cutout'
  captionEnd: { type: String, default: '' }
})

const status = ref(props.src ? 'loading' : 'missing') // loading | loaded | missing
</script>

<template>
  <figure class="portrait">
    <div class="portrait__frame">
      <img
        v-if="src && status !== 'missing'"
        class="portrait__img"
        :class="[`portrait__img--${fit}`, { 'is-loaded': status === 'loaded' }]"
        :src="asset(src)"
        :alt="alt"
        width="1200"
        height="1500"
        fetchpriority="high"
        decoding="async"
        @load="status = 'loaded'"
        @error="status = 'missing'"
      />

      <div v-if="status === 'missing'" class="portrait__placeholder" aria-hidden="true">
        <span class="portrait__monogram">J</span>
        <span v-if="isDev" class="portrait__pending t-mono">{{ pendingLabel }}</span>
      </div>

      <span class="portrait__corner portrait__corner--tl t-mono" aria-hidden="true">( 01 )</span>
      <span class="portrait__corner portrait__corner--tr t-mono" aria-hidden="true">{{ new Date().getFullYear() }}</span>
    </div>

    <figcaption v-if="caption" class="portrait__caption t-mono">
      <span>{{ caption }}</span>
      <span class="portrait__line" aria-hidden="true" />
      <span>{{ captionEnd }}</span>
    </figcaption>
  </figure>
</template>

<style scoped>
.portrait {
  display: grid;
  gap: var(--space-4);
}

.portrait__frame {
  position: relative;
  aspect-ratio: 4 / 5;
  overflow: hidden;
  background:
    radial-gradient(120% 70% at 50% 100%, var(--portrait-glow) 0%, transparent 70%),
    var(--portrait-bg);
}

.portrait__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity var(--dur-slow) var(--ease-out);
}

.portrait__img--cutout {
  object-fit: contain;
  object-position: 50% 100%;
}

.portrait__img--photo {
  object-fit: cover;
  object-position: 50% 18%; /* keeps the face in the upper third */
}

.portrait__img.is-loaded {
  opacity: 1;
}

.portrait__placeholder {
  position: absolute;
  inset: 0;
  display: grid;
  place-content: center;
  justify-items: center;
  gap: var(--space-4);
  text-align: center;
}

.portrait__monogram {
  display: block;
  padding-bottom: 0.2em; /* room for the italic J's long descender */
  font-family: var(--font-display);
  font-size: clamp(8rem, 20vw, 16rem);
  font-style: italic;
  line-height: 1;
  color: var(--color-text-subtle);
  opacity: 0.45;
}

.portrait__pending {
  padding: var(--space-2) var(--space-3);
  font-size: var(--text-2xs);
  color: var(--color-text-muted);
  border: var(--border-width) dashed var(--color-text-subtle);
  border-radius: var(--radius-md);
}

.portrait__corner {
  position: absolute;
  top: var(--space-4);
  font-size: var(--text-2xs);
  color: var(--color-text-subtle);
  letter-spacing: var(--tracking-widest);
}

.portrait__corner--tl { left: var(--space-4); }
.portrait__corner--tr { right: var(--space-4); }

.portrait__caption {
  display: flex;
  align-items: center;
  gap: var(--space-3);
  font-size: var(--text-2xs);
  color: var(--color-text-subtle);
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
}

.portrait__line {
  flex: 1;
  height: var(--border-width);
  background-color: var(--color-border);
}
</style>
