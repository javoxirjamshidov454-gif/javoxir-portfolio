import { ref } from 'vue'

// The initial theme is applied before Vue loads by an inline script in
// index.html (saved choice → system preference), so there is no flash.
const STORAGE_KEY = 'javoxir:theme'
const META_COLORS = { light: '#f5f5f3', dark: '#0d0d0c' }

const root = document.documentElement
const theme = ref(root.dataset.theme === 'dark' ? 'dark' : 'light')

function apply(value) {
  root.dataset.theme = value
  root.style.colorScheme = value
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[value])
}

let timer
function setTheme(value) {
  if (value !== 'light' && value !== 'dark') return

  // Brief cross-fade of colors (skipped for reduced motion)
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    root.classList.add('theme-switching')
    clearTimeout(timer)
    timer = setTimeout(() => root.classList.remove('theme-switching'), 420)
  }

  theme.value = value
  apply(value)
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    /* storage unavailable — ignore */
  }
}

apply(theme.value)

export function useTheme() {
  return {
    theme,
    setTheme,
    toggleTheme: () => setTheme(theme.value === 'dark' ? 'light' : 'dark')
  }
}
