<script setup>
defineProps({
  direction: {
    type: String,
    default: 'right',
    validator: (v) => ['right', 'left', 'up', 'down', 'up-right'].includes(v)
  }
})
</script>

<template>
  <svg
    class="icon-arrow"
    :class="`icon-arrow--${direction}`"
    viewBox="0 0 24 24"
    width="1em"
    height="1em"
    fill="none"
    stroke="currentColor"
    stroke-width="1.5"
    stroke-linecap="square"
    aria-hidden="true"
    focusable="false"
  >
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
</template>

<style scoped>
.icon-arrow {
  flex-shrink: 0;
  transition: transform var(--dur-base) var(--ease-out);
}
.icon-arrow--left { transform: rotate(180deg); }
.icon-arrow--up { transform: rotate(-90deg); }
.icon-arrow--down { transform: rotate(90deg); }
.icon-arrow--up-right { transform: rotate(-45deg); }
</style>
