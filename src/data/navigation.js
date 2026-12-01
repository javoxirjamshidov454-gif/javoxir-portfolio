// Primary navigation — drives the header, mobile menu, footer, home index and page numbers.
// `name` must match a route name in src/router/index.js. Labels are translated (nav.<name>).
import { github, isDev } from './site'

const items = [
  { name: 'home' },
  { name: 'about' },
  { name: 'skills' },
  { name: 'projects' },
  // GitHub page appears only once a username is configured (always visible in dev)
  { name: 'github', enabled: Boolean(github.username) || isDev },
  { name: 'contact' }
]

export const navigation = items
  .filter((item) => item.enabled !== false)
  .map((item, i) => ({ ...item, index: String(i + 1).padStart(2, '0') }))

/** Page number shown in each page hero, e.g. navIndex('contact') → '06' */
export const navIndex = (name) => navigation.find((item) => item.name === name)?.index || ''
