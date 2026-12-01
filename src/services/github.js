// ============================================================================
// GitHub REST API client (unauthenticated, public data only)
// Docs: https://docs.github.com/en/rest/users/users · /rest/repos/repos
//
// Unauthenticated requests are limited to 60/hour per IP, so responses are
// cached in localStorage and errors are classified for friendly UI messages.
// ============================================================================

const API = 'https://api.github.com'
const MAX_PAGES = 3 // up to 300 repositories

export class GitHubError extends Error {
  /** @param {'network'|'not-found'|'rate-limit'|'generic'} type */
  constructor(type, { status = null, resetAt = null } = {}) {
    super(`GitHub API error: ${type}`)
    this.name = 'GitHubError'
    this.type = type
    this.status = status
    this.resetAt = resetAt // ms timestamp when the rate limit resets
  }
}

async function request(path, signal) {
  let response
  try {
    response = await fetch(`${API}${path}`, {
      headers: { Accept: 'application/vnd.github+json' },
      signal
    })
  } catch (error) {
    if (error.name === 'AbortError') throw error
    throw new GitHubError('network')
  }

  if (response.ok) return response.json()

  const { status } = response
  const remaining = response.headers.get('x-ratelimit-remaining')
  const reset = response.headers.get('x-ratelimit-reset')

  if (status === 429 || (status === 403 && remaining === '0')) {
    throw new GitHubError('rate-limit', { status, resetAt: reset ? Number(reset) * 1000 : null })
  }
  if (status === 404) throw new GitHubError('not-found', { status })
  throw new GitHubError('generic', { status })
}

const normalizeProfile = (u) => ({
  login: u.login,
  name: u.name || u.login,
  avatar: u.avatar_url,
  url: u.html_url,
  bio: u.bio,
  location: u.location,
  blog: u.blog,
  publicRepos: u.public_repos,
  followers: u.followers,
  following: u.following,
  createdAt: u.created_at
})

const normalizeRepo = (r) => ({
  id: r.id,
  name: r.name,
  url: r.html_url,
  description: r.description,
  language: r.language,
  stars: r.stargazers_count,
  forks: r.forks_count,
  topics: r.topics || [],
  homepage: r.homepage,
  fork: r.fork,
  archived: r.archived,
  updatedAt: r.pushed_at || r.updated_at
})

export async function fetchProfile(username, signal) {
  const data = await request(`/users/${encodeURIComponent(username)}`, signal)
  return normalizeProfile(data)
}

export async function fetchRepos(username, signal) {
  const repos = []
  for (let page = 1; page <= MAX_PAGES; page++) {
    const batch = await request(
      `/users/${encodeURIComponent(username)}/repos?type=owner&sort=pushed&per_page=100&page=${page}`,
      signal
    )
    repos.push(...batch.map(normalizeRepo))
    if (batch.length < 100) break
  }
  return repos
}

// ---- Cache ---------------------------------------------------------------
const cacheKey = (username) => `javoxir:github:${username.toLowerCase()}`

export function readCache(username) {
  try {
    const raw = window.localStorage.getItem(cacheKey(username))
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function writeCache(username, payload) {
  try {
    window.localStorage.setItem(cacheKey(username), JSON.stringify(payload))
  } catch {
    /* storage full or unavailable — ignore */
  }
}
