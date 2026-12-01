<script setup>
// Living reference for the design system. Reachable at /styleguide, not linked in nav.
import PageHero from '@/components/sections/PageHero.vue'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import SectionHeading from '@/components/ui/SectionHeading.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import BaseTag from '@/components/ui/BaseTag.vue'
import TextLink from '@/components/ui/TextLink.vue'

const colors = [
  'black', 'gray-900', 'gray-800', 'gray-700', 'gray-600', 'gray-500',
  'gray-400', 'gray-300', 'gray-200', 'gray-100', 'gray-50', 'white'
]

const typeScale = [
  { cls: 't-display', label: 'Display', sample: 'Javoxir' },
  { cls: 't-h1', label: 'H1', sample: 'Precise interfaces' },
  { cls: 't-h2', label: 'H2', sample: 'Selected <em>work</em>' },
  { cls: 't-h3', label: 'H3', sample: 'Designing with intent' },
  { cls: 't-h4', label: 'H4', sample: 'Component architecture' },
  { cls: 't-lead', label: 'Lead', sample: 'A short introduction paragraph that sets the tone of a section.' },
  { cls: 't-body', label: 'Body', sample: 'Body copy is set in Inter for clarity at every size, with a comfortable measure and relaxed leading.' },
  { cls: 't-eyebrow', label: 'Eyebrow', sample: 'Section label' },
  { cls: 't-mono', label: 'Mono', sample: 'vue@3 · vite · gsap' }
]
</script>

<template>
  <div>
    <PageHero index="—" eyebrow="Internal" title="Design system" lead="Tokens, typography and components in one place." />

    <section class="section">
      <BaseContainer>
        <SectionHeading index="A" eyebrow="Color" title="Neutral palette" />
        <ul class="swatches">
          <li v-for="c in colors" :key="c" class="swatch">
            <span class="swatch__chip" :style="{ background: `var(--${c})` }" />
            <span class="t-mono">--{{ c }}</span>
          </li>
        </ul>
      </BaseContainer>
    </section>

    <section class="section">
      <BaseContainer>
        <SectionHeading index="B" eyebrow="Typography" title="Type scale" />
        <div class="type-list">
          <div v-for="t in typeScale" :key="t.label" class="type-row">
            <span class="t-mono t-subtle">{{ t.label }}</span>
            <!-- eslint-disable-next-line vue/no-v-html — static, trusted content -->
            <p :class="t.cls" v-html="t.sample" />
          </div>
        </div>
      </BaseContainer>
    </section>

    <section class="section">
      <BaseContainer>
        <SectionHeading index="C" eyebrow="Components" title="Buttons, links and tags" />
        <div class="demo">
          <div class="cluster">
            <BaseButton arrow>Primary</BaseButton>
            <BaseButton variant="secondary">Secondary</BaseButton>
            <BaseButton variant="ghost" arrow="up-right">Ghost</BaseButton>
            <BaseButton size="sm" variant="secondary">Small</BaseButton>
            <BaseButton size="lg" arrow>Large</BaseButton>
          </div>
          <p class="t-body">
            Inline <TextLink href="#">text link</TextLink> and an
            <TextLink href="#" underline>underlined link</TextLink> inside a paragraph.
          </p>
          <div class="cluster">
            <BaseTag>Vue 3</BaseTag>
            <BaseTag>Vite</BaseTag>
            <BaseTag variant="solid">GSAP</BaseTag>
            <BaseTag variant="muted">Swiper.js</BaseTag>
          </div>
        </div>
      </BaseContainer>
    </section>

    <section class="section is-inverse">
      <BaseContainer>
        <SectionHeading index="D" eyebrow="Inverse" title="Dark surface" description="Any block with .is-inverse flips the semantic tokens." />
        <div class="cluster">
          <BaseButton arrow>Primary</BaseButton>
          <BaseButton variant="secondary">Secondary</BaseButton>
          <BaseTag>Tag</BaseTag>
        </div>
      </BaseContainer>
    </section>
  </div>
</template>

<style scoped>
.swatches {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(9rem, 1fr));
  gap: var(--space-6);
}

.swatch {
  display: grid;
  gap: var(--space-3);
}

.swatch__chip {
  aspect-ratio: 4 / 3;
  border: var(--border-width) solid var(--color-border);
}

.type-list {
  border-top: var(--border-width) solid var(--color-border);
}

.type-row {
  display: grid;
  gap: var(--space-4);
  padding-block: var(--space-8);
  border-bottom: var(--border-width) solid var(--color-border);
}

@media (min-width: 768px) {
  .type-row {
    grid-template-columns: 8rem 1fr;
    align-items: baseline;
  }
}

.demo {
  display: grid;
  gap: var(--space-10);
  --cluster-gap: var(--space-6);
}
</style>
