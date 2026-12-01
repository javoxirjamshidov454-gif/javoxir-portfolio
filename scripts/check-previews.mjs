// ============================================================================
// npm run check-previews
//
// For every project with a liveUrl, requests the page and reads the headers that
// control embedding (X-Frame-Options, Content-Security-Policy frame-ancestors).
// Writes src/data/preview-status.json, which the preview modal uses to decide
// whether to load the site in an iframe or show the "open in new tab" fallback.
//
// It only READS the site's policy — it never tries to work around it.
// Runs automatically in .github/workflows/deploy.yml before each build.
//
// Optional env: SITE_URL — the portfolio's own public URL. Needed to evaluate
// policies such as `SAMEORIGIN` or `frame-ancestors 'self'`.
// ============================================================================
import { writeFile } from 'node:fs/promises'
import { projects } from '../src/data/projects.js'

const OUTPUT = new URL('../src/data/preview-status.json', import.meta.url)
const TIMEOUT_MS = 15000
const portfolioOrigin = (() => {
  try {
    return process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : null
  } catch {
    return null
  }
})()

/** Does a CSP source expression (e.g. https://*.github.io) match an origin? */
function sourceMatches(source, origin, frameOrigin) {
  if (source === '*') return true
  if (source === "'self'") return origin === frameOrigin
  if (/^https?:$/.test(source)) return origin.startsWith(source)
  try {
    const pattern = source.includes('://') ? source : `https://${source}`
    const { protocol, host } = new URL(pattern.replace('*.', 'wildcard.'))
    const target = new URL(origin)
    if (protocol !== target.protocol) return false
    if (source.includes('*.')) {
      const suffix = host.replace(/^wildcard\./, '')
      return target.host.endsWith(`.${suffix}`)
    }
    return target.host === host
  } catch {
    return false
  }
}

/** → { embeddable: true | false | null, reason } (null = can't decide without SITE_URL) */
function evaluate(headers, frameUrl) {
  const frameOrigin = new URL(frameUrl).origin
  const csp = headers.get('content-security-policy') || ''
  const ancestors = csp
    .split(';')
    .map((d) => d.trim())
    .find((d) => d.toLowerCase().startsWith('frame-ancestors'))

  // CSP frame-ancestors takes precedence over X-Frame-Options in modern browsers
  if (ancestors) {
    const sources = ancestors.split(/\s+/).slice(1)
    if (sources.includes("'none'")) return { embeddable: false, reason: "CSP frame-ancestors 'none'" }
    if (sources.includes('*')) return { embeddable: true, reason: 'CSP frame-ancestors *' }
    if (!portfolioOrigin) return { embeddable: null, reason: `CSP ${ancestors} (set SITE_URL to evaluate)` }
    const allowed = sources.some((s) => sourceMatches(s, portfolioOrigin, frameOrigin))
    return { embeddable: allowed, reason: `CSP ${ancestors}` }
  }

  const xfo = (headers.get('x-frame-options') || '').trim().toUpperCase()
  if (xfo === 'DENY') return { embeddable: false, reason: 'X-Frame-Options: DENY' }
  if (xfo === 'SAMEORIGIN') {
    if (!portfolioOrigin) return { embeddable: null, reason: 'X-Frame-Options: SAMEORIGIN (set SITE_URL to evaluate)' }
    return { embeddable: portfolioOrigin === frameOrigin, reason: 'X-Frame-Options: SAMEORIGIN' }
  }
  return { embeddable: true, reason: 'No embedding restrictions' }
}

async function check(project) {
  const url = project.liveUrl
  try {
    const response = await fetch(url, {
      redirect: 'follow',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { 'User-Agent': 'portfolio-preview-check' }
    })
    if (!response.ok) {
      return { url, embeddable: false, reason: `HTTP ${response.status} — site not reachable`, status: response.status }
    }
    const result = evaluate(response.headers, response.url)
    return { url, ...result, status: response.status, finalUrl: response.url }
  } catch (error) {
    // Unknown, not "blocked": the modal will still try and fall back on timeout
    return { url, embeddable: null, reason: `Request failed: ${error.cause?.code || error.cause?.message || error.name}` }
  }
}

const withUrl = projects.filter((p) => /^https?:/.test(p.liveUrl))
const status = {}
const checkedAt = new Date().toISOString()

for (const project of withUrl) {
  const result = await check(project)
  status[project.slug] = { ...result, checkedAt }
  const mark = result.embeddable === true ? '✓ embeddable ' : result.embeddable === false ? '✗ blocked    ' : '? unknown    '
  console.log(`${mark} ${project.slug.padEnd(20)} ${result.reason}`)
}

for (const project of projects.filter((p) => !p.liveUrl)) {
  console.log(`– no liveUrl   ${project.slug.padEnd(20)} "Preview not available yet" is shown`)
}

await writeFile(OUTPUT, JSON.stringify(status, null, 2) + '\n')
console.log(`\nSaved ${Object.keys(status).length} result(s) → src/data/preview-status.json`)
