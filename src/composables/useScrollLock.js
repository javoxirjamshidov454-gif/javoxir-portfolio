import { watch, onBeforeUnmount } from 'vue'

/**
 * Locks page scroll while `source` is true (e.g. mobile menu open).
 * Compensates for the scrollbar width to avoid layout shift.
 */
export function useScrollLock(source) {
  const root = document.documentElement

  const lock = () => {
    const scrollbar = window.innerWidth - root.clientWidth
    root.style.paddingRight = scrollbar > 0 ? `${scrollbar}px` : ''
    root.classList.add('no-scroll')
  }

  const unlock = () => {
    root.style.paddingRight = ''
    root.classList.remove('no-scroll')
  }

  watch(source, (value) => (value ? lock() : unlock()), { immediate: true })
  onBeforeUnmount(unlock)
}
