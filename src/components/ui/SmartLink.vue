<script setup>
// Renders the right element for the job:
//   `to`   → <RouterLink> (internal navigation)
//   `href` → <a> (external links open in a new tab; mailto/tel stay in place)
//   none   → <button type="button">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'

const props = defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: null }
})

const tag = computed(() => {
  if (props.to) return RouterLink
  if (props.href) return 'a'
  return 'button'
})

const linkAttrs = computed(() => {
  if (props.to) return { to: props.to }
  if (props.href) {
    const isExternal = /^https?:\/\//.test(props.href)
    return {
      href: props.href,
      ...(isExternal && { target: '_blank', rel: 'noopener noreferrer' })
    }
  }
  return { type: 'button' }
})
</script>

<template>
  <component :is="tag" v-bind="linkAttrs">
    <slot />
  </component>
</template>
