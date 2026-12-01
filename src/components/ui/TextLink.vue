<script setup>
// Inline text link with an animated underline that draws in on hover.
import SmartLink from './SmartLink.vue'

defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  underline: { type: Boolean, default: false } // show underline at rest
})
</script>

<template>
  <SmartLink :to="to" :href="href" class="text-link" :class="{ 'text-link--underlined': underline }">
    <slot />
  </SmartLink>
</template>

<style scoped>
.text-link {
  background: linear-gradient(currentColor, currentColor) 100% 100% / 0 1px no-repeat;
  padding-bottom: 2px;
  transition:
    background-size var(--dur-slow) var(--ease-out),
    color var(--dur-base) var(--ease-out);
}

.text-link:hover {
  background-position: 0 100%;
  background-size: 100% 1px;
}

.text-link--underlined {
  background-position: 0 100%;
  background-size: 100% 1px;
}

.text-link--underlined:hover {
  background-position: 100% 100%;
  background-size: 0 1px;
}
</style>
