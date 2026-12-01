// Locale-aware formatting helpers (built on Intl — no dependencies)

const UNITS = [
  ['year', 31_536_000],
  ['month', 2_592_000],
  ['week', 604_800],
  ['day', 86_400],
  ['hour', 3_600],
  ['minute', 60]
]

// Uzbek is only partially covered by browsers' Intl data ("-2 d", "M01"),
// so it gets hand-written fallbacks.
const UZ_MONTHS = ['yanvar', 'fevral', 'mart', 'aprel', 'may', 'iyun', 'iyul', 'avgust', 'sentabr', 'oktabr', 'noyabr', 'dekabr']
const UZ_UNITS = { year: 'yil', month: 'oy', week: 'hafta', day: 'kun', hour: 'soat', minute: 'daqiqa' }

function relativeUz(value, unit) {
  if (value === 0) return 'hozirgina'
  if (unit === 'day' && value === -1) return 'kecha'
  if (unit === 'day' && value === 1) return 'ertaga'
  const n = Math.abs(value)
  return value < 0 ? `${n} ${UZ_UNITS[unit]} oldin` : `${n} ${UZ_UNITS[unit]}dan keyin`
}

/** "3 days ago" / "3 дня назад" / "3 kun oldin" */
export function formatRelative(date, locale) {
  const seconds = (new Date(date).getTime() - Date.now()) / 1000
  const format =
    locale === 'uz'
      ? relativeUz
      : (value, unit) => new Intl.RelativeTimeFormat(locale, { numeric: 'auto' }).format(value, unit)

  for (const [unit, size] of UNITS) {
    if (Math.abs(seconds) >= size) return format(Math.round(seconds / size), unit)
  }
  return format(0, 'minute')
}

/** "January 2020" / "январь 2020 г." / "2020-yil yanvar" */
export function formatDate(date, locale, options = { year: 'numeric', month: 'long' }) {
  const d = new Date(date)
  if (locale === 'uz') return `${d.getFullYear()}-yil ${UZ_MONTHS[d.getMonth()]}`
  return new Intl.DateTimeFormat(locale, options).format(d)
}

export function formatTime(date, locale) {
  return new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' }).format(new Date(date))
}

export function formatNumber(value, locale) {
  return new Intl.NumberFormat(locale, { notation: value >= 10_000 ? 'compact' : 'standard' }).format(value)
}

export const pad = (n) => String(n).padStart(2, '0')

// GitHub linguist colors for common languages
const LANGUAGE_COLORS = {
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Vue: '#41b883',
  HTML: '#e34c26',
  CSS: '#563d7c',
  SCSS: '#c6538c',
  Python: '#3572a5',
  Java: '#b07219',
  PHP: '#4f5d95',
  'C++': '#f34b7d',
  C: '#555555',
  'C#': '#178600',
  Go: '#00add8',
  Rust: '#dea584',
  Shell: '#89e051',
  Dart: '#00b4ab',
  Kotlin: '#a97bff',
  Swift: '#f05138',
  Ruby: '#701516',
  'Jupyter Notebook': '#da5b0b',
  GLSL: '#5686a5'
}

export const languageColor = (language) => LANGUAGE_COLORS[language] || 'var(--gray-400)'
