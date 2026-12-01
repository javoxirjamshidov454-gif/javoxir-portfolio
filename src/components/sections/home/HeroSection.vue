<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { site } from '@/data/site'
import { useI18n } from '@/i18n'
import { gsap } from '@/lib/gsap'
import BaseContainer from '@/components/ui/BaseContainer.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import StatusBadge from '@/components/ui/StatusBadge.vue'
import IconArrow from '@/components/ui/IconArrow.vue'
import HeroPortrait from './HeroPortrait.vue'

const { t } = useI18n()
const root = ref(null)
let ctx

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

  ctx = gsap.context(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } })

    tl.fromTo(
      '.portrait__frame',
      { clipPath: 'inset(100% 0% 0% 0%)' },
      { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.4, ease: 'power4.inOut' },
      0
    )
      .from('.portrait__frame img', { scale: 1.12, duration: 2, ease: 'power3.out' }, 0.2)
      .from('.hero__name-inner', { yPercent: 110, duration: 1.3 }, 0.15)
      .from(
        '[data-hero-reveal]',
        { y: 24, autoAlpha: 0, duration: 1, stagger: 0.08 },
        0.45
      )
  }, root.value)
})

onBeforeUnmount(() => ctx?.revert())
</script>

<template>
  <section ref="root" class="hero" aria-labelledby="hero-title">
    <BaseContainer class="hero__grid">
      <!-- Left: identity + intro -->
      <div class="hero__content">
        <div class="hero__top" data-hero-reveal>
          <StatusBadge :tone="site.available ? 'available' : 'busy'">
            {{ t('hero.status') }}
          </StatusBadge>
        </div>

        <div class="hero__heading">
          <p class="hero__eyebrow t-eyebrow" data-hero-reveal>
            {{ t('hero.eyebrow') }} — {{ new Date().getFullYear() }}
          </p>

          <h1 id="hero-title" class="hero__name">
            <span class="hero__name-mask">
              <span class="hero__name-inner">{{ site.name }}<span class="hero__dot">.</span></span>
            </span>
          </h1>

          <p class="hero__role t-h3" data-hero-reveal>
            <em>{{ t('hero.role') }}</em>
          </p>
        </div>

        <p class="hero__intro t-lead" data-hero-reveal>
          {{ t('hero.intro') }}
        </p>

        <div class="hero__actions" data-hero-reveal>
          <BaseButton :to="{ name: 'projects' }" size="lg" arrow>
            {{ t('hero.primary') }}
          </BaseButton>
          <BaseButton :to="{ name: 'contact' }" variant="secondary" size="lg">
            {{ t('hero.secondary') }}
          </BaseButton>
        </div>

        <div class="hero__bottom" data-hero-reveal>
          <span class="t-mono t-subtle">{{ t('hero.location') }}</span>
          <RouterLink :to="{ hash: '#explore' }" class="hero__scroll t-mono">
            {{ t('hero.scroll') }}
            <IconArrow direction="down" />
          </RouterLink>
        </div>
      </div>

      <!-- Right: portrait -->
      <div class="hero__visual">
        <HeroPortrait
          :src="site.portrait"
          :fit="site.portraitStyle"
          :alt="t('hero.portraitAlt')"
          :pending-label="t('hero.portraitPending')"
          :caption="site.name"
          :caption-end="t('hero.role')"
        />
      </div>
    </BaseContainer>
  </section>
</template>

<style scoped>
.hero {
  padding-top: calc(var(--header-h) + clamp(var(--space-10), 6vw, var(--space-16)));
  padding-bottom: clamp(var(--space-12), 6vw, var(--space-16));
}

.hero__grid {
  display: grid;
  gap: var(--space-12);
}

/* Content column ----------------------------------------------------------- */
.hero__content {
  display: flex;
  flex-direction: column;
  gap: clamp(var(--space-8), 3.5vw, var(--space-12));
}

.hero__heading {
  display: grid;
  gap: var(--space-5);
}

.hero__name {
  font-family: var(--font-display);
  font-weight: var(--weight-regular);
  font-size: clamp(4.5rem, 1.6rem + 11vw, 10.5rem);
  line-height: var(--leading-none);
  letter-spacing: var(--tracking-tightest);
  margin-left: -0.05em; /* optical alignment */
}

.hero__name-mask {
  display: block;
  overflow: hidden;
  padding-bottom: 0.08em; /* keep descenders inside the mask */
}

.hero__name-inner {
  display: block;
}

.hero__dot {
  color: var(--color-text-subtle);
}

.hero__role {
  color: var(--color-text-muted);
}

.hero__intro {
  max-width: 34rem;
  color: var(--color-text);
}

.hero__actions {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-3);
}

.hero__bottom {
  display: none;
}

.hero__scroll {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  color: var(--color-text-subtle);
  text-transform: uppercase;
  letter-spacing: var(--tracking-widest);
  transition: color var(--dur-base) var(--ease-out);
}

.hero__scroll:hover {
  color: var(--color-text);
}

/* Visual column ------------------------------------------------------------ */
.hero__visual {
  width: 100%;
  max-width: 30rem;
  justify-self: center;
}

/* Small phones: full-width buttons */
@media (max-width: 479px) {
  .hero__actions > * {
    flex: 1 1 100%;
  }
}

/* Tablet: portrait sits beside nothing yet, keep it generous */
@media (min-width: 640px) {
  .hero__visual {
    max-width: 34rem;
  }
}

/* Desktop: two columns ----------------------------------------------------- */
@media (min-width: 1024px) {
  .hero {
    display: flex;
    align-items: center;
    min-height: 100vh;
    min-height: 100svh;
  }

  .hero__grid {
    grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
    align-items: end;
    column-gap: clamp(var(--space-12), 6vw, var(--space-24));
  }

  .hero__content {
    height: 100%;
    justify-content: space-between;
  }

  .hero__visual {
    max-width: none;
    justify-self: stretch;
  }

  .hero__bottom {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding-top: var(--space-6);
    border-top: var(--border-width) solid var(--color-border);
    text-transform: uppercase;
    letter-spacing: var(--tracking-widest);
  }

  .hero__bottom .t-mono {
    font-size: var(--text-2xs);
  }
}
</style>
