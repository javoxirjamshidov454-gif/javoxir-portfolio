// Resolves files from /public against Vite's base path, so images keep working
// when the site is served from a sub-folder (e.g. GitHub Pages /<repo>/).
export function asset(path) {
  if (!path) return ''
  if (/^(https?:|data:|blob:)/.test(path)) return path
  return import.meta.env.BASE_URL + path.replace(/^\//, '')
}
