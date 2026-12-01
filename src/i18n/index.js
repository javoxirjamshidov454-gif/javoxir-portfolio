// Lightweight i18n — no external dependency.
// Usage in components:  const { t, locale, setLocale } = useI18n()
//                       {{ t('hero.intro') }}
import { ref, watch } from 'vue'
import uz from './locales/uz.js'
import ru from './locales/ru.js'
import en from './locales/en.js'

const messages = { uz, ru, en }
const FALLBACK = 'uz'
const STORAGE_KEY = 'javoxir:locale'

export const locales = [
  { code: 'uz', label: 'UZ', name: 'O‘zbekcha' },
  { code: 'ru', label: 'RU', name: 'Русский' },
  { code: 'en', label: 'EN', name: 'English' }
]

function readStored() {
  try {
    const value = window.localStorage.getItem(STORAGE_KEY)
    if (value && messages[value]) return value
  } catch {
    /* storage unavailable — ignore */
  }
  return FALLBACK
}

// Shared, app-wide state (module singleton)
const locale = ref(readStored())

watch(
  locale,
  (value) => {
    document.documentElement.lang = value
    try {
      window.localStorage.setItem(STORAGE_KEY, value)
    } catch {
      /* ignore */
    }
  },
  { immediate: true }
)

const resolve = (source, path) => path.split('.').reduce((node, key) => node?.[key], source)

const interpolate = (value, params) =>
  typeof value === 'string' && params
    ? value.replace(/\{(\w+)\}/g, (match, name) => (name in params ? params[name] : match))
    : value

export function useI18n() {
  // t('github.updated', { time: '2 days ago' }) — supports {placeholders}
  const t = (key, params) =>
    interpolate(resolve(messages[locale.value], key) ?? resolve(messages[FALLBACK], key) ?? key, params)

  // Plurals: tp('projects.count', 5) → uses Intl.PluralRules (one / few / many / other)
  const tp = (key, n, params = {}) => {
    const forms = t(key)
    if (typeof forms !== 'object') return interpolate(forms, { n, ...params })
    const rule = new Intl.PluralRules(locale.value).select(n)
    return interpolate(forms[rule] ?? forms.other, { n, ...params })
  }

  const setLocale = (code) => {
    if (messages[code]) locale.value = code
  }

  // Pick the current language from a data object: tm({ uz: '…', ru: '…', en: '…' })
  const tm = (value) => {
    if (value == null || typeof value !== 'object' || Array.isArray(value)) return value
    return value[locale.value] ?? value[FALLBACK] ?? ''
  }

  return { t, tp, tm, locale, locales, setLocale }
}
