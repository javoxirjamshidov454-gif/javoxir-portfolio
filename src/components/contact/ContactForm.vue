<script setup>
// Contact form with client-side validation.
// Delivery: JSON POST to contact.formEndpoint when configured,
// otherwise a prefilled mailto: to contact.email.
import { reactive, ref, computed } from 'vue'
import { contact, isDev } from '@/data/site'
import { useI18n } from '@/i18n'
import BaseButton from '@/components/ui/BaseButton.vue'

const { t } = useI18n()

const LIMITS = { nameMin: 2, messageMin: 10, messageMax: 2000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const mode = computed(() => (contact.formEndpoint ? 'endpoint' : contact.email ? 'mailto' : 'none'))

const form = reactive({ name: '', email: '', subject: '', message: '', company: '' }) // company = honeypot
const touched = reactive({ name: false, email: false, message: false })
const status = ref('idle') // idle | sending | success | error

const errors = computed(() => {
  const e = {}
  const name = form.name.trim()
  const email = form.email.trim()
  const message = form.message.trim()

  if (!name) e.name = t('contact.required')
  else if (name.length < LIMITS.nameMin) e.name = t('contact.nameShort')

  if (!email) e.email = t('contact.required')
  else if (!EMAIL_RE.test(email)) e.email = t('contact.emailInvalid')

  if (!message) e.message = t('contact.required')
  else if (message.length < LIMITS.messageMin) e.message = t('contact.messageShort', { min: LIMITS.messageMin })
  else if (message.length > LIMITS.messageMax) e.message = t('contact.messageLong', { max: LIMITS.messageMax })

  return e
})

const showError = (field) => touched[field] && errors.value[field]

const fields = ref(null)
function focusFirstInvalid() {
  const first = ['name', 'email', 'message'].find((f) => errors.value[f])
  fields.value?.querySelector(`[name="${first}"]`)?.focus()
}

async function submit() {
  Object.keys(touched).forEach((key) => (touched[key] = true))
  if (Object.keys(errors.value).length) {
    focusFirstInvalid()
    return
  }
  if (form.company) return // bot filled the hidden field

  const payload = {
    name: form.name.trim(),
    email: form.email.trim(),
    subject: form.subject.trim(),
    message: form.message.trim()
  }

  if (mode.value === 'mailto') {
    const subject = payload.subject || `Portfolio — ${payload.name}`
    const body = `${payload.message}\n\n— ${payload.name}\n${payload.email}`
    window.location.href = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
    status.value = 'success'
    return
  }

  if (mode.value !== 'endpoint') return

  status.value = 'sending'
  try {
    const response = await fetch(contact.formEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload)
    })
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    status.value = 'success'
  } catch {
    status.value = 'error'
  }
}

function reset() {
  Object.assign(form, { name: '', email: '', subject: '', message: '', company: '' })
  Object.keys(touched).forEach((key) => (touched[key] = false))
  status.value = 'idle'
}
</script>

