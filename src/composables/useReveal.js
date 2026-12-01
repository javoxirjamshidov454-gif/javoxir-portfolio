import { onMounted, onBeforeUnmount } from 'vue'
import { gsap, ScrollTrigger } from '@/lib/gsap'

/**
 * Fades + lifts elements matching `selector` (inside `root`) as they scroll into view.
 * Batched so items entering together get a gentle stagger. Skipped for reduced motion.
 *
 *   const root = ref(null)
 *   useReveal(root)            // animates [data-reveal] descendants
 */
export function useReveal(root, { selector = '[data-reveal]', y = 28, stagger = 0.07 } = {}) {
  let ctx

  onMounted(() => {
    if (!root.value) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    ctx = gsap.context(() => {
      const targets = gsap.utils.toArray(selector)
      if (!targets.length) return

      gsap.set(targets, { autoAlpha: 0, y })

      ScrollTrigger.batch(targets, {
        start: 'top 90%',
        once: true,
        onEnter: (batch) =>
          gsap.to(batch, {
            autoAlpha: 1,
            y: 0,
            duration: 0.9,
            ease: 'power3.out',
            stagger,
            overwrite: true
          })
      })
    }, root.value)
  })

  onBeforeUnmount(() => ctx?.revert())
}
