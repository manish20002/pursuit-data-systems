<script setup lang="ts">
import { ref } from 'vue'

const contactEndpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim() ?? ''
const isSending = ref(false)
const statusMessage = ref('')
const statusKind = ref<'success' | 'error'>('success')

async function submitMessage(event: SubmitEvent) {
  const form = event.currentTarget
  if (!(form instanceof HTMLFormElement)) {
    throw new TypeError('Expected the contact form to submit this message.')
  }

  if (!contactEndpoint) {
    statusKind.value = 'error'
    statusMessage.value = 'Message delivery is not configured. Your message has not been sent or saved.'
    return
  }

  const values = new FormData(form)
  const message = {
    name: values.get('name'),
    email: values.get('email'),
    company: values.get('company'),
    service: values.get('service'),
    message: values.get('message'),
  }

  isSending.value = true
  statusMessage.value = ''

  try {
    const response = await fetch(contactEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(message),
    })

    if (!response.ok) {
      statusKind.value = 'error'
      statusMessage.value = `We couldn't send your message (error ${response.status}). Please try again later.`
      return
    }

    form.reset()
    statusKind.value = 'success'
    statusMessage.value = 'Thanks for getting in touch. Your message has been sent.'
  } catch (error) {
    if (!(error instanceof TypeError)) throw error
    statusKind.value = 'error'
    statusMessage.value = 'We could not reach the messaging service. Please try again later.'
  } finally {
    isSending.value = false
  }
}
</script>

<template>
  <div>
    <section class="subpage-hero section-wrap">
      <div class="eyebrow"><span class="eyebrow-dot"></span> CONTACT PURSUIT</div>
      <h1>Let’s start a<br /><span>conversation.</span></h1>
      <p>
        We’re based in Hyderabad, Telangana. Find our registered office and get directions below.
      </p>
    </section>

    <section class="contact-page-section">
      <div class="section-wrap contact-page-grid">
        <div class="contact-page-intro">
          <span class="section-index">OUR HYDERABAD OFFICE</span>
          <h2>We’d be glad<br />to <span>connect.</span></h2>
          <p>
            Pursuit Data Systems India Private Limited is registered in Hyderabad. Use the map link
            for directions to our registered office.
          </p>
          <a
            class="button button-dark"
            href="https://www.google.com/maps/search/?api=1&query=1-3-183%2F40%2F70%2F3%2C%20SBI%20Colony%2C%20Gandhinagar%2C%20Hyderabad%2C%20Telangana%20500080"
            target="_blank"
            rel="noopener noreferrer"
          >
            Get directions <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div class="contact-card">
          <div class="contact-card-top"><span class="contact-pin">⌖</span><span>REGISTERED OFFICE</span></div>
          <address>
            1-3-183/40/70/3<br />
            SBI Colony, Gandhinagar<br />
            Hyderabad, Telangana 500080<br />
            India
          </address>
          <div class="contact-rule"></div>
          <span class="contact-label">CORPORATE IDENTITY NUMBER</span>
          <strong class="contact-cin">U72900TG2016PTC113454</strong>
        </div>
      </div>
    </section>

    <section class="contact-message-section">
      <div class="section-wrap contact-message-layout">
        <div class="contact-message-intro">
          <span class="section-index">HAVE A PROJECT IN MIND?</span>
          <h2>Tell us what<br />you <span>need.</span></h2>
          <p>
            Share a few details about your enquiry and the team can follow up once message delivery
            is connected.
          </p>
        </div>

        <form class="contact-message-form" @submit.prevent="submitMessage">
          <div
            v-if="!contactEndpoint"
            class="form-setup-note"
            role="status"
          >
            Message delivery is not connected yet. This preview does not send or save submissions.
          </div>

          <div class="form-field-grid">
            <label class="form-field">
              <span>Your name</span>
              <input name="name" autocomplete="name" required maxlength="100" placeholder="Name" />
            </label>
            <label class="form-field">
              <span>Email address</span>
              <input
                name="email"
                type="email"
                autocomplete="email"
                required
                maxlength="254"
                placeholder="you@company.com"
              />
            </label>
          </div>

          <label class="form-field">
            <span>Company <span class="field-optional">(optional)</span></span>
            <input name="company" autocomplete="organization" maxlength="150" placeholder="Company name" />
          </label>

          <label class="form-field">
            <span>What can we help with?</span>
            <select name="service" required>
              <option value="" disabled selected>Select an area</option>
              <option>IT & computer-related services</option>
              <option>Staffing & HR support</option>
              <option>Payroll & back-office operations</option>
              <option>Other / not sure yet</option>
            </select>
          </label>

          <label class="form-field">
            <span>Your message</span>
            <textarea
              name="message"
              required
              minlength="10"
              maxlength="3000"
              rows="5"
              placeholder="Tell us a little about what you need..."
            ></textarea>
          </label>

          <div class="form-submit-row">
            <button class="button button-dark" type="submit" :disabled="!contactEndpoint || isSending">
              {{ isSending ? 'Sending…' : 'Send enquiry' }}
              <span aria-hidden="true">↗</span>
            </button>
            <span v-if="!contactEndpoint" class="form-submit-hint">Available after setup</span>
          </div>

          <p
            v-if="statusMessage"
            class="form-status"
            :class="`form-status-${statusKind}`"
            :role="statusKind === 'error' ? 'alert' : 'status'"
            aria-live="polite"
          >
            {{ statusMessage }}
          </p>
        </form>
      </div>
    </section>

    <section class="contact-details section-wrap">
      <div><span>COMPANY</span><strong>Pursuit Data Systems India Private Limited</strong></div>
      <div><span>INCORPORATED</span><strong>December 16, 2016</strong></div>
      <div><span>REGISTERED IN</span><strong>Hyderabad, Telangana, India</strong></div>
    </section>
  </div>
</template>