<template>
  <!-- Hidden in production until EMAIL or FORM_ENDPOINT is configured -->
  <div v-if="mode !== 'none' || isDev" class="contact-form">
    <h2 class="t-h3">{{ t('contact.formTitle') }}</h2>

    <p v-if="mode === 'none'" class="dev-hint" role="note">{{ t('contact.devFormHint') }}</p>
    <p v-else-if="mode === 'mailto'" class="t-small t-muted">{{ t('contact.formNoteMail') }}</p>

    <!-- Success -->
    <div v-if="status === 'success'" class="contact-form__result" role="status">
      <p class="t-h4">{{ mode === 'mailto' ? t('contact.successMail') : t('contact.success') }}</p>
      <BaseButton variant="secondary" size="sm" @click="reset">{{ t('contact.sendAnother') }}</BaseButton>
    </div>

    <form v-else ref="fields" class="contact-form__form" novalidate @submit.prevent="submit">
      <div class="field-row">
        <div class="field" :class="{ 'has-error': showError('name') }">
          <label for="cf-name" class="field__label">{{ t('contact.name') }}</label>
          <input
            id="cf-name"
            v-model="form.name"
            name="name"
            type="text"
            autocomplete="name"
            class="field__input"
            :placeholder="t('contact.namePlaceholder')"
            :aria-invalid="Boolean(showError('name'))"
            :aria-describedby="showError('name') ? 'cf-name-error' : null"
            @blur="touched.name = true"
          />
          <p v-if="showError('name')" id="cf-name-error" class="field__error">{{ errors.name }}</p>
        </div>

        <div class="field" :class="{ 'has-error': showError('email') }">
          <label for="cf-email" class="field__label">{{ t('contact.emailField') }}</label>
          <input
            id="cf-email"
            v-model="form.email"
            name="email"
            type="email"
            autocomplete="email"
            inputmode="email"
            class="field__input"
            :placeholder="t('contact.emailPlaceholder')"
            :aria-invalid="Boolean(showError('email'))"
            :aria-describedby="showError('email') ? 'cf-email-error' : null"
            @blur="touched.email = true"
          />
          <p v-if="showError('email')" id="cf-email-error" class="field__error">{{ errors.email }}</p>
        </div>
      </div>

      <div class="field">
        <label for="cf-subject" class="field__label">
          {{ t('contact.subject') }} <span class="t-subtle">({{ t('contact.optional') }})</span>
        </label>
        <input
          id="cf-subject"
          v-model="form.subject"
          name="subject"
          type="text"
          class="field__input"
          maxlength="150"
          :placeholder="t('contact.subjectPlaceholder')"
        />
      </div>

      <div class="field" :class="{ 'has-error': showError('message') }">
        <label for="cf-message" class="field__label">{{ t('contact.message') }}</label>
        <textarea
          id="cf-message"
          v-model="form.message"
          name="message"
          rows="6"
          class="field__input field__input--area"
          :placeholder="t('contact.messagePlaceholder')"
          :aria-invalid="Boolean(showError('message'))"
          :aria-describedby="showError('message') ? 'cf-message-error cf-message-count' : 'cf-message-count'"
          @blur="touched.message = true"
        />
        <div class="field__foot">
          <p v-if="showError('message')" id="cf-message-error" class="field__error">{{ errors.message }}</p>
          <span
            id="cf-message-count"
            class="field__count t-mono"
            :class="{ 'is-over': form.message.trim().length > LIMITS.messageMax }"
          >
            {{ form.message.trim().length }}/{{ LIMITS.messageMax }}
          </span>
        </div>
      </div>

      <!-- Honeypot: invisible to people, tempting to bots -->
      <div class="sr-only" aria-hidden="true">
        <label for="cf-company">Company</label>
        <input id="cf-company" v-model="form.company" name="company" type="text" tabindex="-1" autocomplete="off" />
      </div>

      <p v-if="status === 'error'" class="contact-form__error" role="alert">{{ t('contact.error') }}</p>

      <div class="contact-form__actions">
        <BaseButton
          type="submit"
          size="lg"
          :arrow="mode === 'mailto' ? 'up-right' : true"
          :disabled="status === 'sending' || mode === 'none'"
        >
          {{ status === 'sending' ? t('contact.sending') : t('contact.submit') }}
        </BaseButton>
      </div>
    </form>
  </div>
</template>

<style scoped>
.contact-form {
  display: grid;
  gap: var(--space-6);
}

.contact-form__form {
  display: grid;
  gap: var(--space-6);
}

.field-row {
  display: grid;
  gap: var(--space-6);
}

@media (min-width: 640px) {
  .field-row {
    grid-template-columns: 1fr 1fr;
  }
}

.field {
  display: grid;
  gap: var(--space-2);
}

.field__label {
  font-size: var(--text-sm);
  font-weight: var(--weight-medium);
}

.field__input {
  width: 100%;
  min-height: 3.25rem;
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-base);
  color: var(--color-text);
  background-color: var(--color-surface);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-md);
  transition:
    border-color var(--dur-base) var(--ease-out),
    box-shadow var(--dur-base) var(--ease-out);
}

.field__input::placeholder {
  color: var(--color-text-subtle);
}

.field__input:hover {
  border-color: var(--color-text-subtle);
}

.field__input:focus {
  outline: none;
  border-color: var(--color-border-strong);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-text) 10%, transparent);
}

.field__input--area {
  min-height: 10rem;
  resize: vertical;
  line-height: var(--leading-relaxed);
}

.has-error .field__input {
  border-color: var(--color-error);
}

.field__foot {
  display: flex;
  justify-content: space-between;
  gap: var(--space-4);
}

.field__error {
  font-size: var(--text-xs);
  color: var(--color-error);
}

.field__count {
  margin-left: auto;
  font-size: var(--text-2xs);
  color: var(--color-text-subtle);
}

.field__count.is-over {
  color: var(--color-error);
}

.contact-form__error {
  padding: var(--space-3) var(--space-4);
  font-size: var(--text-sm);
  color: var(--color-error);
  border: var(--border-width) solid currentColor;
  border-radius: var(--radius-md);
}

.contact-form__result {
  display: grid;
  justify-items: start;
  gap: var(--space-5);
  padding: var(--space-10) var(--space-6);
  border: var(--border-width) solid var(--color-border);
  border-radius: var(--radius-md);
}

.dev-hint {
  padding: var(--space-3) var(--space-4);
  font-family: var(--font-mono);
  font-size: var(--text-xs);
  color: var(--color-text-muted);
  border: var(--border-width) dashed var(--color-text-subtle);
  border-radius: var(--radius-md);
}
</style>
