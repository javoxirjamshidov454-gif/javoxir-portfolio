import { reactive, readonly } from 'vue'

// One preview modal for the whole app (mounted in App.vue).
const state = reactive({
  project: null,
  trigger: null // element that opened the modal — focus returns there on close
})

export function usePreview() {
  const open = (project) => {
    if (!project?.liveUrl) return
    state.trigger = document.activeElement
    state.project = project
  }

  const close = () => {
    const trigger = state.trigger
    state.project = null
    state.trigger = null
    // Return keyboard focus to the button that opened the preview
    requestAnimationFrame(() => trigger?.focus?.({ preventScroll: true }))
  }

  return { state: readonly(state), open, close }
}
