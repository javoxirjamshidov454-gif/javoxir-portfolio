import { createRouter, createWebHistory } from 'vue-router'
import { github, isDev } from '@/data/site'

// Page titles + meta descriptions are applied (and translated) in App.vue
// from `meta.page`, which points at translation keys.
const routes = [
  {
    path: '/',
    name: 'home',
    component: () => import('@/views/HomeView.vue'),
    meta: { page: 'home' }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('@/views/AboutView.vue'),
    meta: { page: 'about' }
  },
  {
    path: '/skills',
    name: 'skills',
    component: () => import('@/views/SkillsView.vue'),
    meta: { page: 'skills' }
  },
  {
    path: '/projects',
    name: 'projects',
    component: () => import('@/views/ProjectsView.vue'),
    meta: { page: 'projects' }
  },
  {
    path: '/projects/:slug',
    name: 'project',
    component: () => import('@/views/ProjectDetailView.vue'),
    props: true,
    meta: { page: 'project', section: 'projects', manualTitle: true }
  },
  {
    path: '/github',
    name: 'github',
    component: () => import('@/views/GitHubView.vue'),
    meta: { page: 'github' },
    // Until a username is configured the page is hidden in production
    beforeEnter: () => (github.username || isDev ? true : { name: 'home' })
  },
  {
    path: '/contact',
    name: 'contact',
    component: () => import('@/views/ContactView.vue'),
    meta: { page: 'contact' }
  },
  // Internal design-system reference — development builds only
  ...(isDev
    ? [
        {
          path: '/styleguide',
          name: 'styleguide',
          component: () => import('@/views/StyleguideView.vue'),
          meta: { page: 'styleguide' }
        }
      ]
    : []),
  {
    path: '/:pathMatch(.*)*',
    name: 'not-found',
    component: () => import('@/views/NotFoundView.vue'),
    meta: { page: 'notFound' }
  }
]

const PAGE_LEAVE_MS = 330 // matches the .page-leave transition in transitions.css

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(to, from, savedPosition) {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reduce ? 'auto' : 'smooth'

    // Same page, different hash → smooth scroll to the anchor
    if (to.path === from.path) {
      if (to.hash) return { el: to.hash, top: 80, behavior }
      return false // query-only changes (filters) keep the position
    }

    // New page → wait until the old page has faded out, then jump
    const target = savedPosition || (to.hash ? { el: to.hash, top: 80 } : { top: 0 })
    if (reduce || !from.matched.length) return target
    return new Promise((resolve) => setTimeout(() => resolve(target), PAGE_LEAVE_MS))
  }
})

export default router
