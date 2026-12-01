// ============================================================================
// CENTRAL SITE CONFIGURATION — the only file you need to edit for personal data.
//
// Nothing here is invented. Empty values ('') are PLACEHOLDERS:
//   • in production they are hidden automatically (no broken links),
//   • in development (`npm run dev`) they show a dashed "not configured" hint.
// ============================================================================

// ---- Contact --------------------------------------------------------------
const EMAIL = 'javoxirjamshidov454@gmail.com'
const TELEGRAM_NAME = 'Javoxir' // visible label
const TELEGRAM_URL = 'https://t.me/+998991857919' // or https://t.me/<username>
const GITHUB_USERNAME = 'javoxirjamshidov454-gif'

// Optional form backend. Any service that accepts a JSON POST works
// (e.g. Formspree: 'https://formspree.io/f/xxxxxxx').
// If empty, the contact form opens the visitor's email app (mailto:) instead.
const FORM_ENDPOINT = '' // TODO (optional)

// ---- GitHub ---------------------------------------------------------------
export const github = {
  username: GITHUB_USERNAME,
  url: GITHUB_USERNAME ? `https://github.com/${GITHUB_USERNAME}` : '',
  includeForks: false,
  excludeRepos: [], // repo names to hide, e.g. ['dotfiles']
  cacheMinutes: 15 // responses are cached in the browser to respect API rate limits
}

// ---- Contact channels -----------------------------------------------------
export const contact = {
  email: EMAIL,
  telegram: TELEGRAM_URL ? { name: TELEGRAM_NAME, url: TELEGRAM_URL } : null,
  formEndpoint: FORM_ENDPOINT
}

// ---- Person ---------------------------------------------------------------
export const site = {
  name: 'Javoxir',
  role: 'Frontend Developer',
  location: 'Uzbekistan',
  available: true, // hero status indicator: true = "open to new projects"

  // Hero portrait. '' → neutral placeholder.
  portrait: '/images/portrait/javoxir.webp',
  // 'photo'  — a normal photo with its background: fills the frame (face kept near the top)
  // 'cutout' — a transparent PNG/WebP: shown whole, standing on the bottom edge
  portraitStyle: 'photo',

  github,
  contact
}

export const isDev = import.meta.env.DEV

// ---- Social links (only configured ones are shown) ------------------------
export const socials = [
  { label: 'GitHub', href: github.url },
  { label: 'Telegram', href: contact.telegram?.url || '' }
].filter((item) => item.href)
