import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { projects, projectCategories } from '@/data/projects'

// Builds one lowercase string per project for searching (all languages included)
const haystack = (p) =>
  [
    p.title,
    ...(p.technologies || []),
    ...Object.values(p.description || {}),
    ...Object.values(p.features || {}).flat()
  ]
    .join(' ')
    .toLowerCase()

const index = projects.map((p) => ({ project: p, text: haystack(p) }))

/**
 * Category + search filtering, kept in sync with the URL
 * (/projects?category=ai&q=vue) so filtered views can be shared.
 */
export function useProjectFilters() {
  const route = useRoute()
  const router = useRouter()

  const initialCategory = projectCategories.includes(route.query.category) ? route.query.category : 'all'
  const category = ref(initialCategory)
  const query = ref(typeof route.query.q === 'string' ? route.query.q : '')

  const filtered = computed(() => {
    const terms = query.value.toLowerCase().split(/\s+/).filter(Boolean)
    return index
      .filter(({ project, text }) => {
        const inCategory = category.value === 'all' || project.categories.includes(category.value)
        return inCategory && terms.every((term) => text.includes(term))
      })
      .map(({ project }) => project)
  })

  const counts = computed(() =>
    Object.fromEntries(
      projectCategories.map((c) => [
        c,
        c === 'all' ? projects.length : projects.filter((p) => p.categories.includes(c)).length
      ])
    )
  )

  watch([category, query], ([c, q]) => {
    router.replace({
      query: {
        ...(c !== 'all' && { category: c }),
        ...(q && { q })
      }
    })
  })

  const reset = () => {
    category.value = 'all'
    query.value = ''
  }

  return { category, query, filtered, counts, total: projects.length, reset }
}
