<script setup>
defineProps({
  as: { type: String, default: 'div' },
  size: {
    type: String,
    default: 'default',
    validator: (v) => ['default', 'narrow', 'full'].includes(v)
  }
})
</script>

<template>
  <component :is="as" class="container" :class="size !== 'default' && `container--${size}`">
    <slot />
  </component>
</template>
