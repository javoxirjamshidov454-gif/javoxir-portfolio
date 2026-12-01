import { reactive, readonly } from 'vue'
import { github as config } from '@/data/site'
import { fetchProfile, fetchRepos, readCache, writeCache, GitHubError } from '@/services/github'

// Shared state — fetched once per session, reused by every component.
const state = reactive({
  status: config.username ? 'idle' : 'unconfigured', // idle | loading | success | error | unconfigured
  profile: null,
  repos: [],
  error: null, // { type, resetAt }
  fetchedAt: null,
  stale: false // true when showing cached data because a live request failed
})

let controller = null

const visibleRepos = (repos) =>
  repos.filter(
    (repo) => (config.includeForks || !repo.fork) && !config.excludeRepos.includes(repo.name)
  )

function apply(payload, { stale = false } = {}) {
  state.profile = payload.profile
  state.repos = visibleRepos(payload.repos)
  state.fetchedAt = payload.fetchedAt
  state.stale = stale
  state.status = 'success'
}

async function load({ force = false } = {}) {
  if (!config.username) return
  if (state.status === 'loading') return

  const cached = readCache(config.username)
  const fresh = cached && Date.now() - cached.fetchedAt < config.cacheMinutes * 60_000

  if (!force && fresh) {
    apply(cached)
    return
  }
  if (!force && state.status === 'success') return

  controller?.abort()
  controller = new AbortController()

  state.status = 'loading'
  state.error = null

  try {
    const [profile, repos] = await Promise.all([
      fetchProfile(config.username, controller.signal),
      fetchRepos(config.username, controller.signal)
    ])
    const payload = { profile, repos, fetchedAt: Date.now() }
    writeCache(config.username, payload)
    apply(payload)
  } catch (error) {
    if (error.name === 'AbortError') return
    const info =
      error instanceof GitHubError
        ? { type: error.type, resetAt: error.resetAt }
        : { type: 'generic', resetAt: null }

    // Prefer slightly old data over an empty error screen
    if (cached) {
      apply(cached, { stale: true })
      state.error = info
    } else {
      state.error = info
      state.status = 'error'
    }
  }
}

export function useGitHub() {
  return {
    state: readonly(state),
    config,
    load,
    refresh: () => load({ force: true })
  }
}
