<script setup lang="ts">
const hrEmail = 'hr@pursuitdatasystems.in'
</script>

<template>
  <div>
    <section class="subpage-hero section-wrap">
      <div class="eyebrow"><span class="eyebrow-dot"></span> CAREERS AT PURSUIT</div>
      <h1>Build your future<br /><span>with us.</span></h1>
      <p>
        Interested in opportunities with Pursuit Data Systems? Get in touch with our HR team.
      </p>
    </section>

    <section class="about-story">
      <div class="section-wrap about-story-grid">
        <div class="about-story-heading">
          <span class="section-index">CAREER ENQUIRIES</span>
          <h2>Take the next<br /><span>step.</span></h2>
        </div>
        <div class="about-story-copy">
          <p class="about-lead">We’d be glad to hear from you.</p>
          <p>
            Send your CV or career enquiry to our HR team. They can provide information about
            opportunities and next steps.
          </p>
          <a class="button button-dark" :href="`mailto:${hrEmail}?subject=Career%20enquiry`">
            Email HR <span aria-hidden="true">↗</span>
          </a>
          <p><a class="text-link" :href="`mailto:${hrEmail}`">{{ hrEmail }}</a></p>
        </div>
      </div>
    </section>
  </div>
</template>
