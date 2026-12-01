import { ref, onMounted, onBeforeUnmount } from 'vue'

/** Reactive matchMedia. Example: const isDesktop = useMediaQuery('(min-width: 1024px)') */
export function useMediaQuery(query) {
  const matches = ref(false)
  let mql

  const onChange = (event) => {
    matches.value = event.matches
  }

  onMounted(() => {
    mql = window.matchMedia(query)
    matches.value = mql.matches
    mql.addEventListener('change', onChange)
  })

  onBeforeUnmount(() => {
    mql?.removeEventListener('change', onChange)
  })

  return matches
}

/** True when the user prefers reduced motion — check before running GSAP. */
export function usePrefersReducedMotion() {
  return useMediaQuery('(prefers-reduced-motion: reduce)')
}
