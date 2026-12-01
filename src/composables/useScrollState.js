import { ref, onMounted, onBeforeUnmount } from 'vue'

/**
 * Tracks whether the page is scrolled and whether the user is scrolling down
 * (used to tuck the header away). rAF-throttled, passive listener.
 */
export function useScrollState({ threshold = 8, hideAfter = 240, tolerance = 6 } = {}) {
  const scrolled = ref(false)
  const hidden = ref(false)

  let lastY = 0
  let ticking = false

  const update = () => {
    const y = window.scrollY
    scrolled.value = y > threshold

    const delta = y - lastY
    if (Math.abs(delta) > tolerance) {
      hidden.value = delta > 0 && y > hideAfter
      lastY = y
    }
    ticking = false
  }

  const onScroll = () => {
    if (!ticking) {
      window.requestAnimationFrame(update)
      ticking = true
    }
  }

  onMounted(() => {
    lastY = window.scrollY
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
  })

  onBeforeUnmount(() => {
    window.removeEventListener('scroll', onScroll)
  })

  return { scrolled, hidden }
}
