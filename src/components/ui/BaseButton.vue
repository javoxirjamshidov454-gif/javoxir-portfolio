<script setup>
import SmartLink from './SmartLink.vue'
import IconArrow from './IconArrow.vue'

defineProps({
  to: { type: [String, Object], default: null },
  href: { type: String, default: null },
  variant: {
    type: String,
    default: 'primary',
    validator: (v) => ['primary', 'secondary', 'ghost'].includes(v)
  },
  size: {
    type: String,
    default: 'md',
    validator: (v) => ['sm', 'md', 'lg'].includes(v)
  },
  arrow: { type: [Boolean, String], default: false }, // true | 'up-right' | 'down' …
  disabled: { type: Boolean, default: false } // renders a non-interactive button
})
</script>

<template>
  <SmartLink
    :to="disabled ? null : to"
    :href="disabled ? null : href"
    :disabled="disabled || null"
    class="btn"
    :class="[`btn--${variant}`, `btn--${size}`, { 'is-disabled': disabled }]"
  >
    <span class="btn__label"><slot /></span>
    <IconArrow
      v-if="arrow"
      class="btn__icon"
      :direction="typeof arrow === 'string' ? arrow : 'right'"
    />
  </SmartLink>
</template>

<style scoped>
.btn {
  --btn-pad-y: 0.875rem;
  --btn-pad-x: 1.5rem;

  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: var(--space-3);
  padding: var(--btn-pad-y) var(--btn-pad-x);
  font-family: var(--font-sans);
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
  line-height: 1;
  letter-spacing: var(--tracking-normal);
  white-space: nowrap;
  border: var(--border-width) solid transparent;
  border-radius: var(--radius-full);
  overflow: hidden;
  isolation: isolate;
  transition:
    color var(--dur-base) var(--ease-out),
    border-color var(--dur-base) var(--ease-out),
    background-color var(--dur-base) var(--ease-out);
}

/* Sizes */
.btn--sm { --btn-pad-y: 0.625rem; --btn-pad-x: 1.125rem; font-size: var(--text-xs); }
.btn--lg { --btn-pad-y: 1.125rem; --btn-pad-x: 2rem; font-size: var(--text-base); }

/* Fill that rises from the bottom on hover */
.btn::before {
  content: '';
  position: absolute;
  inset: 0;
  z-index: -1;
  border-radius: inherit;
  transform: translateY(101%);
  transition: transform var(--dur-slow) var(--ease-out);
}

.btn:hover::before {
  transform: translateY(0);
}

.btn:hover .btn__icon {
  transform: translateX(3px);
}
.btn:hover .icon-arrow--up-right { transform: rotate(-45deg) translateX(3px); }
.btn:hover .icon-arrow--down { transform: rotate(90deg) translateX(3px); }

/* Disabled — e.g. a project without a public demo yet */
.btn.is-disabled {
  opacity: 0.38;
  cursor: not-allowed;
}
.btn.is-disabled::before {
  display: none;
}
.btn.is-disabled:hover .btn__icon {
  transform: none;
}

/* Primary — solid black */
.btn--primary {
  background-color: var(--color-text);
  color: var(--color-bg);
}
.btn--primary::before {
  background-color: var(--color-primary-hover);
}

/* Secondary — outline, fills on hover */
.btn--secondary {
  border-color: var(--color-border-strong);
  color: var(--color-text);
}
.btn--secondary::before {
  background-color: var(--color-text);
}
.btn--secondary:hover {
  color: var(--color-bg);
}

/* Ghost — text only with underline */
.btn--ghost {
  padding-inline: 0;
  border-radius: 0;
  color: var(--color-text);
}
.btn--ghost::before {
  display: none;
}
.btn--ghost .btn__label {
  background: linear-gradient(currentColor, currentColor) 0 100% / 100% 1px no-repeat;
  padding-bottom: 3px;
  transition: background-size var(--dur-slow) var(--ease-out);
}
.btn--ghost:hover .btn__label {
  background-position: 100% 100%;
  background-size: 0 1px;
}

/* Keep disabled buttons visually inert on hover */
.btn--secondary.is-disabled:hover {
  color: var(--color-text);
}
.btn--ghost.is-disabled:hover .btn__label {
  background-position: 0 100%;
  background-size: 100% 1px;
}
</style>
